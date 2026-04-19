use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SessionCheckin {
    pub mood_rating: Option<i64>,
    pub energy_level: Option<String>,
    pub stress_level: Option<i64>,
    pub whats_alive: Option<String>,
    pub session_intention: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct QuestionPayload {
    pub text: String,
    pub category: String,
    pub difficulty: String,
    pub follow_ups: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InitialContext {
    pub total_reflections: i64,
    pub top_themes: Vec<String>,
    pub message: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SessionStartResponse {
    pub session_id: i64,
    pub initial_context: InitialContext,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SessionResumeResponse {
    pub session_id: Option<i64>,
    pub message: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ReflectionSaveResponse {
    pub reflection_id: i64,
    pub session_id: i64,
    pub saved_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CommentaryResponse {
    pub reflection_id: i64,
    pub commentary: String,
    pub runtime: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ThemeFlagResponse {
    pub reflection_id: i64,
    pub theme_id: i64,
    pub theme: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SessionEndResponse {
    pub session_id: i64,
    pub question_count: i64,
    pub started_at: String,
    pub completed_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct HistoryReflection {
    pub id: i64,
    pub session_id: i64,
    pub question_text: String,
    pub question_category: String,
    pub question_difficulty: String,
    pub answer: String,
    pub commentary: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct HistoryListResponse {
    pub reflections: Vec<HistoryReflection>,
    pub count: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RuntimeStatus {
    pub db_path: String,
    pub model_path: Option<String>,
    pub platform: String,
    pub fallback_policy: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct HealthCheckResponse {
    pub ok: bool,
    pub runtime: String,
    pub details: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExportResponse {
    pub export_path: String,
    pub sessions: usize,
    pub reflections: usize,
    pub checkins: usize,
    pub themes: usize,
}
