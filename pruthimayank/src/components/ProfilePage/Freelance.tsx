"use client";

import freelance from "../../assets/json/freelance.json";

type Freelance = {
  company: string;
  period: string;
  description: string;
  tech: string[];
  companyUrl?: string;
  logo?: string;
};

export default function FreelanceSection() {
  return (
    <section className="md:px-2 py-4 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">

      <div className="text-center md:text-left">
        <button className="my-4 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
          <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
            <span className="w-2 h-2 bg-white rounded-full"></span>
          </span>
          5 to 9 : Freelance
        </button>
      </div>

      <div className="relative ml-2 md:border-l-2 md:border-gray-700">
        {freelance.map((item: Freelance, index: number) => {
          const [companyName, location] = item.company.split(" : ");
          return (
          <div key={index} className="mb-10 ml-0 md:ml-6 relative">
            {/* Dot */}
            <div className="hidden md:block md:absolute md:w-4 md:h-4 md:border-2 md:border-white md:rounded-full md:-left-[32px] md:mt-7 md:bg-black"></div>

            {/* Full-Width Content */}
            <div className="bg-black/40 rounded-lg py-5 px-5 md:px-8 border border-gray-700 w-full relative">
              <h3 className="text-white font-semibold text-xl mb-2">{companyName}</h3>
              {location && <p className="text-gray-200 text-md">{location}</p>}
              <p className="text-gray-400 text-sm mb-2">{item.period}</p>
              <p className="text-gray-300 text-sm">{item.description}</p>

              <div className="flex flex-wrap gap-2 my-4">
                {item.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs border border-gray-600 rounded-full text-gray-300 bg-gray-800/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <br className="md:hidden" /><br className="md:hidden" />
              
              {item.logo && (
                <img
                  src={item.logo}
                  alt={item.company}
                  className="absolute bottom-8 right-3 w-auto h-10 object-cover"
                />
              )}
              {/* Company URL */}
              {item.companyUrl && (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 text-xs text-blue-400 hover:underline"
                >
                  {item.companyUrl}
                </a>
              )}
            </div>
          </div>
          );
        })}
      </div>
      
    </section>
  );
}
