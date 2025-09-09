"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import servicesData from "@/assets/json/services.json";
import expertiseImages from "@/assets/json/expertise.json";
import * as FaIcons from "react-icons/fa";

type Service = {
  title: string;
  detail: string;
  icon: keyof typeof FaIcons;
};

type CombinedItem =
  | { type: "image"; src: string }
  | { type: "service"; service: Service };

export default function Expertise() {
  const [combinedItems, setCombinedItems] = useState<CombinedItem[]>([]);

  useEffect(() => {
    const items: CombinedItem[] = [
      ...expertiseImages.map(
        (src: string): CombinedItem => ({ type: "image", src })
      ),
      ...(servicesData as Service[]).map(
        (service): CombinedItem => ({ type: "service", service })
      ),
    ];

    // Shuffle on client
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setCombinedItems(shuffled);
  }, []);

  const heights = [180, 220, 260];

  return (
    <section className="px-6 md:px-10 py-16 bg-black text-white transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      {/* Header */}
      <div className="text-center flex flex-col-reverse md:flex-row items-center md:items-end justify-between mb-4 border-b border-gray-700 pb-2">
        <h1 className="text-white text-5xl md:text-6xl">
          EXPERTISE <br className="block md:hidden" />{" "}
          <span className="text-gray-400 text-3xl md:text-4xl">
            Core Competencies
          </span>
        </h1>

        <button className="my-4 md:my-0 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
          <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
            <span className="w-2 h-2 bg-white rounded-full"></span>
          </span>
          Services
        </button>
      </div>

      {/* Grid */}
      {combinedItems.length === 0 ? (
        <p className="text-center text-gray-500">Coding...</p>
      ) : (
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
          {combinedItems.map((item, i) => {
            if (item.type === "image") {
              const height = heights[i % heights.length];
              return (
                <div
                  key={`img-${i}`}
                  className="mb-4 relative rounded-lg overflow-hidden shadow-lg cursor-default grayscale hover:grayscale-0 transform transition-all duration-300 hover:scale-105"
                  style={{ breakInside: "avoid", height }}
                >
                  <Image
                    src={item.src}
                    alt={`Expertise ${i}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              );
            } else {
              const IconComponent = FaIcons[item.service.icon];
              return (
                <div
                  key={`service-${i}`}
                  className="mb-4 rounded-lg shadow-lg p-4 cursor-default transform transition-all duration-300 hover:scale-105 border border-gray-700"
                  style={{ breakInside: "avoid" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    {IconComponent && <IconComponent className="text-xl" />}
                    <h3 className="text-white font-semibold">
                      {item.service.title}
                    </h3>
                  </div>
                  <p className="text-gray-300 text-sm">{item.service.detail}</p>
                </div>
              );
            }
          })}
        </div>
      )}
    </section>
  );
}
