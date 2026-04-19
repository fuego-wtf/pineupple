use std::fs;
use std::path::PathBuf;
use std::time::{SystemTime, UNIX_EPOCH};

use rusqlite::{params, Connection};
use serde_json::{json, Value};

use crate::models::{
    HistoryListResponse, HistoryReflection, InitialContext, QuestionPayload, ReflectionSaveResponse,
    SessionCheckin, SessionEndResponse,
};

#[derive(Clone)]
pub struct ReflectionDb {
    pub db_path: PathBuf,
    pub app_data_dir: PathBuf,
}

impl ReflectionDb {
    pub fn new(db_path: PathBuf, app_data_dir: PathBuf) -> Result<Self, String> {
        if let Some(parent) = db_path.parent() {
            fs::create_dir_all(parent)
                .map_err(|e| format!("failed creating db directory: {}", e))?;
        }

        let db = Self {
            db_path,
            app_data_dir,
        };
        db.init_schema()?;
        Ok(db)
    }

    fn connection(&self) -> Result<Connection, String> {
        Connection::open(&self.db_path).map_err(|e| format!("failed opening database: {}", e))
    }

    fn init_schema(&self) -> Result<(), String> {
        let conn = self.connection()?;

        conn.execute_batch(
            r#"
            PRAGMA journal_mode = WAL;

            CREATE TABLE IF NOT EXISTS sessions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                started_at TEXT DEFAULT CURRENT_TIMESTAMP,
                completed_at TEXT,
                question_count INTEGER DEFAULT 0,
                notes TEXT
            );

            CREATE TABLE IF NOT EXISTS reflections (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id INTEGER NOT NULL,
                question_text TEXT NOT NULL,
                question_category TEXT NOT NULL,
                question_difficulty TEXT NOT NULL,
                answer TEXT NOT NULL,
                commentary TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (session_id) REFERENCES sessions(id)
            );

            CREATE TABLE IF NOT EXISTS themes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                theme_name TEXT NOT NULL UNIQUE,
                notes TEXT,
                first_flagged TEXT DEFAULT CURRENT_TIMESTAMP,
                last_updated TEXT DEFAULT CURRENT_TIMESTAMP,
                occurrence_count INTEGER DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS reflection_themes (
                reflection_id INTEGER NOT NULL,
                theme_id INTEGER NOT NULL,
                PRIMARY KEY (reflection_id, theme_id),
                FOREIGN KEY (reflection_id) REFERENCES reflections(id),
                FOREIGN KEY (theme_id) REFERENCES themes(id)
            );

            CREATE TABLE IF NOT EXISTS session_checkin (
                session_id INTEGER PRIMARY KEY,
                mood_rating INTEGER,
                energy_level TEXT,
                stress_level INTEGER,
                whats_alive TEXT,
                session_intention TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (session_id) REFERENCES sessions(id)
            );

            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE INDEX IF NOT EXISTS idx_reflections_session ON reflections(session_id);
            CREATE INDEX IF NOT EXISTS idx_reflections_category ON reflections(question_category);
            CREATE INDEX IF NOT EXISTS idx_reflections_created ON reflections(created_at DESC);
            "#,
        )
        .map_err(|e| format!("schema initialization failed: {}", e))?;

        Ok(())
    }

    pub fn session_start(&self, checkin: Option<SessionCheckin>) -> Result<(i64, InitialContext), String> {
        let conn = self.connection()?;
        conn.execute("INSERT INTO sessions DEFAULT VALUES", [])
            .map_err(|e| format!("failed to create session: {}", e))?;
        let session_id = conn.last_insert_rowid();

        if let Some(c) = checkin {
            conn.execute(
                r#"
                INSERT INTO session_checkin (
                    session_id, mood_rating, energy_level, stress_level, whats_alive, session_intention
                ) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
                "#,
                params![
                    session_id,
                    c.mood_rating,
                    c.energy_level,
                    c.stress_level,
                    c.whats_alive,
                    c.session_intention
                ],
            )
            .map_err(|e| format!("failed saving check-in: {}", e))?;
        }

        let total_reflections: i64 = conn
            .query_row("SELECT COUNT(*) FROM reflections", [], |row| row.get(0))
            .unwrap_or(0);

        let mut stmt = conn
            .prepare(
                "SELECT theme_name FROM themes ORDER BY occurrence_count DESC, last_updated DESC LIMIT 5",
            )
            .map_err(|e| format!("failed preparing theme query: {}", e))?;

        let top_themes = stmt
            .query_map([], |row| row.get::<_, String>(0))
            .map_err(|e| format!("failed reading themes: {}", e))?
            .flatten()
            .collect::<Vec<_>>();

        let message = if total_reflections == 0 {
            "First session. Keep it simple and honest.".to_string()
        } else {
            "Welcome back. Continue from what feels most alive right now.".to_string()
        };

        Ok((
            session_id,
            InitialContext {
                total_reflections,
                top_themes,
                message,
            },
        ))
    }

    pub fn reflection_save(
        &self,
        session_id: i64,
        question: &QuestionPayload,
        answer: &str,
    ) -> Result<ReflectionSaveResponse, String> {
        let conn = self.connection()?;

        conn.execute(
            r#"
            INSERT INTO reflections (
                session_id, question_text, question_category, question_difficulty, answer
            ) VALUES (?1, ?2, ?3, ?4, ?5)
            "#,
            params![
                session_id,
                question.text,
                question.category,
                question.difficulty,
                answer
            ],
        )
        .map_err(|e| format!("failed saving reflection: {}", e))?;

        let reflection_id = conn.last_insert_rowid();

        conn.execute(
            "UPDATE sessions SET question_count = question_count + 1 WHERE id = ?1",
            params![session_id],
        )
        .map_err(|e| format!("failed updating session count: {}", e))?;

        let saved_at: String = conn
            .query_row(
                "SELECT created_at FROM reflections WHERE id = ?1",
                params![reflection_id],
                |row| row.get(0),
            )
            .map_err(|e| format!("failed reading reflection timestamp: {}", e))?;

        Ok(ReflectionSaveResponse {
            reflection_id,
            session_id,
            saved_at,
        })
    }

    pub fn get_reflection_answer(&self, reflection_id: i64) -> Result<String, String> {
        let conn = self.connection()?;
        conn.query_row(
            "SELECT answer FROM reflections WHERE id = ?1",
            params![reflection_id],
            |row| row.get(0),
        )
        .map_err(|e| format!("failed reading reflection answer: {}", e))
    }

    pub fn update_commentary(&self, reflection_id: i64, commentary: &str) -> Result<(), String> {
        let conn = self.connection()?;
        conn.execute(
            "UPDATE reflections SET commentary = ?1 WHERE id = ?2",
            params![commentary, reflection_id],
        )
        .map_err(|e| format!("failed saving commentary: {}", e))?;
        Ok(())
    }

    pub fn theme_flag(
        &self,
        reflection_id: i64,
        theme_name: &str,
        notes: Option<&str>,
    ) -> Result<i64, String> {
        let conn = self.connection()?;

        let existing: Option<i64> = conn
            .query_row(
                "SELECT id FROM themes WHERE theme_name = ?1",
                params![theme_name],
                |row| row.get(0),
            )
            .ok();

        let theme_id = if let Some(id) = existing {
            conn.execute(
                r#"
                UPDATE themes
                SET occurrence_count = occurrence_count + 1,
                    last_updated = CURRENT_TIMESTAMP,
                    notes = COALESCE(?2, notes)
                WHERE id = ?1
                "#,
                params![id, notes],
            )
            .map_err(|e| format!("failed updating theme: {}", e))?;
            id
        } else {
            conn.execute(
                "INSERT INTO themes (theme_name, notes) VALUES (?1, ?2)",
                params![theme_name, notes],
            )
            .map_err(|e| format!("failed creating theme: {}", e))?;
            conn.last_insert_rowid()
        };

        conn.execute(
            "INSERT OR IGNORE INTO reflection_themes (reflection_id, theme_id) VALUES (?1, ?2)",
            params![reflection_id, theme_id],
        )
        .map_err(|e| format!("failed linking theme to reflection: {}", e))?;

        Ok(theme_id)
    }

    pub fn session_end(&self, session_id: i64, notes: Option<&str>) -> Result<SessionEndResponse, String> {
        let conn = self.connection()?;

        conn.execute(
            "UPDATE sessions SET completed_at = CURRENT_TIMESTAMP, notes = ?1 WHERE id = ?2",
            params![notes, session_id],
        )
        .map_err(|e| format!("failed ending session: {}", e))?;

        let row = conn
            .query_row(
                "SELECT question_count, started_at, COALESCE(completed_at, CURRENT_TIMESTAMP) FROM sessions WHERE id = ?1",
                params![session_id],
                |row| {
                    Ok(SessionEndResponse {
                        session_id,
                        question_count: row.get(0)?,
                        started_at: row.get(1)?,
                        completed_at: row.get(2)?,
                    })
                },
            )
            .map_err(|e| format!("failed reading ended session: {}", e))?;

        Ok(row)
    }

    pub fn resume_last_open_session(&self) -> Result<Option<i64>, String> {
        let conn = self.connection()?;
        let session_id = conn
            .query_row(
                "SELECT id FROM sessions WHERE completed_at IS NULL ORDER BY started_at DESC LIMIT 1",
                [],
                |row| row.get::<_, i64>(0),
            )
            .ok();
        Ok(session_id)
    }

    pub fn history_list(
        &self,
        limit: u32,
        category: Option<&str>,
    ) -> Result<HistoryListResponse, String> {
        let conn = self.connection()?;

        let reflections = if let Some(cat) = category {
            let mut stmt = conn
                .prepare(
                    r#"
                    SELECT id, session_id, question_text, question_category, question_difficulty, answer,
                           commentary, created_at
                    FROM reflections
                    WHERE question_category = ?1
                    ORDER BY created_at DESC
                    LIMIT ?2
                    "#,
                )
                .map_err(|e| format!("failed preparing history query: {}", e))?;

            let rows = stmt
                .query_map(params![cat, limit], |row| {
                Ok(HistoryReflection {
                    id: row.get(0)?,
                    session_id: row.get(1)?,
                    question_text: row.get(2)?,
                    question_category: row.get(3)?,
                    question_difficulty: row.get(4)?,
                    answer: row.get(5)?,
                    commentary: row.get(6)?,
                    created_at: row.get(7)?,
                })
            })
                .map_err(|e| format!("failed reading history rows: {}", e))?;

            rows.collect::<Result<Vec<_>, _>>()
                .map_err(|e| format!("failed reading history row data: {}", e))?
        } else {
            let mut stmt = conn
                .prepare(
                    r#"
                    SELECT id, session_id, question_text, question_category, question_difficulty, answer,
                           commentary, created_at
                    FROM reflections
                    ORDER BY created_at DESC
                    LIMIT ?1
                    "#,
                )
                .map_err(|e| format!("failed preparing history query: {}", e))?;

            let rows = stmt
                .query_map(params![limit], |row| {
                Ok(HistoryReflection {
                    id: row.get(0)?,
                    session_id: row.get(1)?,
                    question_text: row.get(2)?,
                    question_category: row.get(3)?,
                    question_difficulty: row.get(4)?,
                    answer: row.get(5)?,
                    commentary: row.get(6)?,
                    created_at: row.get(7)?,
                })
            })
                .map_err(|e| format!("failed reading history rows: {}", e))?;

            rows.collect::<Result<Vec<_>, _>>()
                .map_err(|e| format!("failed reading history row data: {}", e))?
        };

        let count = reflections.len();
        Ok(HistoryListResponse { reflections, count })
    }

    pub fn set_setting(&self, key: &str, value: &str) -> Result<(), String> {
        let conn = self.connection()?;
        conn.execute(
            r#"
            INSERT INTO settings (key, value, updated_at)
            VALUES (?1, ?2, CURRENT_TIMESTAMP)
            ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP
            "#,
            params![key, value],
        )
        .map_err(|e| format!("failed updating setting: {}", e))?;
        Ok(())
    }

    pub fn get_setting(&self, key: &str) -> Result<Option<String>, String> {
        let conn = self.connection()?;
        let value = conn
            .query_row(
                "SELECT value FROM settings WHERE key = ?1",
                params![key],
                |row| row.get::<_, String>(0),
            )
            .ok();
        Ok(value)
    }

    pub fn export_json(&self) -> Result<(PathBuf, usize, usize, usize, usize), String> {
        let conn = self.connection()?;

        let sessions = query_json_array(
            &conn,
            "SELECT id, started_at, completed_at, question_count, notes FROM sessions ORDER BY id DESC",
        )?;
        let reflections = query_json_array(
            &conn,
            "SELECT id, session_id, question_text, question_category, question_difficulty, answer, commentary, created_at FROM reflections ORDER BY id DESC",
        )?;
        let checkins = query_json_array(
            &conn,
            "SELECT session_id, mood_rating, energy_level, stress_level, whats_alive, session_intention, created_at FROM session_checkin ORDER BY session_id DESC",
        )?;
        let themes = query_json_array(
            &conn,
            "SELECT id, theme_name, notes, first_flagged, last_updated, occurrence_count FROM themes ORDER BY occurrence_count DESC",
        )?;

        let session_count = sessions.len();
        let reflection_count = reflections.len();
        let checkin_count = checkins.len();
        let theme_count = themes.len();

        let payload = json!({
            "app": "pineupple-local",
            "exported_at_unix": current_unix_timestamp(),
            "sessions": sessions,
            "reflections": reflections,
            "checkins": checkins,
            "themes": themes
        });

        let export_dir = self.app_data_dir.join("exports");
        fs::create_dir_all(&export_dir)
            .map_err(|e| format!("failed creating export directory: {}", e))?;

        let export_path = export_dir.join(format!(
            "pineupple-export-{}.json",
            current_unix_timestamp()
        ));

        fs::write(
            &export_path,
            serde_json::to_string_pretty(&payload)
                .map_err(|e| format!("failed serializing export payload: {}", e))?,
        )
        .map_err(|e| format!("failed writing export file: {}", e))?;

        Ok((
            export_path,
            session_count,
            reflection_count,
            checkin_count,
            theme_count,
        ))
    }

    pub fn clear_local_data(&self) -> Result<(), String> {
        let conn = self.connection()?;
        conn.execute("DELETE FROM reflection_themes", [])
            .map_err(|e| format!("failed clearing reflection_themes: {}", e))?;
        conn.execute("DELETE FROM themes", [])
            .map_err(|e| format!("failed clearing themes: {}", e))?;
        conn.execute("DELETE FROM reflections", [])
            .map_err(|e| format!("failed clearing reflections: {}", e))?;
        conn.execute("DELETE FROM session_checkin", [])
            .map_err(|e| format!("failed clearing session_checkin: {}", e))?;
        conn.execute("DELETE FROM sessions", [])
            .map_err(|e| format!("failed clearing sessions: {}", e))?;
        Ok(())
    }
}

fn query_json_array(conn: &Connection, sql: &str) -> Result<Vec<Value>, String> {
    let mut stmt = conn
        .prepare(sql)
        .map_err(|e| format!("failed preparing export query: {}", e))?;

    let col_names: Vec<String> = stmt.column_names().iter().map(|s| s.to_string()).collect();

    let rows = stmt
        .query_map([], |row| {
            let mut object = serde_json::Map::new();
            for (idx, key) in col_names.iter().enumerate() {
                let as_i64: Result<i64, _> = row.get(idx);
                if let Ok(v) = as_i64 {
                    object.insert(key.clone(), Value::from(v));
                    continue;
                }

                let as_string: Result<String, _> = row.get(idx);
                if let Ok(v) = as_string {
                    object.insert(key.clone(), Value::from(v));
                    continue;
                }

                object.insert(key.clone(), Value::Null);
            }
            Ok(Value::Object(object))
        })
        .map_err(|e| format!("failed running export query: {}", e))?;

    Ok(rows.flatten().collect())
}

fn current_unix_timestamp() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs()
}
