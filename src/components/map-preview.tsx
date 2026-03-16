import { Property } from "@/lib/types";

type MapPreviewProps = {
  properties: Property[];
  title?: string;
};

export function MapPreview({ properties, title = "Interactive map-ready search canvas" }: MapPreviewProps) {
  return (
    <div className="glass rounded-[32px] p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Map layer</p>
          <h3 className="display text-3xl text-slate-950">{title}</h3>
        </div>
        <p className="max-w-xs text-right text-sm text-slate-600">
          Designed as a drop-in shell for Google Maps or Mapbox tiles with geospatial filters.
        </p>
      </div>
      <div className="relative mt-6 h-[380px] overflow-hidden rounded-[28px] border border-black/10 bg-[linear-gradient(160deg,#d8ecf5_0%,#f7e3d4_52%,#e8f0db_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.45),transparent_22%),linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.15)_35%,transparent_70%)]" />
        <div className="absolute inset-4 rounded-[22px] border border-white/50" />
        {properties.map((property) => (
          <div
            key={property.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${property.coordinates.x}%`, top: `${property.coordinates.y}%` }}
          >
            <div className="rounded-full border-4 border-white bg-[var(--ocean)] px-3 py-2 text-xs font-semibold text-white shadow-xl">
              {property.neighborhood}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
