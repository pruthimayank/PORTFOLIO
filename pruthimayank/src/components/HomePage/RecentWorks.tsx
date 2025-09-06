import Link from "next/link";

export default function RecentWorks() {
  const projects = [
    "https://cdn.cosmos.so/64e9459d-51dc-408f-b9a7-36608b791823?format=jpeg",
    "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg",
    "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg",
    "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg",
    "https://cdn.cosmos.so/64e9459d-51dc-408f-b9a7-36608b791823?format=jpeg",
    "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg",
  ];

  return (
    <section className="py-5 px-6 md:px-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <h2 className="text-white text-3xl md:text-4xl font-semibold mb-8 flex items-center justify-start gap-4">
        <span>Recent Works</span>
        <span className="mt-1 w-8 h-8 border-2 border-white rounded-full flex items-center justify-center cursor-default">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </h2>

      <div className="flex space-x-4 overflow-x-scroll scrollbar-hide py-2">
        {projects.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-64 md:w-80 h-48 md:h-64 rounded-lg shadow-lg hover:scale-105 transform transition duration-300"
          >
            <img
              src={src}
              alt={`Project ${i + 1}`}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        ))}
      </div>

      <br />
      <p className="text-center"> All Projects → <Link href="/projects" className="text-white underline">Explore</Link></p>
    </section>
  );
}
