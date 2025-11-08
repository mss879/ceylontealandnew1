"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  useEffect(() => {
    if (!containerRef.current || !progressRef.current || height === 0) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 10%",
        end: "bottom 50%",
        scrub: true,
      },
    });

    tl.fromTo(
      progressRef.current,
      { height: 0, opacity: 0 },
      { height: height, opacity: 1, ease: "none" }
    );

    ScrollTrigger.refresh();

    return () => {
      tl.kill();
      tl.scrollTrigger?.kill();
    };
  }, [height]);

  return (
    <div
      className="w-full font-sans md:px-10"
      ref={containerRef}
      style={{ background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto pt-12 pb-4 px-4 md:px-8 lg:px-10 text-center">
        <h2 className="text-6xl md:text-7xl lg:text-8xl leading-tight tracking-tight font-light mb-2 text-black">
          Our Heritage Journey
        </h2>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-transparent flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-emerald-500 border border-emerald-400 p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-emerald-500">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-emerald-500">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-400 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <div
            ref={progressRef}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-emerald-500 via-green-500 to-transparent from-[0%] via-[10%] rounded-full"
            style={{ height: 0, opacity: 0 }}
          />
        </div>
      </div>
    </div>
  );
};
