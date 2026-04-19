import Link from "next/link";

import { Container } from "@/components/container";

const macDownloadUrl =
  process.env.NEXT_PUBLIC_MACOS_APP_URL ?? "https://github.com/fuego-wtf/pineupple/releases/latest";
const macReleaseNotesUrl =
  process.env.NEXT_PUBLIC_MACOS_RELEASE_NOTES_URL ?? "https://github.com/fuego-wtf/pineupple/releases";

const mlxSetup = [
  "brew install uv",
  "uv tool install mlx-lm",
  "mlx_lm.generate --help",
  "mlx_lm.generate --model <gemma-4-mlx-repo-or-local-path> --prompt \"READY\" --max-tokens 8",
];

const llamaSetup = [
  "brew install llama.cpp",
  "mkdir -p ~/Models/gemma",
  "# put your Gemma 4 GGUF file here, e.g. ~/Models/gemma/gemma-4b-it-Q4_K_M.gguf",
  "llama-cli -m ~/Models/gemma/<your-model>.gguf -p \"READY\" -n 8 --no-display-prompt",
];

const onboardingSteps = [
  {
    title: "Download + open the app",
    body: "Install Pineupple Local on macOS and open it once so the app directory and local database are created.",
  },
  {
    title: "Choose your model runtime",
    body: "Use MLX for fastest Apple Silicon setup, or choose a local GGUF path for llama.cpp.",
  },
  {
    title: "Run health check in Settings",
    body: "Paste model path, save it, then run health check until runtime shows ready.",
  },
  {
    title: "Start your first reflection thread",
    body: "Begin a new chat, send your first answer, and confirm commentary appears from your selected runtime.",
  },
];

export default function MobileAppPage() {
  return (
    <main>
      <section className="hero">
        <Container className="app-hero app-hero-desktop">
          <div>
            <div className="kicker">
              <span className="kicker-dot" />
              <span className="label">Sec the app</span>
            </div>
            <h1 className="display" style={{ fontSize: "clamp(40px, 5.4vw, 64px)" }}>
              Pineupple Local for macOS.
            </h1>
            <p className="lede" style={{ marginTop: 24 }}>
              A local-first reflection app. Your data stays on your machine. You can run Gemma with MLX or
              llama.cpp and keep the full reflection loop offline.
            </p>

            <div className="app-download-row">
              <a href={macDownloadUrl} className="btn btn-primary pine-focus-visible" target="_blank" rel="noreferrer">
                Download for macOS
              </a>
              <a
                href={macReleaseNotesUrl}
                className="btn btn-outline pine-focus-visible"
                target="_blank"
                rel="noreferrer"
              >
                Release notes
              </a>
              <Link href="/plans" className="btn btn-ghost pine-focus-visible">
                iOS / Android updates
              </Link>
            </div>
            <p className="small" style={{ marginTop: 16 }}>
              First run target: 5 minutes from install to first model-backed reply.
            </p>
          </div>

          <div className="app-funnel-card" aria-label="Local app onboarding flow">
            <p className="mono">install funnel</p>
            <ol>
              {onboardingSteps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="band">
        <Container>
          <div className="meta-head">
            <div className="label">
              <span className="num">Sec 01</span>
              Model runtime setup
            </div>
            <div className="mono">choose one path and verify with READY</div>
          </div>

          <div className="runtime-grid">
            <article className="runtime-card">
              <div className="runtime-head">
                <h2 className="h3">Recommended: Gemma via MLX</h2>
                <span className="mono">apple silicon fast-path</span>
              </div>
              <pre className="install-code">
                <code>{mlxSetup.join("\n")}</code>
              </pre>
              <p className="small">
                In app Settings, set model path to the MLX directory or HF repo, then run health check.
              </p>
            </article>

            <article className="runtime-card">
              <div className="runtime-head">
                <h2 className="h3">Alternative: Gemma GGUF via llama.cpp</h2>
                <span className="mono">offline gguf path</span>
              </div>
              <pre className="install-code">
                <code>{llamaSetup.join("\n")}</code>
              </pre>
              <p className="small">
                In app Settings, set model path to your local <code>.gguf</code> file, then run health check.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band">
        <Container>
          <div className="meta-head">
            <div className="label">
              <span className="num">Sec 02</span>
              New user experience
            </div>
            <div className="mono">ship a calm path, not just a binary</div>
          </div>

          <div className="steps">
            <article className="step">
              <div className="n">01</div>
              <h3>Landing to download</h3>
              <p>
                User opens <code>/mobile-app</code> and gets one primary call-to-action: download the macOS app.
              </p>
            </article>
            <article className="step">
              <div className="n">02</div>
              <h3>Runtime decision in under 30s</h3>
              <p>Show MLX as default and llama.cpp as advanced path, each with tested commands.</p>
            </article>
            <article className="step">
              <div className="n">03</div>
              <h3>First success moment</h3>
              <p>Health check returns READY, then first reflection answer gets model-backed commentary.</p>
            </article>
          </div>
        </Container>
      </section>
    </main>
  );
}
