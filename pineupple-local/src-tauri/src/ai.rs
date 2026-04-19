use std::path::{Path, PathBuf};
use std::process::Command;

const MAX_GENERATION_TOKENS: usize = 160;
const MAX_OUTPUT_CHARS: usize = 900;

pub fn generate_commentary(answer: &str, model_path: Option<&str>) -> (String, String) {
    let prompt = format!(
        "You are Pineupple, a private reflection partner. Keep your response under 90 words, calm, specific, and non-judgmental. Reflect the user answer and ask one gentle follow-up question.\n\nUser answer:\n{}\n\nCommentary:",
        answer
    );

    if let Some(model) = model_path {
        let runtime = resolve_runtime(model);
        let generation = match runtime {
            RuntimeKind::Mlx => run_mlx_generate(model, &prompt, MAX_GENERATION_TOKENS),
            RuntimeKind::LlamaCpp => run_llama_generate(model, &prompt, MAX_GENERATION_TOKENS),
        };

        match generation {
            Ok(commentary) => {
                if !commentary.trim().is_empty() {
                    return (clean_output(&commentary), runtime.label().to_string());
                }
            }
            Err(err) => {
                let fallback_runtime = format!("fallback ({} error: {})", runtime.label(), shorten(&err, 140));
                return (fallback_commentary(answer), fallback_runtime);
            }
        }
    }

    (fallback_commentary(answer), "fallback".to_string())
}

pub fn health_check(model_path: Option<&str>) -> (bool, String, String) {
    if let Some(model) = model_path {
        let probe_prompt = "Reply with exactly: READY";
        let runtime = resolve_runtime(model);
        let probe = match runtime {
            RuntimeKind::Mlx => run_mlx_generate(model, probe_prompt, 12),
            RuntimeKind::LlamaCpp => run_llama_generate(model, probe_prompt, 12),
        };

        match probe {
            Ok(out) => {
                let trimmed = out.trim();
                let upper = trimmed.to_uppercase();
                if !trimmed.is_empty() {
                    let ok = upper.contains("READY");
                    let details = if ok {
                        format!("model responded: {}", trimmed)
                    } else {
                        format!("model responded unexpectedly: {}", trimmed)
                    };
                    (ok, runtime.label().to_string(), details)
                } else {
                    (
                        false,
                        runtime.label().to_string(),
                        "model responded with empty output".to_string(),
                    )
                }
            }
            Err(err) => (false, runtime.label().to_string(), err),
        }
    } else {
        (
            true,
            "fallback".to_string(),
            "no model path configured; fallback commentary is active".to_string(),
        )
    }
}

#[derive(Clone, Copy)]
enum RuntimeKind {
    Mlx,
    LlamaCpp,
}

impl RuntimeKind {
    fn label(self) -> &'static str {
        match self {
            RuntimeKind::Mlx => "mlx-lm",
            RuntimeKind::LlamaCpp => "llama.cpp",
        }
    }
}

fn resolve_runtime(model_path: &str) -> RuntimeKind {
    if let Ok(explicit_runtime) = std::env::var("PINEUPPLE_MODEL_RUNTIME") {
        let normalized = explicit_runtime.trim().to_ascii_lowercase();
        if normalized == "llama" || normalized == "llama.cpp" || normalized == "llamacpp" {
            return RuntimeKind::LlamaCpp;
        }
        if normalized == "mlx" || normalized == "mlx-lm" || normalized == "mlxlm" {
            return RuntimeKind::Mlx;
        }
    }

    if looks_like_gguf(model_path) {
        return RuntimeKind::LlamaCpp;
    }

    RuntimeKind::Mlx
}

fn looks_like_gguf(model_path: &str) -> bool {
    let lowered = model_path.to_ascii_lowercase();
    lowered.ends_with(".gguf")
        || lowered.contains(".gguf")
        || lowered.contains("/gguf")
        || lowered.contains("llama.cpp")
}

fn run_mlx_generate(model_path: &str, prompt: &str, max_tokens: usize) -> Result<String, String> {
    if cfg!(target_os = "ios") {
        return Err("mlx runtime is disabled on iOS for MVP; fallback active".to_string());
    }

    let command = resolve_mlx_command();
    let mut cmd = Command::new(&command.program);
    for arg in &command.base_args {
        cmd.arg(arg);
    }

    let output = cmd
        .arg("--model")
        .arg(model_path)
        .arg("--prompt")
        .arg(prompt)
        .arg("--max-tokens")
        .arg(max_tokens.to_string())
        .arg("--temp")
        .arg("0.4")
        .arg("--top-p")
        .arg("0.9")
        .arg("--extra-eos-token")
        .arg("<end_of_turn>")
        .arg("--verbose")
        .arg("false")
        .output()
        .map_err(|e| format!("failed to execute mlx runtime: {}", e))?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr).trim().to_string();
        return Err(format!("mlx-lm failed: {}", stderr));
    }

    let stdout = String::from_utf8_lossy(&output.stdout).to_string();
    Ok(stdout)
}

fn run_llama_generate(model_path: &str, prompt: &str, max_tokens: usize) -> Result<String, String> {
    if cfg!(target_os = "ios") {
        return Err("llama.cpp runtime is disabled on iOS for MVP; fallback active".to_string());
    }

    let command = resolve_llama_command();
    let mut cmd = Command::new(&command.program);
    for arg in &command.base_args {
        cmd.arg(arg);
    }

    let output = cmd
        .arg("-m")
        .arg(model_path)
        .arg("-p")
        .arg(prompt)
        .arg("-n")
        .arg(max_tokens.to_string())
        .arg("--temp")
        .arg("0.4")
        .arg("--top-p")
        .arg("0.9")
        .arg("--no-display-prompt")
        .output()
        .map_err(|e| format!("failed to execute llama.cpp runtime: {}", e))?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr).trim().to_string();
        return Err(format!("llama.cpp failed: {}", stderr));
    }

    let stdout = String::from_utf8_lossy(&output.stdout).to_string();
    Ok(stdout)
}

struct MlxCommand {
    program: String,
    base_args: Vec<String>,
}

fn resolve_mlx_command() -> MlxCommand {
    if let Ok(explicit) = std::env::var("PINEUPPLE_MLX_BIN") {
        let explicit_trimmed = explicit.trim();
        if !explicit_trimmed.is_empty() {
            return MlxCommand {
                program: explicit_trimmed.to_string(),
                base_args: Vec::new(),
            };
        }
    }

    let local_venv = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join(".venv")
        .join("bin")
        .join("mlx_lm.generate");
    if local_venv.exists() {
        return MlxCommand {
            program: local_venv.display().to_string(),
            base_args: Vec::new(),
        };
    }

    if let Some(python) = resolve_local_venv_python() {
        return MlxCommand {
            program: python,
            base_args: vec!["-m".to_string(), "mlx_lm.generate".to_string()],
        };
    }

    MlxCommand {
        program: "mlx_lm.generate".to_string(),
        base_args: Vec::new(),
    }
}

fn resolve_llama_command() -> MlxCommand {
    if let Ok(explicit) = std::env::var("PINEUPPLE_LLAMA_BIN") {
        let explicit_trimmed = explicit.trim();
        if !explicit_trimmed.is_empty() {
            return MlxCommand {
                program: explicit_trimmed.to_string(),
                base_args: Vec::new(),
            };
        }
    }

    MlxCommand {
        program: "llama-cli".to_string(),
        base_args: Vec::new(),
    }
}

fn resolve_local_venv_python() -> Option<String> {
    let candidates = [
        Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("..")
            .join(".venv")
            .join("bin")
            .join("python3"),
        PathBuf::from(".venv/bin/python3"),
    ];

    candidates
        .iter()
        .find(|path| path.exists())
        .map(|path| path.display().to_string())
}

fn clean_output(raw: &str) -> String {
    let sanitized = raw
        .replace("<end_of_turn>", " ")
        .replace("<eos>", " ")
        .replace("<bos>", " ")
        .replace(" PTR ", " ");

    let trimmed = sanitized
        .lines()
        .map(str::trim)
        .filter(|line| !line.is_empty())
        .collect::<Vec<_>>()
        .join("\n");

    if trimmed.len() > MAX_OUTPUT_CHARS {
        trimmed[..MAX_OUTPUT_CHARS].to_string()
    } else {
        trimmed
    }
}

fn shorten(value: &str, max_chars: usize) -> String {
    if value.chars().count() <= max_chars {
        return value.to_string();
    }
    let clipped: String = value.chars().take(max_chars).collect();
    format!("{}...", clipped)
}

fn fallback_commentary(answer: &str) -> String {
    let concise = answer.trim();
    let excerpt = if concise.len() > 200 {
        format!("{}...", &concise[..200])
    } else {
        concise.to_string()
    };

    format!(
        "I hear two threads in this: {}\n\nYou are naming something real without dramatizing it. What is one specific sentence you could say this week that would reduce the weight by 10%?",
        excerpt
    )
}
