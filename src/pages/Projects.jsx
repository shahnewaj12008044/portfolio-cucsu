// ProjectsPlaceholder.jsx
import React from "react";

export default function Projects() {
  return (
    <section className="bg-slate-950 min-h-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* টপ ডিভাইডার */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent mb-8" />

        {/* Grid: sm=1, md=2, lg=3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-stretch">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardComingSoon key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CardComingSoon() {
  return (
    <div
      className="
        relative rounded-2xl overflow-hidden
        ring-1 ring-emerald-500/30
        bg-white/5 backdrop-blur-md
        shadow-xl
        transition hover:ring-emerald-400/50 hover:bg-white/10
        min-h-[220px] sm:min-h-[260px] md:min-h-[300px]
        flex items-center justify-center
      "
    >
      {/* হালকা গ্রিড/গ্লো ডেকরেশন */}
      <div className="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,.5),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(16,185,129,.15),transparent_30%,rgba(59,130,246,.12))]" />

      {/* ড্যাশড বর্ডার লুক */}
      <div className="absolute inset-3 rounded-xl border-2 border-dashed border-emerald-400/30" />

      {/* কনটেন্ট */}
      <div className="relative z-10 text-center">
        <span className="inline-block px-4 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
          Placeholder
        </span>

        <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
          Coming Soon
        </h3>

        <p className="mt-2 text-sm text-slate-300/80">
          নতুন প্রজেক্ট শীঘ্রই প্রকাশিত হবে
        </p>
      </div>

      {/* নরম পাল্স অ্যানিমেশন */}
      <div className="absolute inset-0 animate-pulse opacity-10 bg-emerald-300/10" />
    </div>
  );
}
