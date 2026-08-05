export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink">
      <div className="flex items-center gap-2 font-display text-lg font-semibold text-bone">
        <span className="inline-block h-2 w-2 rounded-full bg-violet-light glow-violet animate-pulse-rec" />
        C2 Minds
      </div>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-line">
        <div className="h-full w-1/3 animate-scrub bg-[length:200%_100%] bg-gradient-to-r from-violet-dark via-violet to-violet-light" />
      </div>
      <span className="font-mono text-[10px] tracking-widest text-mist">CARREGANDO…</span>
    </div>
  );
}
