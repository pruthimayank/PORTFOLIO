import Image from "next/image";
import Link from "next/link";
import skills from "@/assets/json/skills.json";
import projects from "@/assets/json/projects.json";
import experience from "@/assets/json/experience.json";
import freelance from "@/assets/json/freelance.json";

// First professional role (ASJ Commerce internship, Mar 2024).
const CAREER_START = new Date(2024, 2, 1);
const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;

// Rounded down to the nearest half year, e.g. 2.8 years -> "2.5+".
const yearsOfExperience =
  Math.floor(((Date.now() - CAREER_START.getTime()) / YEAR_MS) * 2) / 2;

const companyName = (company: string) => company.split(" : ")[0].trim();
const companiesAndClients = new Set(
  [...experience, ...freelance].map((item) => companyName(item.company))
).size;

const stats = [
  { value: `${yearsOfExperience}+`, label: "Years Experience" },
  { value: `${projects.length + freelance.length}+`, label: "Products Built" },
  { value: `${companiesAndClients}+`, label: "Companies & Clients" },
  { value: `${skills.length}+`, label: "Technologies" },
];

export default function About() {
  return (
    <section className="pt-20 pb-5 md:px-2 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <div className="flex flex-col lg:flex-row items-stretch gap-8">
        {/* Image */}
        <div className="flex-1 flex justify-center lg:justify-start">
          <Image
            src="/aboutImg/mayank.jpeg"
            alt="Mayank"
            width={400}
            height={500}
            priority
            className="w-full h-full object-cover max-h-[400px] lg:max-h-[500px] rounded-lg shadow-lg grayscale-50 hover:grayscale-0 transition duration-200"
          />
        </div>

        {/* Text */}
        <div className="flex-2 flex flex-col justify-center text-center lg:text-left space-y-4">
          <h1 className="text-gray-400 text-4xl md:text-5xl font-semibold">
            MEET
          </h1>
          <h1 className="text-white text-6xl md:text-7xl font-semibold">
            MAYANK PRUTHI
          </h1>
          {/* At a glance */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col rounded-md border border-gray-700 bg-black/40 px-3 py-1.5 min-w-[5.5rem]"
              >
                <span className="text-white text-base md:text-lg font-semibold leading-tight">{stat.value}</span>
                <span className="text-gray-400 text-[10px] uppercase tracking-wide leading-tight">{stat.label}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-300 text-lg md:text-xl">
            Turning coffee and code into seamless solutions. <br className="hidden lg:block" />
            Where ideas come alive on the web with clean, scalable, and modern code. <br className="hidden lg:block" />
            From concept to deployment,here transforming wireframes into polished web products.
          </p>
          <span>
            <Link
                href="/connect"
                className="inline-flex items-center gap-2 border border-white text-white text-sm px-6 py-2 rounded-full hover:bg-white hover:text-black transition"
            >
                Let’s Brew Something
            </Link>
          </span>
          <div className="flex flex-wrap gap-2 mt-4 justify-center lg:justify-start">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="text-xs md:text-sm bg-transparent text-white px-4 py-1 rounded-full border border-gray-700 hover:bg-gray-800 transition cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
