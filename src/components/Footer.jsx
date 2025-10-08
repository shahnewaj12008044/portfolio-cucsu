// Footer.jsx
import React from "react";

export default function Footer() {
  // easy to edit
  const YEAR = new Date().getFullYear();
  const NAME = "মো শাহনেওয়াজ আল হাসান";
  const EMAIL = "mdshahnewajalhasanmern@gmail.com";
  const FACEBOOK = "https://www.facebook.com/share/17LbqM8Gbn/";
  const GITHUB = "https://github.com/shahnewaj12008044";
  const LINKEDIN = "www.linkedin.com/in/shahnewajalhasan";

  const BALLOT = "ব্যালট ০৮";
  const POST_TITLE = "বিজ্ঞান ও তথ্যপ্রযুক্তি বিষয়ক সম্পাদক পদপ্রার্থী";

  return (
    <footer className="bg-slate-900 text-slate-300 mt-10">
      {/* top divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Centered stack */}
        <div className="flex flex-col items-center text-center gap-4">
          {/* Ballot */}
          <span className="inline-block text-xs  sm:text-sm font-black uppercase px-3 py-1 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black shadow-[0_0_10px_rgba(255,255,255,0.15)] ring-2 ring-white/20">
            {BALLOT}
          </span>

          {/* Post */}
          <h4 className="text-sm sm:text-base md:text-lg font-semibold text-emerald-300">
            {POST_TITLE}
          </h4>

          {/* Name */}
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
            {NAME}
          </h3>

          {/* Socials + Email icon in ONE line */}
          <div className="mt-2 flex items-center justify-center gap-3">
            <SocialIcon href={FACEBOOK} label="Facebook">
              {/* Facebook */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M22 12.06C22 6.48 17.52 2 11.94 2 6.36 2 2 6.48 2 12.06c0 4.97 3.66 9.09 8.44 9.94v-7.03H7.9V12.1h2.54V9.84c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.92h2.78l-.44 2.87h-2.34V22c4.78-.85 8.44-4.97 8.44-9.94Z" />
              </svg>
            </SocialIcon>

            <SocialIcon href={GITHUB} label="GitHub">
              {/* GitHub */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.3-1.28-1.64-1.28-1.64-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.72-1.55-2.55-.29-5.24-1.27-5.24-5.63 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.47.11-3.07 0 0 .96-.31 3.16 1.16a10.9 10.9 0 0 1 5.76 0c2.2-1.47 3.16-1.16 3.16-1.16.62 1.6.23 2.78.11 3.07.73.79 1.17 1.8 1.17 3.04 0 4.38-2.7 5.33-5.26 5.61.41.35.77 1.03.77 2.09v3.1c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .5Z"
                />
              </svg>
            </SocialIcon>

            <SocialIcon href={LINKEDIN} label="LinkedIn">
              {/* LinkedIn */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8.5h4V23h-4V8.5Zm7.5 0h3.84v1.97h.05c.53-1.01 1.83-2.08 3.77-2.08C20.46 8.39 23 10.7 23 15v8h-4v-7.11c0-1.7-.03-3.9-2.38-3.9-2.39 0-2.75 1.86-2.75 3.78V23h-4V8.5Z" />
              </svg>
            </SocialIcon>

            {/* Email as icon (in same line) */}
            <SocialIcon href={`mailto:${EMAIL}`} label="Email">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" ry="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </SocialIcon>
          </div>
        </div>

        {/* bottom divider */}
        <div className="mt-8 h-px w-full bg-slate-800" />

        {/* copyright */}
        <div className="mt-4 flex flex-col items-center gap-2 text-sm">
          <p className="text-slate-400">
            © {YEAR} {NAME}. সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p className="text-slate-400">
            Developed <span className="text-emerald-400"></span> by {NAME}
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center h-10 w-10 rounded-full ring-1 ring-emerald-500/40 bg-white/5 text-emerald-200 hover:bg-emerald-500/10 hover:text-emerald-300 transition"
      title={label}
    >
      {children}
      <span className="sr-only">{label}</span>
    </a>
  );
}
