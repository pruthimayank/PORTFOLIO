"use client";

import { useRef, useState, MouseEvent } from "react";
import Link from "next/link";
import servicesData from "@/assets/json/services.json";
import * as FaIcons from "react-icons/fa";

export default function Work() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };
  const handleMouseLeave = () => setIsDown(false);
  const handleMouseUp = () => setIsDown(false);
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="px-6 md:px-10 -mt-5 select-none transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <div
        ref={scrollRef}
        className="overflow-x-hidden relative cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        <div className="flex animate-marquee space-x-4 select-none">
          {servicesData.concat(servicesData).map((item, i) => {
            const Icon = FaIcons[item.icon as keyof typeof FaIcons];
            return (
              <div
                key={i}
                className="flex-shrink-0 w-64 md:w-80 rounded-lg shadow-lg bg-black p-4 border border-gray-700 flex flex-col gap-3 select-none"
              >
                <div className="flex items-center gap-3">
                  <span className="text-md text-white">{Icon && <Icon />}</span>
                  <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                </div>
                <p className="text-gray-300 text-sm">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-center mt-5 pt-0">
        Live Projects →{" "}
        <Link href="/projects" className="text-white hover:underline">
          View
        </Link>
      </p>

      <style jsx>{`
        .animate-marquee {
          display: flex;
          animation: marquee 15s linear infinite;
          animation-play-state: running;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </section>
  );
}
