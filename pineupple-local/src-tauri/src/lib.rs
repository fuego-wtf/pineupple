mod ai;
mod database;
mod models;
mod questions;

use tauri::{Manager, State};

use database::ReflectionDb;
use models::{
    CommentaryResponse, ExportResponse, HealthCheckResponse, QuestionPayload, RuntimeStatus,
    SessionCheckin, SessionResumeResponse, SessionStartResponse, ThemeFlagResponse,
};

#[derive(Clone)]
struct AppState {
    db: ReflectionDb,
}

#[tauri::command]
fn session_start(state: State<AppState>, checkin: Option<SessionCheckin>) -> Result<SessionStartResponse, String> {
    let (session_id, initial_context) = state.db.session_start(checkin)?;
    Ok(SessionStartResponse {
        session_id,
        initial_context,
    })
}

#[tauri::command]
fn question_next(
    _state: State<AppState>,
    session_id: i64,
    category: Option<String>,
    difficulty: Option<String>,
) -> Result<QuestionPayload, String> {
    let _ = session_id;
    Ok(questions::next_question(
        category.as_deref(),
        difficulty.as_deref(),
    ))
}

#[tauri::command]
fn session_resume_last(state: State<AppState>) -> Result<SessionResumeResponse, String> {
    let session_id = state.db.resume_last_open_session()?;
    let message = if session_id.is_some() {
        "Resumed your latest open session.".to_string()
    } else {
        "No open session found. Start a new one.".to_string()
    };
    Ok(SessionResumeResponse { session_id, message })
}

#[tauri::command]
fn reflection_save(
    state: State<AppState>,
    session_id: i64,
    question: QuestionPayload,
    answer: String,
) -> Result<models::ReflectionSaveResponse, String> {
    state.db.reflection_save(session_id, &question, &answer)
}

#[tauri::command]
fn commentary_generate(
    state: State<AppState>,
    session_id: i64,
    reflection_id: i64,
) -> Result<CommentaryResponse, String> {
    let _ = session_id;
    let answer = state.db.get_reflection_answer(reflection_id)?;
    let model_path = state.db.get_setting("model_path")?;

    let (commentary, runtime) = ai::generate_commentary(&answer, model_path.as_deref());
    state.db.update_commentary(reflection_id, &commentary)?;

    Ok(CommentaryResponse {
        reflection_id,
        commentary,
        runtime,
    })
}

#[tauri::command]
fn theme_flag(
    state: State<AppState>,
    session_id: i64,
    reflection_id: i64,
    theme: String,
    notes: Option<String>,
) -> Result<ThemeFlagResponse, String> {
    let _ = session_id;
    let theme_id = state.db.theme_flag(reflection_id, &theme, notes.as_deref())?;
    Ok(ThemeFlagResponse {
        reflection_id,
        theme_id,
        theme,
    })
}

#[tauri::command]
fn session_end(
    state: State<AppState>,
    session_id: i64,
    notes: Option<String>,
) -> Result<models::SessionEndResponse, String> {
    state.db.session_end(session_id, notes.as_deref())
}

#[tauri::command]
fn history_list(
    state: State<AppState>,
    limit: Option<u32>,
    category: Option<String>,
) -> Result<models::HistoryListResponse, String> {
    state.db
        .history_list(limit.unwrap_or(25), category.as_deref())
}

#[tauri::command]
fn model_set_path(state: State<AppState>, path: String) -> Result<String, String> {
    if path.trim().is_empty() {
        return Err("model path cannot be empty".to_string());
    }
    state.db.set_setting("model_path", &path)?;
    Ok("model path saved".to_string())
}

#[tauri::command]
fn model_health_check(state: State<AppState>) -> Result<HealthCheckResponse, String> {
    let model_path = state.db.get_setting("model_path")?;
    let (ok, runtime, details) = ai::health_check(model_path.as_deref());
    Ok(HealthCheckResponse {
        ok,
        runtime,
        details,
    })
}

#[tauri::command]
fn get_runtime_status(state: State<AppState>) -> Result<RuntimeStatus, String> {
    let model_path = state.db.get_setting("model_path")?;
    let platform = std::env::consts::OS.to_string();
    let fallback_policy =
        "fallback commentary activates if local model runtime fails or is unavailable".to_string();

    Ok(RuntimeStatus {
        db_path: state.db.db_path.display().to_string(),
        model_path,
        platform,
        fallback_policy,
    })
}

#[tauri::command]
fn export_json(state: State<AppState>) -> Result<ExportResponse, String> {
    let (export_path, sessions, reflections, checkins, themes) = state.db.export_json()?;
    Ok(ExportResponse {
        export_path: export_path.display().to_string(),
        sessions,
        reflections,
        checkins,
        themes,
    })
}

#[tauri::command]
fn clear_local_data(state: State<AppState>, confirm: bool) -> Result<String, String> {
    if !confirm {
        return Err("confirm must be true to clear local data".to_string());
    }
    state.db.clear_local_data()?;
    Ok("all reflection data cleared".to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let app_data_dir = app
                .path()
                .app_data_dir()
                .map_err(|e| format!("failed resolving app data dir: {}", e))?;

            std::fs::create_dir_all(&app_data_dir)
                .map_err(|e| format!("failed creating app data dir: {}", e))?;

            let db_path = app_data_dir.join("pineupple-local.db");
            let db = ReflectionDb::new(db_path, app_data_dir)?;

            app.manage(AppState { db });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            session_start,
            question_next,
            session_resume_last,
            reflection_save,
            commentary_generate,
            theme_flag,
            session_end,
            history_list,
            model_set_path,
            model_health_check,
            get_runtime_status,
            export_json,
            clear_local_data
        ])
        .run(tauri::generate_context!())
        .expect("error while running pineupple-local application");
}
