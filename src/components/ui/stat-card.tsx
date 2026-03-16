type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  delta?: string;
};

export function StatCard({ label, value, detail, delta }: StatCardProps) {
  return (
    <article className="glass rounded-[28px] p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <h3 className="text-3xl font-semibold text-slate-950">{value}</h3>
        {delta ? (
          <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
            {delta}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p>
    </article>
  );
}
