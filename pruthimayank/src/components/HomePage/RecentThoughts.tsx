import Link from "next/link";

export default function RecentThoughts() {
  const thoughts = [
    { src: "https://cdn.cosmos.so/64e9459d-51dc-408f-b9a7-36608b791823?format=jpeg", date: "Aug 10, 2025", title: "Building Modern Web Experiences" },
    { src: "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg", date: "Jul 22, 2025", title: "React & Next.js Tips" },
    { src: "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg", date: "Jun 15, 2025", title: "Tailwind CSS Tricks" },
    { src: "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg", date: "May 30, 2025", title: "Optimizing Web Performance" },
    { src: "https://cdn.cosmos.so/64e9459d-51dc-408f-b9a7-36608b791823?format=jpeg", date: "Apr 12, 2025", title: "Deploying Next.js Apps" },
    { src: "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg", date: "Mar 28, 2025", title: "Writing Clean JavaScript" },
  ];

  return (
    <section className="py-5 px-6 md:px-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <h2 className="text-white text-3xl md:text-4xl font-semibold mb-8 flex items-center justify-start gap-4">
        <span>Recent Thoughts</span>
        <span className="mt-1 w-8 h-8 border-2 border-white rounded-full flex items-center justify-center cursor-default">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </h2>

      <div className="flex space-x-4 overflow-x-scroll scrollbar-hide pt-2">
        {thoughts.map((item, i) => (
          <div
            key={i}
            className="text-white flex-shrink-0 w-64 md:w-80 h-64 rounded-lg shadow-lg hover:scale-105 transform transition duration-300 cursor-pointer"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-2/3 object-cover rounded-t-lg"
            />
            <div className="py-1">
              <h5 className="text-sm">{item.title}</h5>
              <small className="text-gray-400 mt-1">{item.date}</small>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center -mt-5 pt-0"> Dev Diary → <Link href="/thoughts" className="text-white underline">Read</Link></p>
    </section>
  );
}
