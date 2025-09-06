import Link from "next/link";

export default function Work() {
  const projects = [
    { src: "https://cdn.cosmos.so/64e9459d-51dc-408f-b9a7-36608b791823?format=jpeg", date: "Aug 10, 2025", title: "Building Modern Web Experiences" },
    { src: "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg", date: "Jul 22, 2025", title: "React & Next.js Tips" },
    { src: "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg", date: "Jun 15, 2025", title: "Tailwind CSS Tricks" },
    { src: "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg", date: "May 30, 2025", title: "Optimizing Web Performance" },
    { src: "https://cdn.cosmos.so/64e9459d-51dc-408f-b9a7-36608b791823?format=jpeg", date: "Apr 12, 2025", title: "Deploying Next.js Apps" },
    { src: "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg", date: "Mar 28, 2025", title: "Writing Clean JavaScript" },
  ];

  return (
    <section className="py-5 px-6 md:px-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
        <div className="text-center flex flex-col md:flex-row items-center md:items-end justify-between mb-2">
            <h1 className="text-white text-5xl md:text-6xl">
                WORK <br className="block md:hidden" /> <span className="text-gray-400 text-3xl md:text-4xl">I'm proud of</span>
            </h1>

            <button className="my-4 md:my-0 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
                <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                </span>
                Projects
            </button>
        </div>

        <div className="flex space-x-4 overflow-x-scroll overflow-y-hidden scrollbar-hide pt-2">
            {projects.map((item, i) => (
            <div
                key={i}
                className="text-white flex-shrink-0 w-64 md:w-80 h-64 rounded-lg shadow-lg"
            >
                <Link key={i} href='/projects'>
                    <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-2/3 object-cover rounded-t-lg grayscale-90 hover:grayscale-0 hover:scale-105 transform transition duration-300 cursor-pointer"
                    />
                </Link>
                <div className="py-1">
                    <h5 className="text-sm">{item.title}</h5>
                    <small className="text-gray-400 mt-1">{item.date}</small>
                </div>
            </div>
            ))}
        </div>

        <p className="text-center -mt-5 pt-0"> Live Projects → <Link href="/projects" className="text-white underline">View</Link></p>
    </section>
  );
}
