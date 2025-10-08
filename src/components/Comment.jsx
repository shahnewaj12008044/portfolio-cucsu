// Comments.jsx
import React from "react";

export default function Comments() {
  const FORM_EMBED =
    "https://docs.google.com/forms/d/e/1FAIpQLSc6vFY1LHV_x2EXjIWD9sG_2Vz9xghKz2ML3FUzvcyKZDFCUw/viewform?embedded=true";

  return (
    <section className="bg-slate-950 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Card with border + padding + heading */}
        <div className="rounded-2xl border border-emerald-500/40 bg-slate-900/60 shadow-xl">
          <h2 className="text-emerald-300 text-xl sm:text-2xl font-semibold px-4 sm:px-6 py-4 border-b border-emerald-500/20">
            মতামত / মন্তব্য ফর্ম
          </h2>

          <div className="p-4 sm:p-6 ">
            <iframe
              title="মতামত / মন্তব্য ফর্ম"
              src={FORM_EMBED}
              className="w-full rounded-xl"
              style={{ height: "1100px", display: "block" }}
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
            >
              Loading…
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
