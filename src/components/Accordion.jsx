import { useState } from "react";

export default function AccordionBn() {
  const items = [
    {
      q: "আপনি কেন নিজেকে যোগ্য মনে করছেন ?",
      a: (
        <ul className="list-disc pl-5 space-y-1">
          আমি নিজেকে যোগ্য মনে করি কারণ :
          <li>
            পদার্থবিদ্যা বিভাগে পড়ার ফলে বিজ্ঞানের মৌলিক ধারণা ও বিশ্লেষণাত্মক
            দক্ষতায় আমার প্রস্তুতি গভীর। এখন পর্যন্ত আমার CGPA ৩.৫০+, যা ধারাবাহিক
            একাডেমিক পারফরম্যান্সের প্রমাণ।
          </li>
          <li>
            ২০২০ সাল থেকে শখের বশে প্রোগ্রামিং শুরু করে বর্তমানে আমি MERN স্ট্যাক ওয়েব
            ডেভেলপার (২+ বছর)। এই হাতে-কলম অভিজ্ঞতা ‘বিজ্ঞান ও তথ্যপ্রযুক্তি সম্পাদক’
            পদের কাজ—ডিপার্টমেন্টাল পোর্টাল, রেকর্ডেড ক্লাস প্ল্যাটফর্ম,
            ইভেন্ট/রিসোর্স ম্যানেজমেন্ট—বাস্তবায়নে সরাসরি কাজে লাগবে।
          </li>
          <li>
            নিয়মিত পরিশ্রম ও শৃঙ্খলার মাধ্যমে প্রোগ্রামিং ও পদার্থবিদ্যা—দুই ক্ষেত্রেই
            ধারাবাহিকভাবে ভালো করেছি। বিশ্ববিদ্যালয় জীবনে যে অভিজ্ঞতা ও দক্ষতা অর্জন
            করেছি, সেগুলো কাজে লাগিয়ে সবার জন্য ব্যবহারযোগ্য উদ্যোগ নিতে চাই।
          </li>
        </ul>
      ),
    },
    {
      q: "আপনি কিভাবে আপনার ইশতেহার বাস্তবায়িত করবেন ? যদি প্রশাসন আপনাকে বাজেট না দেয় ?",
      a: (
        <ul className="list-disc pl-5 space-y-1">
          <li>
            দেখুন আমি অন্যদের মতো আজগুবি ইশতেহার দেই নি। এমন কিছুই বলি নি যেটা আমাদের
            দ্বারা বাস্তবায়ন করা অসম্ভব ।
          </li>
          <li>
            আমি নির্বাচিত ছাত্রপ্রতিনিধি হলে আমি প্রশাসনের কাছে আপনাদের দাবী তুলে ধরব।
            প্রশাসন যদি সেগুলা না মানে তারপরেও আমি আমার ইশতেহার এর ৭০% নিজে বাস্তবায়িত
            করতে পারব। নিজে ওয়েব ডেভেলপার হওয়ায় আমি এবং বিশ্ববিদ্যালয়ের অন্যান্য দক্ষ
            শিক্ষার্থীদের নিয়ে Online Payment, University Website, Bus Tracking System,
            Recorded Class System ইত্যাদি বাস্তবায়িত করতে পারব ইন শা আল্লাহ ।
          </li>
          <li>
            আমি নিজেই উক্ত বিষয়ে দক্ষ হওয়ায় প্রশাসনের ফান্ডের অপেক্ষায় না থেকে সবাইকে
            নিয়ে কাজ করতে পারব ।
          </li>
          <li>
            এছাড়া অন্যান্য কোম্পানির সাথে কথা বলে স্পন্সরশিপ নিয়ে প্রতিকূলতায় ও
            শিক্ষার্থীদের জন্য কাজ করতে পারব ইন শা আল্লাহ
          </li>
        </ul>
      ),
    },
    {
      q: "আপনার পদে যেঁ বাকী ১০ জন প্রার্থী আছেন তাদের চেয়ে কেন আপনাকে ভোট দিব?",
      a: (
        <ul className="list-disc pl-5 space-y-1">
          <li>
            আমি পদার্থবিদ্যা বিভাগের শিক্ষার্থী এবং একজন অভিজ্ঞ Web Developer হওয়ায় বিজ্ঞান
            ও তথ্যপ্রযুক্তি পদের সাথে অনেক বেশি সামঞ্জস্যপূর্ণ এবং একই সাথে আমি একজন
            ডিবেটার ও "এক টাকায় শিক্ষার" গ্রাফিক্স টিম লিডার—যা আমার নেতৃত্ব দেওয়ার
            গুণাবলীর বহিপ্রকাশ।
          </li>
        </ul>
      ),
    },
  ];

  const [openIndex, setOpenIndex] = useState(0); // ডিফল্টে প্রথমটি ওপেন (চাইলে null করুন)
  const toggle = (i) => setOpenIndex((cur) => (cur === i ? null : i));

  return (
    <section className="bg-slate-950 mt-10">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Top horizontal divider */}
        <hr className="mb-6 h-px border-0 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

        <div className="rounded-2xl ring-1 ring-emerald-500/30 bg-slate-900/40 backdrop-blur p-2 sm:p-4">
          {items.map((it, i) => (
            <AccordionItem
              key={i}
              index={i}
              q={it.q}
              a={it.a}
              open={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AccordionItem({ q, a, index, open, onToggle }) {
  return (
    <div
      className={[
        "rounded-xl overflow-hidden mb-2 sm:mb-3 border border-transparent",
        open
          ? "bg-emerald-600/10 border-emerald-400/40"
          : "bg-white/5 hover:bg-white/10",
      ].join(" ")}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-4 text-left"
        aria-expanded={open}
        aria-controls={`acc-panel-${index}`}
      >
        <div className="flex items-center gap-3">
          <span className="grid place-items-center h-7 w-7 rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30 text-emerald-300 text-sm font-bold">
            {index + 1}
          </span>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold text-emerald-200">
            {q}
          </h3>
        </div>

        {/* chevron */}
        <span
          className={[
            "text-emerald-300/90 transition-transform duration-300",
            open ? "rotate-180" : "rotate-0",
          ].join(" ")}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      {/* Pure CSS height animation via grid-rows trick */}
      <div
        id={`acc-panel-${index}`}
        className={[
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        ].join(" ")}
      >
        <div className="overflow-hidden px-4 sm:px-5 pb-4 text-slate-100/90">
          <div className="pt-1 text-sm sm:text-base leading-relaxed">{a}</div>
        </div>
      </div>
    </div>
  );
}
