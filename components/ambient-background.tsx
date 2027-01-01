import { cn } from "@/lib/utils";

export function AmbientBackground({ forceDark = false, fixed = false }: { forceDark?: boolean; fixed?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none overflow-hidden",
        fixed ? "fixed inset-0 z-0" : "absolute inset-0 -z-10",
        forceDark && "dark",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.18),transparent_38%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.14),transparent_42%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.14),transparent_38%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.16),transparent_42%)]" />
      <div className="animate-air-float absolute -left-20 top-16 size-64 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10" />
      <div className="animate-air-float-delayed absolute -right-16 top-1/3 size-72 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-500/10" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 [perspective:700px] [transform-style:preserve-3d]">
        <div className="animate-air-grid absolute inset-0 origin-bottom bg-[linear-gradient(to_right,rgba(14,165,233,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.18)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(to_top,black,transparent_85%)] [transform:rotateX(62deg)] dark:bg-[linear-gradient(to_right,rgba(45,212,191,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.16)_1px,transparent_1px)]" />
      </div>
      <svg
        className="absolute inset-0 size-full opacity-30 dark:opacity-20"
        viewBox="0 0 1200 500"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M-80 180C150 20 300 290 560 130S950 40 1280 190" className="air-flow-line" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        <path d="M-100 300C180 100 390 390 690 210S1040 130 1300 280" className="air-flow-line" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        <path d="M-60 390C240 230 420 470 760 310S1100 250 1260 350" className="air-flow-line" stroke="#E11D48" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      </svg>
      <div className="animate-air-float absolute right-[12%] top-[16%] size-20 rotate-12 rounded-2xl border border-white/60 bg-white/30 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5" />
      <div className="animate-air-float-delayed absolute bottom-[16%] left-[8%] size-12 -rotate-12 rounded-full border border-sky-200/70 bg-sky-100/40 backdrop-blur-sm dark:border-sky-400/20 dark:bg-sky-400/5" />
    </div>
  );
}
