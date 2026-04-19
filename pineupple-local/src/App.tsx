import { KeyboardEvent as ReactKeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

type Tab = "home" | "session" | "history" | "settings";

type SessionCheckin = {
  mood_rating?: number;
  energy_level?: string;
  stress_level?: number;
  whats_alive?: string;
  session_intention?: string;
};

type QuestionPayload = {
  text: string;
  category: string;
  difficulty: string;
  follow_ups: string[];
};

type HistoryReflection = {
  id: number;
  session_id: number;
  question_text: string;
  question_category: string;
  question_difficulty: string;
  answer: string;
  commentary?: string | null;
  created_at: string;
};

type RuntimeStatus = {
  db_path: string;
  model_path?: string;
  platform: string;
  fallback_policy: string;
};

type ModelHealth = {
  ok: boolean;
  runtime: string;
  details: string;
};

type ChatMessage = {
  id: string;
  role: "assistant" | "user" | "system";
  text: string;
  meta?: string;
  followUps?: string[];
  pending?: boolean;
};

const CATEGORIES = ["self_awareness", "relationships", "growth", "values", "purpose"];
const TAB_LABELS: Record<Tab, string> = {
  home: "Start",
  session: "Session",
  history: "History",
  settings: "Settings",
};
const TAB_TITLES: Record<Tab, string> = {
  home: "A quieter place to think.",
  session: "Private reflection thread.",
  history: "Your saved transcripts.",
  settings: "Local runtime controls.",
};
const TAB_SUBTITLES: Record<Tab, string> = {
  home: "Open a new thread in seconds.",
  session: "One prompt at a time.",
  history: "Everything stays on this device.",
  settings: "Model, export, and data controls.",
};

function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [statusMsg, setStatusMsg] = useState<string>("warming local runtime...");

  const [runtime, setRuntime] = useState<RuntimeStatus | null>(null);
  const [history, setHistory] = useState<HistoryReflection[]>([]);
  const [historyCategory, setHistoryCategory] = useState<string>("");

  const [sessionId, setSessionId] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionPayload | null>(null);
  const [answerDraft, setAnswerDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [lastReflectionId, setLastReflectionId] = useState<number | null>(null);
  const [themeName, setThemeName] = useState("");
  const [sessionMessages, setSessionMessages] = useState<ChatMessage[]>([]);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);

  const [mood, setMood] = useState(6);
  const [energy, setEnergy] = useState("medium");
  const [checkinText, setCheckinText] = useState("");

  const [modelPath, setModelPath] = useState("");

  const sessionReady = useMemo(() => sessionId !== null, [sessionId]);

  useEffect(() => {
    void warmupRuntime();
    void loadHistory();
  }, []);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el || tab !== "session") {
      return;
    }
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [sessionMessages, tab]);

  useEffect(() => {
    const el = composerRef.current;
    if (!el || tab !== "session") {
      return;
    }
    el.style.height = "auto";
    const nextHeight = Math.min(Math.max(el.scrollHeight, 86), 220);
    el.style.height = `${nextHeight}px`;
  }, [answerDraft, tab, isSending, currentQuestion, sessionReady]);

  useEffect(() => {
    const onWindowKeyDown = (event: KeyboardEvent) => {
      if (tab !== "session") {
        return;
      }

      const target = event.target as HTMLElement | null;
      const isTypingTarget =
        !!target &&
        (target.tagName === "TEXTAREA" || target.tagName === "INPUT" || target.isContentEditable);

      if (!isTypingTarget && event.key === "/") {
        event.preventDefault();
        composerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onWindowKeyDown);
    return () => window.removeEventListener("keydown", onWindowKeyDown);
  }, [tab]);

  function makeMessageId() {
    return `m-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function pushMessage(message: Omit<ChatMessage, "id"> & { id?: string }) {
    const { id, ...rest } = message;
    setSessionMessages((prev) => [...prev, { id: id ?? makeMessageId(), ...rest }]);
  }

  async function warmupRuntime() {
    try {
      const runtimeState = await invoke<RuntimeStatus>("get_runtime_status");
      setRuntime(runtimeState);
      setModelPath(runtimeState.model_path ?? "");

      if (runtimeState.model_path) {
        const health = await invoke<ModelHealth>("model_health_check");
        setStatusMsg(
          health.ok
            ? `runtime ready (${health.runtime})`
            : `runtime ready with fallback (${health.details})`,
        );
      } else {
        setStatusMsg("runtime ready (fallback commentary active; set model path in Settings)");
      }
    } catch (error) {
      setStatusMsg(`runtime warmup unavailable: ${String(error)}`);
    }
  }

  async function refreshRuntimeStatus() {
    try {
      const runtimeState = await invoke<RuntimeStatus>("get_runtime_status");
      setRuntime(runtimeState);
      setModelPath(runtimeState.model_path ?? "");
    } catch (error) {
      setStatusMsg(`runtime status unavailable: ${String(error)}`);
    }
  }

  async function loadHistory(category?: string) {
    try {
      const res = await invoke<{ reflections: HistoryReflection[]; count: number }>("history_list", {
        limit: 40,
        category: category && category.length > 0 ? category : null,
      });
      setHistory(res.reflections);
    } catch (error) {
      setStatusMsg(`history load failed: ${String(error)}`);
    }
  }

  async function startSession() {
    setStatusMsg("starting session...");

    const checkin: SessionCheckin = {
      mood_rating: mood,
      energy_level: energy,
      stress_level: 5,
      whats_alive: checkinText || undefined,
      session_intention: undefined,
    };

    try {
      const res = await invoke<{ session_id: number; initial_context: { message: string } }>("session_start", {
        checkin,
      });
      setSessionId(res.session_id);
      setCurrentQuestion(null);
      setAnswerDraft("");
      setThemeName("");
      setLastReflectionId(null);
      setSessionMessages([{ id: makeMessageId(), role: "system", text: res.initial_context.message }]);
      setStatusMsg(res.initial_context.message);
      setTab("session");
      await nextQuestion(res.session_id, true);
    } catch (error) {
      setStatusMsg(`session start failed: ${String(error)}`);
    }
  }

  async function resumeLastSession() {
    try {
      const res = await invoke<{ session_id: number | null; message: string }>("session_resume_last");
      setStatusMsg(res.message);

      if (!res.session_id) {
        return;
      }

      setSessionId(res.session_id);
      setCurrentQuestion(null);
      setAnswerDraft("");
      setTab("session");
      setSessionMessages([{ id: makeMessageId(), role: "system", text: res.message }]);
      await nextQuestion(res.session_id, true);
    } catch (error) {
      setStatusMsg(`resume failed: ${String(error)}`);
    }
  }

  async function nextQuestion(existingSessionId?: number, announce = false) {
    const sid = existingSessionId ?? sessionId;
    if (!sid) {
      setStatusMsg("start a session first");
      return;
    }

    try {
      const q = await invoke<QuestionPayload>("question_next", {
        sessionId: sid,
        category: null,
        difficulty: null,
      });
      setCurrentQuestion(q);
      setAnswerDraft("");
      setThemeName("");

      pushMessage({
        role: "assistant",
        text: q.text,
        meta: `${q.category} • ${q.difficulty}`,
        followUps: q.follow_ups,
      });

      setStatusMsg(announce ? "session ready" : "new prompt ready");
    } catch (error) {
      setStatusMsg(`question fetch failed: ${String(error)}`);
    }
  }

  async function sendAnswer() {
    const trimmed = answerDraft.trim();
    if (isSending) {
      setStatusMsg("wait for the current response to finish");
      return;
    }

    if (!sessionId || !currentQuestion || trimmed.length < 2) {
      setStatusMsg("write a bit more before sending");
      return;
    }

    const answerText = trimmed;
    setIsSending(true);
    setAnswerDraft("");
    pushMessage({ role: "user", text: answerText });
    const pendingMessageId = makeMessageId();
    pushMessage({
      id: pendingMessageId,
      role: "assistant",
      text: "Thinking",
      meta: "commentary • generating",
      pending: true,
    });
    setStatusMsg("saving reflection...");

    try {
      const saveRes = await invoke<{ reflection_id: number }>("reflection_save", {
        sessionId,
        question: currentQuestion,
        answer: answerText,
      });
      setLastReflectionId(saveRes.reflection_id);

      const commentaryRes = await invoke<{ commentary: string; runtime: string }>("commentary_generate", {
        sessionId,
        reflectionId: saveRes.reflection_id,
      });

      setSessionMessages((prev) =>
        prev.map((msg) =>
          msg.id === pendingMessageId
            ? {
                ...msg,
                text: commentaryRes.commentary,
                meta: `commentary • ${commentaryRes.runtime}`,
                pending: false,
              }
            : msg,
        ),
      );

      setStatusMsg(`commentary ready (${commentaryRes.runtime})`);
      await loadHistory(historyCategory);
    } catch (error) {
      setSessionMessages((prev) =>
        prev.map((msg) =>
          msg.id === pendingMessageId
            ? {
                ...msg,
                text: "I could not generate commentary this turn. Try sending again.",
                meta: "commentary • unavailable",
                pending: false,
              }
            : msg,
        ),
      );
      setStatusMsg(`send failed: ${String(error)}`);
    } finally {
      setIsSending(false);
    }
  }

  async function flagTheme() {
    if (!sessionId || !lastReflectionId || themeName.trim().length < 2) {
      setStatusMsg("theme needs at least 2 chars and a saved reflection");
      return;
    }

    try {
      await invoke("theme_flag", {
        sessionId,
        reflectionId: lastReflectionId,
        theme: themeName,
        notes: null,
      });
      setStatusMsg("theme tagged");
      setThemeName("");
      await loadHistory(historyCategory);
    } catch (error) {
      setStatusMsg(`theme tag failed: ${String(error)}`);
    }
  }

  async function endSession() {
    if (!sessionId) {
      setStatusMsg("no active session");
      return;
    }

    try {
      const res = await invoke<{ question_count: number }>("session_end", {
        sessionId,
        notes: null,
      });
      setStatusMsg(`session completed (${res.question_count} questions)`);
      setSessionId(null);
      setCurrentQuestion(null);
      setAnswerDraft("");
      setLastReflectionId(null);
      setThemeName("");
      setSessionMessages([]);
      setTab("home");
      await loadHistory(historyCategory);
    } catch (error) {
      setStatusMsg(`session end failed: ${String(error)}`);
    }
  }

  function onComposerKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    const isCmdOrCtrl = event.metaKey || event.ctrlKey;
    const isEnter =
      event.key === "Enter" ||
      event.code === "Enter" ||
      event.code === "NumpadEnter";

    if (event.nativeEvent.isComposing) {
      return;
    }

    if (isCmdOrCtrl && isEnter && !isSending) {
      event.preventDefault();
      event.stopPropagation();
      void sendAnswer();
    }
  }

  async function saveModelPath() {
    if (!modelPath.trim()) {
      setStatusMsg("model path is empty");
      return;
    }
    try {
      const res = await invoke<string>("model_set_path", { path: modelPath.trim() });
      setStatusMsg(res);
      await refreshRuntimeStatus();
    } catch (error) {
      setStatusMsg(`model path save failed: ${String(error)}`);
    }
  }

  async function runHealthCheck() {
    try {
      const res = await invoke<{ ok: boolean; runtime: string; details: string }>("model_health_check");
      setStatusMsg(`${res.ok ? "ok" : "not ready"} via ${res.runtime}: ${res.details}`);
    } catch (error) {
      setStatusMsg(`health check failed: ${String(error)}`);
    }
  }

  async function exportData() {
    try {
      const res = await invoke<{
        export_path: string;
        sessions: number;
        reflections: number;
        checkins: number;
        themes: number;
      }>("export_json");
      setStatusMsg(
        `exported ${res.sessions} sessions, ${res.reflections} reflections, ${res.checkins} check-ins, ${res.themes} themes to ${res.export_path}`,
      );
    } catch (error) {
      setStatusMsg(`export failed: ${String(error)}`);
    }
  }

  async function clearData() {
    const confirmed = window.confirm("Delete all local reflection data? This cannot be undone.");
    if (!confirmed) return;

    try {
      const res = await invoke<string>("clear_local_data", { confirm: true });
      setStatusMsg(res);
      setSessionId(null);
      setCurrentQuestion(null);
      setAnswerDraft("");
      setLastReflectionId(null);
      setThemeName("");
      setSessionMessages([]);
      await loadHistory(historyCategory);
    } catch (error) {
      setStatusMsg(`clear failed: ${String(error)}`);
    }
  }

  return (
    <div className="app-shell">
      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-brand">
            <p className="kicker">pineupple-local</p>
            <p className="trust">local-only • no cloud required</p>
          </div>

          <nav className="sidebar-nav" aria-label="Primary">
            <button className={tab === "home" ? "is-active" : ""} onClick={() => setTab("home")}>
              {TAB_LABELS.home}
            </button>
            <button className={tab === "session" ? "is-active" : ""} onClick={() => setTab("session")}>
              {TAB_LABELS.session}
            </button>
            <button
              className={tab === "history" ? "is-active" : ""}
              onClick={async () => {
                setTab("history");
                await loadHistory(historyCategory);
              }}
            >
              {TAB_LABELS.history}
            </button>
            <button className={tab === "settings" ? "is-active" : ""} onClick={() => setTab("settings")}>
              {TAB_LABELS.settings}
            </button>
          </nav>

          <div className="sidebar-quick">
            <button type="button" className="btn-primary" onClick={startSession}>New chat</button>
            <button type="button" className="btn-ghost" onClick={resumeLastSession}>Resume</button>
          </div>

          {runtime && (
            <p className="sidebar-runtime">
              {runtime.model_path ? "model configured" : "model not configured"}
            </p>
          )}
        </aside>

        <main className={`panel ${tab === "session" ? "panel-session" : ""}`}>
          <header className="view-header">
            <div>
              <p className="view-kicker">{TAB_LABELS[tab]}</p>
              <h1>{TAB_TITLES[tab]}</h1>
              <p className="view-subtitle">{TAB_SUBTITLES[tab]}</p>
            </div>
          </header>

        {tab === "home" && (
          <section className="card home-card">
            <h2>Start a private thread.</h2>
            <p className="muted">
              No audience, no social feed, no cloud account. Just you and one honest conversation.
            </p>

            <div className="quick-box">
              <textarea
                rows={3}
                value={checkinText}
                onChange={(e) => setCheckinText(e.target.value)}
                placeholder="optional check-in: what's alive right now?"
              />

              <div className="chip-row" role="group" aria-label="Energy level">
                <span className="chip-label">energy</span>
                {(["low", "medium", "high"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`chip ${energy === item ? "is-active" : ""}`}
                    onClick={() => setEnergy(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="chip-row" role="group" aria-label="Mood score">
                <span className="chip-label">mood</span>
                {[4, 6, 8].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`chip ${mood === value ? "is-active" : ""}`}
                    onClick={() => setMood(value)}
                  >
                    {value}/10
                  </button>
                ))}
              </div>
            </div>

            <div className="actions home-actions">
              <button type="button" className="btn-primary" onClick={startSession}>Start new chat</button>
              <button type="button" className="btn-ghost" onClick={resumeLastSession}>Resume last chat</button>
            </div>
          </section>
        )}

        {tab === "session" && (
          <section className="card session-card">
            <div className="row-spread session-header">
              <h2>Reflection chat</h2>
              <p className="mono">session: {sessionId ?? "not started"}</p>
            </div>

            <div className="chat-shell">
              <div className="chat-scroll" ref={chatScrollRef}>
                {!sessionReady && sessionMessages.length === 0 ? (
                  <div className="chat-placeholder">
                    <p className="muted">Open Home and start a new chat.</p>
                  </div>
                ) : (
                  sessionMessages.map((msg) => (
                    <article key={msg.id} className={`chat-row ${msg.role} ${msg.pending ? "is-pending" : ""}`}>
                      <div className={`chat-bubble ${msg.pending ? "is-pending" : ""}`}>
                        {msg.meta && <p className="chat-meta">{msg.meta}</p>}
                        {msg.pending ? (
                          <p className="chat-thinking" aria-live="polite">
                            {msg.text}
                            <span className="thinking-dots" aria-hidden="true" />
                          </p>
                        ) : (
                          <p>{msg.text}</p>
                        )}
                        {msg.followUps && msg.followUps.length > 0 && (
                          <ul className="followups">
                            {msg.followUps.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </div>

              <div className="composer-wrap">
                <textarea
                  ref={composerRef}
                  rows={3}
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                  onKeyDown={onComposerKeyDown}
                  onKeyDownCapture={onComposerKeyDown}
                  placeholder={currentQuestion ? "Write your reply... (Cmd/Ctrl+Enter to send)" : "Get next prompt to continue."}
                  disabled={!sessionReady || !currentQuestion || isSending}
                  aria-busy={isSending}
                />

                <div className="actions composer-actions">
                  <button
                    className={`btn-primary ${isSending ? "is-loading" : ""}`}
                    onClick={sendAnswer}
                    disabled={!sessionReady || !currentQuestion || isSending}
                  >
                    {isSending ? "Sending…" : "Send"}
                  </button>
                  <button className="btn-ghost" onClick={() => nextQuestion()} disabled={!sessionReady || isSending}>Next prompt</button>
                  <button className="btn-ghost" onClick={endSession} disabled={!sessionReady || isSending}>End session</button>
                </div>

                {lastReflectionId && (
                  <div className="theme-inline">
                    <input
                      placeholder="Tag theme (optional)"
                      value={themeName}
                      onChange={(e) => setThemeName(e.target.value)}
                    />
                    <button className="btn-ghost" onClick={flagTheme}>Tag</button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === "history" && (
          <section className="card">
            <div className="row-spread">
              <h2>History</h2>
              <button className="btn-ghost" onClick={() => loadHistory(historyCategory)}>Refresh</button>
            </div>

            <div className="chip-row categories" role="group" aria-label="History category filters">
              <button
                type="button"
                className={`chip ${historyCategory === "" ? "is-active" : ""}`}
                onClick={async () => {
                  setHistoryCategory("");
                  await loadHistory("");
                }}
              >
                all
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${historyCategory === cat ? "is-active" : ""}`}
                  onClick={async () => {
                    setHistoryCategory(cat);
                    await loadHistory(cat);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="history-list">
              {history.length === 0 ? (
                <p className="muted">No reflections yet.</p>
              ) : (
                history.map((item) => (
                  <article key={item.id} className="history-item">
                    <p className="mono">#{item.id} • {item.question_category} • {item.created_at}</p>
                    <div className="history-bubble assistant">
                      <p>{item.question_text}</p>
                    </div>
                    <div className="history-bubble user">
                      <p>{item.answer}</p>
                    </div>
                    {item.commentary && (
                      <div className="history-bubble assistant muted">
                        <p>{item.commentary}</p>
                      </div>
                    )}
                  </article>
                ))
              )}
            </div>
          </section>
        )}

        {tab === "settings" && (
          <section className="card">
            <h2>Runtime settings</h2>
            <p className="muted">
              Model path/repo, runtime checks, export, and local data controls. MLX is default; `.gguf`
              paths use llama.cpp.
            </p>

            <label>
              Model path (MLX model dir/HF repo, or local `.gguf` for llama.cpp)
              <input value={modelPath} onChange={(e) => setModelPath(e.target.value)} />
            </label>

            <div className="actions">
              <button className="btn-primary" onClick={saveModelPath}>Save model path</button>
              <button className="btn-ghost" onClick={runHealthCheck}>Run health check</button>
              <button className="btn-ghost" onClick={exportData}>Export JSON</button>
              <button className="btn-danger" onClick={clearData}>Delete all local data</button>
            </div>

            {runtime && (
              <div className="runtime">
                <p><strong>DB:</strong> {runtime.db_path}</p>
                <p><strong>Platform:</strong> {runtime.platform}</p>
                <p><strong>Model:</strong> {runtime.model_path ?? "not configured"}</p>
                <p><strong>Fallback:</strong> {runtime.fallback_policy}</p>
              </div>
            )}
          </section>
        )}
        </main>
      </div>

      <footer className="status">{statusMsg}</footer>
    </div>
  );
}

export default App;
