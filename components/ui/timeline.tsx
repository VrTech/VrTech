"use client";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
  from?: string;
  position?: string;
  location?: string;
  logo?: string;
}

export const Timeline = ({
  data,
  header,
}: {
  data: TimelineEntry[];
  header?: React.JSX.Element;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  // follow resizes and late-loading images, not just the first paint
  useEffect(() => {
    // the line lives inside the list (ref), so size it to the list, not the whole section with its header
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.getBoundingClientRect().height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0%", "end 60%"],
  });

  const [activeItems, setActiveItems] = useState<number[]>([]);
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  // a dot lights up once the beam has actually reached it (was index/count, which lagged)
  const beamRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  useMotionValueEvent(heightTransform, "change", (h) => {
    // the event fires before the DOM gets the new height, so use the value, not the beam's rect
    const tip = (beamRef.current?.parentElement?.getBoundingClientRect().top ?? 0) + h;
    const next = dotRefs.current.flatMap((d, i) => (d && d.getBoundingClientRect().top <= tip ? [i] : []));
    setActiveItems((prev) => (prev.length === next.length ? prev : next));
  });

  return (
    <div
      className="relative w-full bg-white dark:bg-transparent font-sans md:px-10 "
      ref={containerRef}
    >
      {header && header}
      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => {
          const isRange = item.title.split("-").length > 1;

          return (
            <div key={index} className="flex justify-start pt-10 md:gap-10">
              <div className="hidden sticky md:flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:min-w-[40%]">
                <div
                  ref={(el) => { dotRefs.current[index] = el; }}
                  className={`h-5 absolute left-6 md:left-6 w-5 rounded-full bg-white dark:bg-black flex items-center justify-center transition-colors duration-700 ${
                    activeItems.includes(index)
                      ? "dark:bg-blue-500 border-blue-500"
                      : "dark:bg-transparent border-neutral-300 dark:border-neutral-700"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full bg-neutral-200 dark:bg-neutral-200 border-neutral-300 border p-1`}
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="hidden md:block text-xl md:pl-20 md:text-4xl font-normal text-neutral-50 dark:text-neutral-50 ">
                    {isRange ? item.title.split("-")[1] : item.title}
                    {isRange && (
                      <p className="text-sm">
                        Since {item.title.split("-")[0]}
                      </p>
                    )}
                  </h3>
                </div>
              </div>

              <div className="relative px-0 md:pl-4 md:pr-4">
                <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-50">
                  {item.title}
                </h3>
                <div className="flex items-center justify-start  gap-2 mb-8">
                  {item.logo && (
                    <img
                      alt="logo"
                      src={item.logo}
                      className="rounded-md w-12 h-12"
                    />
                  )}
                  <div className="">
                    <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg  whitespace-prewrap font-bold font-sans text-xs">
                      {item.position}
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md  whitespace-prewrap font-sans">
                      {item.location}
                    </p>
                  </div>
                </div>
                {item.content}
              </div>
            </div>
          );
        })}
        <div
          style={{
            height: height + "px",
          }}
          className="hidden md:block absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[150%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            ref={beamRef}
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
