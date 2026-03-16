import { ChartPoint } from "@/lib/types";

type SimpleChartProps = {
  data: ChartPoint[];
  suffix?: string;
};

export function SimpleChart({ data, suffix = "" }: SimpleChartProps) {
  const max = Math.max(...data.map((item) => item.value));

  return (
    <div className="space-y-4">
      {data.map((item) => (
        <div key={item.label} className="space-y-2">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>{item.label}</span>
            <span className="font-semibold text-slate-900">
              {item.value}
              {suffix}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--ocean))]"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
