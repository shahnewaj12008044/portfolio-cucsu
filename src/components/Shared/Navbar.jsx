import { useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";

/*//! ===================== আইকন ===================== */
const IconHome = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconUser = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm8 9a8 8 0 1 0-16 0"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconManifest = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M9 3h6l4 4v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M15 3v4h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 14l2 2 4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconFolder = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconMegaphone = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 11v2l9 3V8L3 11Zm9-3 7-2v12l-7-2M6 13l1.2 4.5A2 2 0 0 0 9.1 19H12"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/*//! ===================== স্ট্রিং ===================== */
const T = {
  name: "মোঃ শাহনেওয়াজ আল হাসান",
  org: "চাকসু ২০২৫",
  subtitle: "বিজ্ঞান ও তথ্যপ্রযুক্তি সম্পাদক পদপ্রার্থী",
  ballot: "ব্যালট নং ৮",
  home: "হোম",
  about: "পরিচিতি",
  manifest: "ইশতেহার",
  projects: "উদ্যোগ",
  cta: "আমাকে ভোট দিন",
};

/* ===================== Navbar ===================== */
export default function NavbarItem() {
  const topBarRef = useRef(null);

  // optional: still keep this if you want dynamic padding vars
  useEffect(() => {
    const root = document.documentElement;
    const setVars = () => {
      const topH = topBarRef.current?.offsetHeight || 64;
      root.style.setProperty("--nav-top", `${topH}px`);
    };
    setVars();
    window.addEventListener("resize", setVars);
    return () => window.removeEventListener("resize", setVars);
  }, []);

  const t = T;

  return (
    <nav className="w-full sticky top-0 z-50 text-white">
      <div ref={topBarRef} className="animated-gradient p-2 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            {/* ব্র্যান্ড */}
            <NavLink to="/" className="select-none" aria-label="Home">
              <div className="leading-tight">
                <div className="flex items-center gap-1 sm:gap-2 flex-nowrap min-w-0">
                  <span
                    className={[
                      "flex-1 min-w-0 truncate",
                      "text-sm sm:text-lg md:text-2xl font-extrabold uppercase",
                      "bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-clip-text text-transparent",
                      "tracking-normal",
                      "drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]",
                    ].join(" ")}
                  >
                    {t.name}
                  </span>

                  <span className="shrink-0 whitespace-nowrap text-[9px] sm:text-xs font-bold uppercase px-2 py-0.5 rounded-full bg-white/20 ring-1 ring-white/40">
                    {t.org}
                  </span>
                </div>

                <div className="mt-1 flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-black uppercase px-3 py-1 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black shadow-[0_0_10px_rgba(255,255,255,0.5)] text-center ring-2 ring-white/40">
                    {t.subtitle}
                  </span>
                  <span className="text-[10px] sm:text-xs font-black uppercase px-3 py-1 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black shadow-[0_0_10px_rgba(255,255,255,0.5)] ring-2 text-center ring-white/40">
                    {t.ballot}
                  </span>
                </div>
              </div>
            </NavLink>

            {/* ডেস্কটপ ন্যাভ */}
            <div className="hidden text-white/90 md:flex my-2 items-center gap-2">
              <NavItem to="/home" label={t.home} />
              <NavItem to="/about" label={t.about} />
              <NavItem to="/manifest" label={t.manifest} />
              <NavItem to="/projects" label={t.projects} />
              <NavLink
                to="/contact"
                className="btn-cta ml-2 text-xs m-2 md:text-base"
              >
                {t.cta}
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* মোবাইল ন্যাভ */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-50 animated-gradient border-t border-blue-400  pb-[env(safe-area-inset-bottom)]"
        role="navigation"
        aria-label="Mobile"
      >
        <ul className="grid grid-cols-5 my-2 gap-0 relative z-10">
          <MobileTab to="/home" label={t.home} icon={<IconHome className="w-6 h-6" />} />
          <MobileTab to="/about" label={t.about} icon={<IconUser className="w-6 h-6" />} />
          <MobileTab to="/manifest" label={t.manifest} icon={<IconManifest className="w-6 h-6" />} />
          <MobileTab to="/projects" label={t.projects} icon={<IconFolder className="w-6 h-6" />} />
          <MobileTab to="/contact" label={t.cta} icon={<IconMegaphone className="w-6 h-6" />} />
        </ul>
      </nav>
    </nav>
  );
}

/* ন্যাভ আইটেম */
function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "relative px-2 sm:px-3 py-1 rounded-lg font-bold text-xs sm:text-sm md:text-base transition",
          "hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]",
          isActive ? "text-white" : "text-white/90",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
}

/* মোবাইল ট্যাব */
function MobileTab({ to, label, icon }) {
  return (
    <li className="grid place-items-center">
      <NavLink
        to={to}
        className={({ isActive }) =>
          [
            "h-12 w-full flex flex-col items-center justify-center text-center rounded-lg px-1 text-[10px] font-semibold transition",
            isActive ? "text-black bg-white" : "text-white/80",
          ].join(" ")
        }
      >
        <span className="mb-0.5">{icon}</span>
        <span>{label}</span>
      </NavLink>
    </li>
  );
}
