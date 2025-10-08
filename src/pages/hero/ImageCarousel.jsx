// ImageCarousel.jsx
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function ImageCarousel({
  images = [],
  intervalMs = 3000,
  fadeMs = 800,
  heightClass = "h-[520px] sm:h-[560px] md:h-[620px]", // control from parent
  wrapperClass = "",                                    // optional extra classes
}) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!images.length) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      intervalMs
    );
    return () => clearInterval(timerRef.current);
  }, [images.length, intervalMs]);

  return (
    <motion.div
      className={`w-full max-w-xl mx-auto ${wrapperClass}`}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={[
          "relative w-full overflow-hidden rounded-xl ring-1",
          "ring-slate-700 bg-slate-900/20",
          heightClass, // same height as the manifesto box
        ].join(" ")}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`slide ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDuration: `${fadeMs}ms` }} // crossfade duration
            loading={i === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        ))}
      </div>

      <motion.div
        className="mt-3 flex justify-center gap-2"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-6 rounded-full ring-2 ring-emerald-500 transition-all ${
              i === index ? "bg-emerald-500" : "bg-transparent"
            }`}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
