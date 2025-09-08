"use client";

import { useEffect, useState } from "react";
import thoughts from "@/assets/json/thoughts.json";
import Link from "next/link";

export default function Thoughts() {
  const [featuredThought, setFeaturedThought] = useState<typeof thoughts[0] | null>(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * thoughts.length);
    setFeaturedThought(thoughts[randomIndex]);
  }, []);

  if (!featuredThought) {
    return <div className="text-center text-gray-500 py-20">Loading Thought of the Day...</div>;
  }

  const restThoughts = thoughts.filter((t) => t !== featuredThought);

  const gridCols = 3;
  // Fill empty cards to maintain layout
  const emptyCardsCount = gridCols - (restThoughts.length % gridCols);
  const emptyCards = Array.from({ length: emptyCardsCount === gridCols ? 0 : emptyCardsCount });

  return (
    <section className="mt-12 px-6 md:px-10 bg-black text-gray-200 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      {/* Newspaper Header */}
      <p className="text-center text-sm text-gray-500 mb-2 uppercase tracking-widest">
        Tech • Code • Insights
      </p>
      <h1 className="text-center text-5xl md:text-6xl font-extrabold mb-4 text-white">
        The Dev Times
      </h1>

      {/* Thought of the Day */}
      <p className="mt-6 mb-4 text-center md:text-left">
        <button className="inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
          <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
            <span className="w-2 h-2 bg-white rounded-full"></span>
          </span>
          Thought of the day
        </button>
      </p>

      <div className="mx-auto p-6 rounded-lg border border-gray-700 shadow-md">
        <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">
          {featuredThought.title}
        </h3>
        <div className="flex justify-between border-b border-gray-700 pb-1">
          <small className="text-gray-400">{featuredThought.category}</small>
          <small className="text-gray-400">{featuredThought.date}</small>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mt-1 mb-6">{featuredThought.content}</p>
        <p className="text-end">
          <Link
            href={featuredThought.link}
            target="_blank"
            className="inline-block border border-gray-600 text-gray-300 text-sm px-5 py-2 rounded-full hover:bg-white hover:text-black transition"
          >
            Read →
          </Link>
        </p>
      </div>

      <hr className="my-4 text-gray-600" />

      {/* Dynamic Newspaper Grid */}
      <p className="mt-6 mb-4 text-center md:text-left">
        <button className="inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
          <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
            <span className="w-2 h-2 bg-white rounded-full"></span>
          </span>
          Thoughts
        </button>
      </p>

      <div className="mx-auto block md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-auto gap-1 grid-flow-dense">
        {restThoughts.map((thought, i) => {
          const size = i % 3 === 0 ? "col-span-2 row-span-2" : "col-span-1";
          return (
            <article
              key={i}
              className={`my-2 md:my-0 bg-black/40 border border-gray-800 shadow-sm p-6 rounded-lg flex flex-col justify-between hover:scale-[1.01] transition ${size}`}
            >
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">
                  {thought.title}
                </h3>
                <div className="flex justify-between border-b border-gray-700 pb-1">
                  <small className="text-gray-400">{thought.category}</small>
                  <small className="text-gray-400">{thought.date}</small>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mt-1 mb-6">
                  {thought.content}
                </p>
              </div>
              <p className="text-end">
                <Link
                  href={thought.link}
                  target="_blank"
                  className="inline-block border border-gray-600 text-gray-300 text-sm px-4 py-2 rounded-full hover:bg-white hover:text-black transition self-start"
                >
                  Read →
                </Link>
              </p>
            </article>
          );
        })}

        {/* Empty placeholders to maintain grid layout */}
        {emptyCards.map((_, i) => (
          <article
            key={i}
            className={`my-2 md:my-0 bg-black/40 border border-gray-800 shadow-sm p-6 rounded-lg flex flex-col justify-between hover:scale-[1.01] transition col-span-1`}
          >
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">
                Stay Tuned
              </h3>
              <div className="flex justify-between border-b border-gray-700 pb-1">
                <small className="text-gray-400">Probably Tech</small>
                <small className="text-gray-400">Check Back Soon</small>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mt-1 mb-6">
                Working on it
              </p>
            </div>
            <p className="text-end">
              <Link
                href="/thoughts"
                target="_blank"
                className="inline-block border border-gray-600 text-gray-300 text-sm px-4 py-2 rounded-full hover:bg-white hover:text-black transition self-start"
              >
                Read →
              </Link>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
