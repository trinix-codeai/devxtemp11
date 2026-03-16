type BadgeProps = {
  children: React.ReactNode;
  tone?: "default" | "accent" | "success" | "dark";
};

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  default: "bg-white/70 text-slate-700",
  accent: "bg-[var(--accent-soft)] text-[var(--accent-deep)]",
  success: "bg-[var(--mint)] text-emerald-900",
  dark: "bg-[var(--ocean)] text-white",
};

export function Badge({ children, tone = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
