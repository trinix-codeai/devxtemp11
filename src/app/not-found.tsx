import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell py-24">
      <div className="glass rounded-[40px] p-10 text-center md:p-16">
        <p className="eyebrow">Page not found</p>
        <h1 className="display mt-4 text-5xl text-slate-950 md:text-7xl">This listing slipped off the map.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
          The page may have moved, expired, or been removed from the public experience.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/properties"
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
          >
            Browse properties
          </Link>
          <Link
            href="/"
            className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
