# pineupple-local

Local-first reflection app for macOS + iOS (Tauri v2 shell, Rust backend, SQLite persistence).

## What is implemented (v1 MVP)

- Local session lifecycle: start, next question, save reflection, generate commentary, theme flag, end
- Local SQLite persistence with `sessions`, `reflections`, `themes`, `reflection_themes`, `session_checkin`
- History timeline with optional category filtering
- Runtime settings:
- model path configuration (MLX model directory or HF repo)
- model health check
- JSON export
- delete local data
- Resume latest open session

## Command contract (Rust/Tauri commands)

- `session_start(checkin?)`
- `question_next(session_id, category?, difficulty?)`
- `reflection_save(session_id, question, answer)`
- `commentary_generate(session_id, reflection_id)`
- `theme_flag(session_id, reflection_id, theme, notes?)`
- `session_end(session_id, notes?)`
- `history_list(limit?, category?)`
- `session_resume_last()`
- `model_set_path(path)`
- `model_health_check()`
- `get_runtime_status()`
- `export_json()`
- `clear_local_data(confirm)`

## Runtime notes

- Model runtime supports:
- `mlx_lm` (default; ideal for Gemma MLX models on Apple Silicon)
- `llama.cpp` when the configured model path looks like `.gguf` (or `PINEUPPLE_MODEL_RUNTIME=llama`)
- MLX command lookup order:
- `PINEUPPLE_MLX_BIN` env path
- project-local `.venv/bin/mlx_lm.generate`
- fallback command `mlx_lm.generate` from `PATH`
- llama.cpp command lookup:
- `PINEUPPLE_LLAMA_BIN` env path
- fallback command `llama-cli` from `PATH`
- Runtime override:
- `PINEUPPLE_MODEL_RUNTIME=mlx` or `PINEUPPLE_MODEL_RUNTIME=llama`
- On iOS targets, inference runtime is disabled in MVP and fallback commentary is used.
- Reflection loop works fully offline with a local model directory; using a remote HF repo may trigger downloads.

## Local development

```bash
cd /Users/resatugurulu/Developer/compound/projects/pineupple-local
npm install
npm run tauri -- dev
```

If port `1420` is already in use, stop the existing Vite process or change `beforeDevCommand`/`devUrl` in `src-tauri/tauri.conf.json`.

## Build

```bash
cd /Users/resatugurulu/Developer/compound/projects/pineupple-local
npm run build
cd src-tauri
cargo check
cd ..
npm run tauri -- build --debug --bundles app
```
