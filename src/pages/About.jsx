// About.jsx
import React, { useState, useEffect } from "react";

export default function About() {
  // 🔧 নিজের মতো আপডেট করো
  const PROFILE_IMG = "/images/ami.jpg";

  const CERTIFICATES = [
    {
      src: "/certificate/certificate1.jpg",
      title: "Certificate Of Completion of Level-2 Web Development Course",
    },
    {
      src: "/certificate/certificate2.jpg",
      title: "Volunteer Organizer of 11th Bangladesh Junior Science Olympiad",
    },
    {
      src: "/certificate/certificate3.jpg",
      title:
        "Secured 6th position in the 8th Dutch Bangla Bank Prothom Alo Physics Olympiad",
    },
    {
      src: "/certificate/certificate4.jpg",
      title:
        "Certificate of Completion of Complete Research Training : From Zero to Publication.",
    },
    {
      src: "/certificate/certificate5.jpg",
      title:
        "Certificate of Participation in the 18th CUDS Public Speaking Workshop 2023",
    },
    {
      src: "/certificate/certificate6.jpg",
      title:
        "Certificate of Completion of British Council Certificate in English",
    },
    {
      src: "/certificate/certificate7.jpg",
      title:
        "Certificate of Completing of Student Leadership Development Workshop",
    },
  ];

  return (
    <section className="bg-slate-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* top divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent mb-8" />

        {/* === Top: Big Profile Image === */}
  <div className="mx-auto max-w-md">
  <div className="relative rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-xl bg-slate-900/40 backdrop-blur">
    <img
      src={PROFILE_IMG}
      alt="মো শাহনেওয়াজ আল হাসান"
      className="w-full h-auto object-contain"   // ← এখানে বদল
      loading="eager"
    />
  </div>
</div>


        {/* === Intro Text === */}
        <div className="mt-8 rounded-2xl ring-1 ring-emerald-500/30 bg-slate-900/60 backdrop-blur shadow-xl p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-emerald-300 tracking-tight mb-3">
            আমার কথা
          </h2>

          <div className="space-y-4 text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed">
            <p>
              আসসালামু আলাইকুম,{" "}
              <span className="font-semibold text-slate-100">
                আমি মো শাহনেওয়াজ আল হাসান
              </span>
              । পদার্থবিদ্যা বিভাগ, ২০২০–২১ সেশন। পড়ালেখার পাশাপাশি আমি একজন{" "}
              <span className="font-semibold text-emerald-300">
                MERN স্ট্যাক ওয়েব ডেভেলপার
              </span>
              । কলেজ জীবনে{" "}
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.8em] font-semibold bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                নটরডেম কলেজ ম্যাথ ক্লাব
              </span>{" "}
              ও{" "}
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.8em] font-semibold bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                নটরডেম কলেজ ইংলিশ ক্লাব
              </span>
              –এর সক্রিয় সদস্য ছিলাম। বিশ্ববিদ্যালয় জীবনে{" "}
              <span className="text-slate-100">“এক টাকায় শিক্ষা”</span> উদ্যোগে{" "}
              <span className="font-semibold text-emerald-300">
                গ্রাফিক্স ডিজাইন টিম লিডার
              </span>{" "}
              হিসেবে কাজ করছি। এছাড়া{" "}
              <span className="text-slate-100">ভলান্টিয়ার্স ফর বাংলাদেশ</span>
              -এর{" "}
              <span className="text-slate-100">
                চট্টগ্রাম বিশ্ববিদ্যালয় ইনস্টিটিউট রিপ্রেজেন্টেটিভ
              </span>{" "}
              হিসেবে দায়িত্ব পালন করেছি।
            </p>

            <p>
              আমার দীর্ঘদিনের অভিজ্ঞতা ও অর্জিত জ্ঞান কাজে লাগিয়ে
              বিশ্ববিদ্যালয়ের{" "}
              <span className="font-semibold text-emerald-300">
                এনালগ প্রক্রিয়াগুলোকে ধাপে ধাপে ডিজিটাল
              </span>{" "}
              করতে চাই। শিক্ষার্থীদের{" "}
              <span className="text-slate-100">বিজ্ঞান ও প্রযুক্তি</span>
              -সংক্রান্ত প্রতিটি সমস্যায়{" "}
              <span className="font-semibold text-emerald-300">
                ব্যবহারযোগ্য, দ্রুত ও টেকসই সমাধান
              </span>{" "}
              নিয়ে পাশে থাকতে চাই।
            </p>
          </div>
        </div>

        {/* === Certificates Gallery === */}
        <div className="mt-10">
          <h3 className="text-xl sm:text-2xl font-bold text-emerald-300 mb-4">
            আমার অর্জনসমূহ
          </h3>

          <CertificatesGallery
            items={CERTIFICATES}
            autoPlayMs={3500} // ⏱️ অটোপ্লে ইন্টারভ্যাল
            fadeMs={500} // 🎞️ ফেড ডিউরেশন
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------
   CertificatesGallery: উপরে বড় ছবি (ফেড), নিচে থাম্বস (অ্যাকটিভে বর্ডার)
---------------------------------------------- */
/* ---------------------------------------------
   CertificatesGallery with Zoom/Pan + Fade + Autoplay
---------------------------------------------- */
function CertificatesGallery({ items = [], autoPlayMs = 3500, fadeMs = 500 }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // zoom/pan
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const panRef = React.useRef({
    panning: false,
    start: { x: 0, y: 0 },
    origin: { x: 0, y: 0 },
  });

  // autoplay (pause on hover/touch)
  useEffect(() => {
    if (!items.length || items.length < 2 || paused) return;
    const t = setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, autoPlayMs);
    return () => clearInterval(t);
  }, [items.length, autoPlayMs, paused]);

  // reset zoom/pan when slide changes
  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [active]);

  if (!items.length) {
    return (
      <div className="rounded-2xl ring-1 ring-emerald-500/30 bg-slate-900/40 backdrop-blur p-8 text-center text-slate-300">
        কোনো সার্টিফিকেট যোগ করা হয়নি।
      </div>
    );
  }

  const incZoom = () => setZoom((z) => Math.min(4, Math.round((z + 0.25) * 100) / 100));
  const decZoom = () => setZoom((z) => Math.max(1, Math.round((z - 0.25) * 100) / 100));
  const resetZoom = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const onPointerDown = (e) => {
    if (zoom <= 1) return;
    panRef.current.panning = true;
    panRef.current.start = { x: e.clientX, y: e.clientY };
    panRef.current.origin = { ...offset };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!panRef.current.panning) return;
    const dx = e.clientX - panRef.current.start.x;
    const dy = e.clientY - panRef.current.start.y;
    setOffset({ x: panRef.current.origin.x + dx, y: panRef.current.origin.y + dy });
  };
  const onPointerUp = (e) => {
    panRef.current.panning = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };
  const onDoubleClick = () => {
    if (zoom === 1) setZoom(2);
    else resetZoom();
  };

  const imgCursor =
    zoom === 1 ? "cursor-zoom-in" : panRef.current.panning ? "cursor-grabbing" : "cursor-grab";

  return (
    <div
      className="rounded-2xl ring-1 ring-emerald-500/30 bg-slate-900/60 backdrop-blur shadow-xl p-4 sm:p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {/* বড় ভিউ: fade + zoom/pan */}
      <div className="relative w-full overflow-hidden rounded-xl ring-1 ring-white/10 bg-slate-900/30 min-h-[220px] sm:min-h-[320px]">
        {items.map((it, i) => {
          const isActive = active === i;
          return (
            <div
              key={it.src}
              className={[
                "absolute inset-0 flex items-center justify-center transition-opacity",
                isActive ? "opacity-100" : "opacity-0",
              ].join(" ")}
              style={{ transitionDuration: `${fadeMs}ms` }}
            >
              {isActive && (
                <img
                  src={it.src}
                  alt={it.title || `Certificate ${i + 1}`}
                  className={[
                    "select-none touch-none",
                    "max-w-full max-h-full object-contain bg-slate-900/20",
                    imgCursor,
                  ].join(" ")}
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                    transition: panRef.current.panning ? "none" : "transform 120ms ease-out",
                  }}
                  draggable={false}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerLeave={onPointerUp}
                  onDoubleClick={onDoubleClick}
                />
              )}
            </div>
          );
        })}

        {/* নিচে টাইটেল ব্যাজ */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-3">
          <div className="inline-flex items-center gap-2 rounded-lg
                          bg-slate-950/70 backdrop-blur-sm px-3 py-1.5
                          ring-1 ring-emerald-500/40
                          shadow-[0_2px_10px_rgba(16,185,129,0.15)]">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-emerald-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
            </svg>
            <span className="text-xs sm:text-sm font-semibold text-emerald-200 truncate max-w-[65vw] sm:max-w-[360px]">
              {items[active]?.title || `Certificate ${active + 1}`}
            </span>
          </div>
        </div>

        {/* নেভিগেশন অ্যারো */}
        {items.length > 1 && (
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-3">
            <NavBtn
              onClick={() => setActive((i) => (i - 1 + items.length) % items.length)}
              ariaLabel="Previous"
            />
            <NavBtn
              onClick={() => setActive((i) => (i + 1) % items.length)}
              ariaLabel="Next"
            />
          </div>
        )}

        {/* Zoom controls (top-right) */}
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-slate-950/70 backdrop-blur-sm
                        ring-1 ring-white/15 rounded-full px-1.5 py-1 shadow-md">
          <ZBtn onClick={decZoom} title="Zoom out (−)">
            <path d="M5 12h14" />
          </ZBtn>
          <span className="text-[11px] px-1.5 text-emerald-200 tabular-nums">{Math.round(zoom * 100)}%</span>
          <ZBtn onClick={incZoom} title="Zoom in (+)">
            <path d="M12 5v14M5 12h14" />
          </ZBtn>
          <ZBtn onClick={resetZoom} title="Reset">
            <circle cx="12" cy="12" r="9" />
          </ZBtn>
        </div>
      </div>

      {/* থাম্বনেইলস: অ্যাকটিভে গ্রেডিয়েন্ট বর্ডার */}
      <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-2">
        {items.map((it, i) => {
          const isActive = i === active;
          return (
            <button
              key={it.src}
              onClick={() => setActive(i)}
              className="shrink-0"
              title={it.title || `Certificate ${i + 1}`}
              aria-label={`Show ${it.title || `Certificate ${i + 1}`}`}
            >
              <div
                className={[
                  "rounded-lg p-[2px] transition",
                  isActive
                    ? "bg-gradient-to-r from-emerald-400 to-cyan-300 shadow-[0_0_0_2px_rgba(16,185,129,0.5)]"
                    : "bg-white/10 hover:bg-emerald-400/20",
                ].join(" ")}
              >
                <div className="rounded-[10px] overflow-hidden ring-1 ring-white/10">
                  <img
                    src={it.src}
                    alt={it.title || `Certificate ${i + 1}`}
                    className="h-16 w-24 sm:h-20 sm:w-28 object-cover bg-slate-800"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* Zoom button (icon-only) */
function ZBtn({ onClick, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full
                 text-emerald-200 hover:text-emerald-100
                 bg-black/30 hover:bg-black/40
                 ring-1 ring-white/15"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"
           strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}


/* ছোট ন্যাভিগেশন বাটন (ঐচ্ছিক) */
function NavBtn({ onClick, ariaLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-black/30 text-emerald-200 ring-1 ring-white/20 hover:bg-black/40 focus:outline-none"
    >
      {/* Chevron আইকন */}
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ariaLabel === "Previous" ? (
          <path d="M15 18l-6-6 6-6" />
        ) : (
          <path d="M9 18l6-6-6-6" />
        )}
      </svg>
    </button>
  );
}
