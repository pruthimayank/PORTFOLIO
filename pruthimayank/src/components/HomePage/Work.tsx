import Image from "next/image";
import Link from "next/link";
import projects from "@/assets/json/projects.json";

export default function Work() {
  return (
    <section className="pt-10 pb-3 px-6 md:px-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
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

        <div className="flex space-x-4 overflow-x-scroll overflow-y-hidden scrollbar-hide pt-2">
            {projects.map((item, i) => (
            <div
                key={i}
                className="text-white flex-shrink-0 w-64 md:w-80 h-64 rounded-lg shadow-lg"
            >
                <Link key={i} href='/projects'>
                    <Image
                        src={item.src}
                        alt={item.title}
                        width={200}
                        height={200}
                        className="w-full h-2/3 object-cover rounded-t-lg grayscale-90 hover:grayscale-0 hover:scale-105 transform transition duration-300 cursor-pointer"
                    />
                </Link>
                <div className="py-1">
                    <h5 className="text-sm">{item.title}</h5>
                </div>
            </div>
            ))}
        </div>
    </section>
  );
}
