import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";


export default function ProfileBoxBn() {
  return (
    <motion.div
  initial={{ opacity: 0, y: 40, scale: 0.98 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
  viewport={{ once: true, margin: "-100px" }}
  className="relative mx-auto max-w-4xl rounded-3xl border border-white/20 
             bg-gradient-to-br from-slate-900/40 via-slate-800/30 to-slate-900/40 
             p-6 sm:p-8 md:p-10 text-white shadow-2xl backdrop-blur-[2px]"
>

      {/* দুই কলামের কনটেন্ট */}
      <div className="flex flex-col md:flex-row md:items-stretch md:gap-8">
        {/* বাম পাশ */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="flex-1"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-teal-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
            মো শাহনেওয়াজ আল হাসান
          </h1>

          <ul className="mt-4 space-y-2 text-base sm:text-lg md:text-xl  text-white/90">
            <li>পদার্থবিদ্যা ২০-২১</li>
            {/* <li className="flex items-center gap-2">সিজিপিএ  :  <span className="text-[10px] sm:text-sm uppercase px-3 py-1 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black shadow-[0_0_10px_rgba(255,255,255,0.5)] ring-2 text-center ring-white/40 font-bold"> ৩.৫০+</span></li> */}
            <li>গ্রাফিক্স টিম লিডার <span className="font-bold">“এক টাকায় শিক্ষা”</span></li>
            <li className="font-bold italic">MERN Stack Developer <span className="text-sm font-semibold">(2 years+ Experience)</span></li>
          </ul>
        </motion.div>

        {/* ডিভাইডার: ছোট স্ক্রিনে আড়াআড়ি, বড় স্ক্রিনে উল্লম্ব */}
        <div className="my-6 md:my-0">
          <div className="md:hidden h-px w-full bg-white/15" />
          <div className="hidden md:block h-full w-px bg-white/15" />
        </div>

        {/* ডান পাশ */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1"
        >
          <h2 className="text-xl sm:text-2xl md:text-xl font-bold">
            কেন্দ্রীয় সংসদে
          </h2>
          <p className="mt-3 text-base sm:text-lg md:text-2xl  bg-gradient-to-r from-teal-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent font-bold leading-relaxed">
            বিজ্ঞান ও তথ্যপ্রযুক্তি বিষয়ক সম্পাদক পদপ্রার্থী
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] sm:text-xs font-black uppercase px-3 py-1 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black shadow-[0_0_10px_rgba(255,255,255,0.5)] ring-2 text-center ring-white/40">
              ব্যালট ০৮
            </span>
            <span className="inline-flex items-center rounded-full border font-bold border-sky-300/40 bg-sky-300/10 px-3 py-1 text-sm sm:text-base  text-sky-200">
              সার্বভৌম শিক্ষার্থী ঐক্য প্যানেল
            </span>
          </div>
        </motion.div>
      </div>

      {/* নিচের মাঝখানে আউটলাইন বোতাম */}
    <motion.div
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.15 }}
  className="mt-8 flex justify-center"
>
  <NavLink
    to="/about"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className="rounded-full border-4 border-emerald-500 bg-emerald-600/20 
               px-10 py-2 text-lg sm:text-xl font-bold text-emerald-300 
               hover:bg-emerald-600/30 hover:text-emerald-200 
               transition duration-300 ease-in-out 
               focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/70
               pointer-events-auto"
  >
    বিস্তারিত
  </NavLink>
</motion.div>

    </motion.div>
  );
}
