import { useEffect, useRef, useState } from "react";
import LiquidEther from "./LiquidEther";
import { ManifestoCarousel } from "./ManifestoCarousel";
import ImageCarousel from "./ImageCarousel"; // ✅ টাইপো ঠিক: ImageCarosel → ImageCarousel
import ProfileBox from "./ProfileBox";
import { DEFAULT_MANIFESTO } from "./../../../public/data/Manifesto"; // ✅ ডিফল্ট ডেটা ইমপোর্ট
import { NavLink } from "react-router-dom";

export default function HeroSection({
  images = ["/images/Poster11.jpg", "/images/science.jpeg", "/images/ami.jpg"],
  manifesto = DEFAULT_MANIFESTO, // ✅ ডিফল্ট ডেটা ব্যবহার
  imgIntervalMs = 3500,
  manifestoIntervalMs = 4000,
}) {
  return (
    <section className="bg-slate-950">
      <div style={{ width: "100%", height: 500, position: "relative" }}>
        <LiquidEther
          colors={["#5bd5eb", "#8bf0df", "#00b894"]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />

        {/* ✅ ProfileBox কেন্দ্রস্থ; pointer-events-none রেখে লিকুইডে মাউস যাবে */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <ProfileBox />
          {/* নোট: ProfileBox-এর ভিতরের ক্লিকেবল ইলিমেন্টে চাইলে `pointer-events-auto` দাও */}
        </div>
      </div>

      <hr className="mx-8 border-t border-emerald-400/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-2 gap-8 items-stretch justify-items-center">
          {/* LEFT: Manifesto — same frame & height */}
         <div className="w-full max-w-xl">
  <div className="relative w-full overflow-hidden rounded-xl ring-1 ring-slate-700 bg-slate-900/20 h-[520px] sm:h-[560px] md:h-[620px]">
    {/* flex-col so carousel uses space and button sits at bottom */}
    <div className="h-full p-4 flex flex-col">
      {/* Carousel grows to fill */}
      <div className="flex-1 min-h-0">
        <ManifestoCarousel
          items={manifesto}
          intervalMs={manifestoIntervalMs}
        />
      </div>

      {/* Details button */}
      <div className="mt-4 flex justify-center">
        <NavLink to="/manifest"
          type="button"
          className="rounded-full border-4 border-emerald-500 bg-emerald-600/20
                     px-8 py-3 text-base sm:text-lg font-bold text-emerald-200
                     hover:bg-emerald-600/30 hover:text-emerald-100
                     transition duration-300 ease-in-out
                     focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/70"
        >
          বিস্তারিত
        </NavLink>
      </div>
    </div>
  </div>
</div>


          {/* RIGHT: ImageCarousel — pass the SAME height */}
          <ImageCarousel
            images={images}
            intervalMs={imgIntervalMs}
            heightClass="h-[520px] sm:h-[560px] md:h-[620px]"
            wrapperClass="w-full max-w-xl mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
