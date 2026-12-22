"use client";

import Link from "next/link";
import Image from "next/image";
import projectsData from "@/assets/json/projects.json";

type Project = {
  src: string;
  title: string;
  description: string;
  languages?: string[];
  live?: string;
  featured?: boolean;
};

const projects: Project[] = projectsData;

export default function Projects() {
  return (
    <section className="text-center text-white py-10 md:px-2 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <div className="text-center flex flex-col-reverse md:flex-row items-center md:items-end justify-between mb-4">
        <h1 className="text-white text-5xl md:text-6xl">
            WORK <br className="block md:hidden" /> <span className="text-gray-400 text-3xl md:text-4xl">I&apos;m proud of</span>
        </h1>

        <button className="my-4 md:my-0 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
            <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
                <span className="w-2 h-2 bg-white rounded-full"></span>
            </span>
            Projects
        </button>
      </div>

      {/* Pinterest-style Masonry */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`break-inside-avoid bg-black/40 border rounded-xl overflow-hidden mb-6 ${
              project.featured
                ? "border-white/70 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                : "border-gray-700"
            }`}
          >
            {/* Image */}
            <div className="relative">
              {project.featured && (
                <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 bg-white text-black text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                  ★ Featured
                </span>
              )}
              <Image
                src={project.src}
                alt={project.title}
                priority
                width={200}
                height={200}
                className={`w-full object-cover hover:grayscale-0 hover:scale-110 transform transition-all duration-300 rounded-xl ${
                  project.featured ? "" : "grayscale"
                }`}
              />
            </div>

            {/* Content */}
            <div className="p-6 text-left flex flex-col justify-between h-full">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-300 text-sm mb-4">{project.description}</p>
              {project.languages && project.languages.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.languages.map((lang, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs border border-gray-600 rounded-full text-gray-300 bg-gray-800/40"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {project.live && (
              <p className="text-end">
                <Link
                  href={project.live}
                  target="_blank"
                  className="inline-flex items-center gap-1 bg-white text-black hover:bg-gray-200 transition py-1 px-4 border border-white rounded-tl-lg"
                >
                  Live Site
                </Link>
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
