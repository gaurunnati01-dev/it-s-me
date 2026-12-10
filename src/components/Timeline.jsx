"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full c-space section-spacing" ref={containerRef} id="experience" style={{ scrollMarginTop: "60px" }}>
      {/* Section header */}
      <div className="mb-6 md:mb-10">
        <h2 className="text-heading">My Journey & Experience</h2>
        <p className="mt-1.5 text-base sm:text-lg leading-relaxed text-neutral-300 max-w-2xl">
          From self-learning foundations to building production-grade full-stack applications — a timeline of growth and milestones.
        </p>
      </div>

      <div ref={ref} className="relative pb-16 sm:pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-[290px_1fr] lg:grid-cols-[340px_1fr] md:gap-12 pt-10 md:pt-28 items-start"
          >
            {/* Left column – date & title (desktop only) */}
            <div className="sticky z-40 self-start top-32 hidden md:flex flex-col items-start w-full pl-8">
              {/* Timeline dot — original style */}
              <div className="absolute -left-[15px] flex items-center justify-center w-10 h-10 rounded-full bg-midnight">
                <div className="w-4 h-4 p-2 border rounded-full bg-neutral-800 border-neutral-700" />
              </div>

              {/* Date badge */}
              <span className="mb-2 inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-gradient-to-r from-white/10 to-white/5 text-neutral-200 border border-white/20 shadow-sm">
                {item.date}
              </span>

              {/* Title */}
              <h3 className="text-lg font-bold leading-snug text-neutral-100 lg:text-xl">
                {item.title}
              </h3>

              {/* Company / role badge for internship */}
              {item.company && (
                <span className="mt-1 text-sm font-medium text-sand">
                  @ {item.company}
                </span>
              )}
            </div>

            {/* Right column – content */}
            <div className="relative w-full pl-12 pr-3 sm:pl-14 md:pl-0">
              {/* Mobile header (shown on phones/tablets) */}
              <div className="flex flex-col mb-5 md:hidden">
                {/* Timeline dot for mobile — original style */}
                <div className="absolute -left-[11px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-midnight">
                  <div className="w-3 h-3 p-1.5 border rounded-full bg-neutral-800 border-neutral-700" />
                </div>

                <span className="mb-1.5 inline-block self-start px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-gradient-to-r from-white/10 to-white/5 text-neutral-200 border border-white/20 shadow-sm">
                  {item.date}
                </span>
                <h3 className="text-base font-bold text-neutral-100 sm:text-lg leading-snug">
                  {item.title}
                </h3>
                {item.company && (
                  <span className="mt-0.5 text-sm font-medium text-sand">@ {item.company}</span>
                )}
              </div>

              {/* Content bullets */}
              <div className="space-y-2.5 sm:space-y-3">
                {item.contents.map((content, cIdx) => (
                  <div key={cIdx} className="flex items-start gap-2.5 group">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0 group-hover:bg-white transition-colors" />
                    <p className="text-sm leading-relaxed sm:text-base text-neutral-300 group-hover:text-white transition-colors">
                      {content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              {index < data.length - 1 && (
                <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-neutral-700/50 to-transparent md:hidden" />
              )}
            </div>
          </div>
        ))}

        {/* Animated scroll line */}
        <div
          style={{ height: height + "px" }}
          className="absolute left-1 md:left-1 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-lavender/50 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
