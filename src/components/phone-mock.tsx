import { cn } from "@/lib/cn";

type PhoneTone = "green" | "violet" | "amber";
type PhoneAlign = "left" | "right";

const toneMap: Record<PhoneTone, { glow: string; card: string; dot: string }> = {
  green: {
    glow: "bg-[radial-gradient(circle,rgba(132,179,80,0.28)_0%,rgba(132,179,80,0)_72%)]",
    card: "from-[#8dbc53]/30 to-[#7aa04c]/16",
    dot: "bg-[#9fce6a]",
  },
  violet: {
    glow: "bg-[radial-gradient(circle,rgba(138,120,218,0.26)_0%,rgba(138,120,218,0)_72%)]",
    card: "from-[#9282da]/28 to-[#7a67c4]/16",
    dot: "bg-[#b5a8ec]",
  },
  amber: {
    glow: "bg-[radial-gradient(circle,rgba(226,174,96,0.26)_0%,rgba(226,174,96,0)_72%)]",
    card: "from-[#dca252]/30 to-[#c1833d]/14",
    dot: "bg-[#f0c27f]",
  },
};

export function PhoneMock({
  title,
  subtitle,
  tone = "green",
  align = "left",
  className,
}: {
  title: string;
  subtitle: string;
  tone?: PhoneTone;
  align?: PhoneAlign;
  className?: string;
}) {
  const palette = toneMap[tone];

  return (
    <div
      className={cn(
        "relative h-[380px] w-[188px] rounded-[34px] border border-white/14 bg-[linear-gradient(155deg,#2e323b_0%,#1a1d25_52%,#12141a_100%)] p-[5px] shadow-[0_18px_58px_rgba(0,0,0,0.45)] md:h-[430px] md:w-[212px]",
        className,
      )}
    >
      <div className={cn("pointer-events-none absolute inset-0 opacity-45", palette.glow)} />
      <div className="pointer-events-none absolute -bottom-1.5 left-1/2 h-7 w-[76%] -translate-x-1/2 rounded-full bg-black/40 blur-xl" />

      <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,#0f1219_0%,#191d27_62%,#12151d_100%)]">
        <div className="pointer-events-none absolute inset-x-5 top-0 h-9 rounded-b-[16px] bg-black/48" />
        <div className="pointer-events-none absolute inset-x-4 top-0 h-[88px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_72%)]" />
        <div className="pointer-events-none absolute right-[35%] top-[9px] h-1.5 w-1.5 rounded-full bg-white/20" />

        <div className="relative flex h-full flex-col px-2.5 pb-3.5 pt-3">
          <div className="mx-auto h-1 w-12 rounded-full bg-white/25" />
          <div className="mt-2.5 flex items-center justify-between px-1 text-[10px] font-medium tracking-[0.05em] text-white/55">
            <span>09:41</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-flex items-end gap-[1px]">
                <span className="h-1.5 w-[2px] rounded-sm bg-white/45" />
                <span className="h-2 w-[2px] rounded-sm bg-white/50" />
                <span className="h-2.5 w-[2px] rounded-sm bg-white/60" />
              </span>
              <span className="h-[7px] w-[10px] rounded-[2px] border border-white/50 p-[1px]">
                <span className="block h-full w-full rounded-[1px] bg-white/70" />
              </span>
            </span>
          </div>

          <div className={cn("mt-3 px-1", align === "right" ? "text-right" : "text-left")}>
            <div className="inline-flex max-w-[90%] flex-col rounded-2xl border border-white/12 bg-white/[0.06] px-3 py-2 backdrop-blur-sm">
              <div className="text-[11px] font-medium text-white/88">{title}</div>
              <div className="mt-1 text-[10px] leading-4 text-white/58">{subtitle}</div>
            </div>
          </div>

          <div className="mt-2.5 px-1">
            <div
              className={cn(
                "rounded-2xl border border-white/10 bg-gradient-to-br px-3 py-2.5",
                palette.card,
              )}
            >
              <div className="text-[10px] font-medium uppercase tracking-[0.08em] text-white/58">
                Daily insight
              </div>
              <div className="mt-1 text-[11px] leading-4 text-white/88">
                You pause less when you write honestly. Keep going.
              </div>
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5 px-1">
            <div className={cn("h-9 rounded-2xl bg-white/[0.07]", align === "right" ? "ml-7" : "mr-7")} />
            <div className={cn("h-7 rounded-2xl bg-white/[0.08]", align === "right" ? "mr-4" : "ml-4")} />
            <div className={cn("h-12 rounded-2xl bg-white/[0.06]", align === "right" ? "ml-9" : "mr-9")} />
          </div>

          <div className="mt-auto px-1">
            <div className="flex items-center justify-between rounded-2xl border border-white/14 bg-white/[0.06] px-3 py-2 backdrop-blur-sm">
              <span className="text-[10px] text-white/48">Write honestly...</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/13">
                <span className={cn("h-2 w-2 rounded-full", palette.dot)} />
              </span>
            </div>
            <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-white/24" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute left-0 top-[76px] h-10 w-[2px] rounded-r bg-white/18" />
      <div className="pointer-events-none absolute right-0 top-[92px] h-11 w-[2px] rounded-l bg-white/16" />
    </div>
  );
}
