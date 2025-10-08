import { useEffect, useRef, useState } from "react";

export function ManifestoCarousel({ items, intervalMs = 4000 }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [items.length, intervalMs]);

  const go = (dir) => {
    const n = items.length;
    setIndex((i) => (i + (dir === "next" ? 1 : -1) + n) % n);
  };

  return (
    // 🔹 Make this component fill the available height given by parent
    <div className="h-full flex flex-col">
      <h2 className="text-2xl sm:text-3xl font-bold text-emerald-500 mb-4">
        আমার প্রতিশ্রুতি
      </h2>

      {/* 🔹 The content box now takes 80% height of the parent */}
      <div className="relative overflow-hidden rounded-xl ring-1 ring-emerald-300/70  bg-white/5 h-[80%]">
        {/* Use flex so viewport grows; controls stay at bottom */}
        <div className="flex h-full flex-col p-6">
          {/* Viewport: fills available space */}
          <div className="relative flex-1 min-h-0 overflow-hidden">
            {items.map((item, i) => {
              const active = i === index;

              // Support both old (string) and new ({tagline, points}) shapes
              const tagline = typeof item === "string" ? item : item.tagline;
              const points = Array.isArray(item?.points)
                ? item.points.slice(0, 3)
                : [];

              return (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-500 ease-out
                              ${
                                active
                                  ? "opacity-100 translate-x-0"
                                  : i < index
                                  ? "opacity-0 -translate-x-full"
                                  : "opacity-0 translate-x-full"
                              }`}
                >
                  {/* Two-line layout */}
                  <div className="h-full w-full grid content-center">
                    <div className="text-center mx-auto max-w-2xl">
                      {/* 1) Tagline */}
                      <p className="text-lg sm:text-xl font-extrabold t text-slate-100">
                        {i + 1}. {tagline}
                      </p>

                      {/* 2) Explanation (2–3 bullet points) */}
                      {points.length > 0 && (
                        <ul className="mt-3 space-y-1.5 text-left inline-block text-slate-200 text-sm sm:text-base">
                          {points.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls pinned to bottom */}
          <div className="mt-5 flex items-center justify-between">
            <Dots
              count={items.length}
              active={index}
              onClick={setIndex}
              activeClass="bg-emerald-500"
            />
            <Arrows onPrev={() => go("prev")} onNext={() => go("next")} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Arrows({ onPrev, onNext }) {
  const base =
    "inline-flex items-center justify-center h-9 w-9 rounded-full ring-2 ring-emerald-500 text-emerald-600 hover:bg-emerald-900/20";
  return (
    <div className="flex gap-2">
      <button onClick={onPrev} className={base} aria-label="Previous">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button onClick={onNext} className={base} aria-label="Next">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}

function Dots({ count, active, onClick, activeClass = "bg-slate-900" }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onClick(i)}
          className={`h-1.5 w-6 rounded-full transition-all ${
            i === active ? activeClass : "bg-slate-600 w-2.5"
          }`}
          aria-label={`Go to ${i + 1}`}
        />
      ))}
    </div>
  );
}
