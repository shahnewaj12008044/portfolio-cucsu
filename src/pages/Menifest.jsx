// ManifestoGrid.jsx
import React from "react";




import { DEFAULT_MANIFESTO } from "../../public/data/Manifesto";

export default function ManifestoSection() {
  return <ManifestoGrid items={DEFAULT_MANIFESTO} />;
}


 function ManifestoGrid({ items = [] }) {
  return (
    <section className="bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* টপ ডিভাইডার */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent mb-6" />

        <h2 className="text-center text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
          আমার ইশতেহার
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <article
              key={idx}
              className="group rounded-2xl ring-1 ring-emerald-500/30 bg-slate-900/50 backdrop-blur p-5 transition hover:ring-emerald-400/40 hover:bg-slate-900/60"
            >
              <h3 className="text-lg sm:text-xl font-bold text-emerald-200">
                {item.tagline}
              </h3>

              <ul className="mt-3 space-y-2 list-disc pl-5 text-slate-200/90 text-sm sm:text-base">
                {(item.points || [])
                  .filter(Boolean)
                  .map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>

              <div className="mt-5 h-px w-full bg-slate-800/80 group-hover:bg-emerald-500/30 transition" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
