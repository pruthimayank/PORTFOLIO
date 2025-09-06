import Link from "next/link";

export default function About() {
  const skills = ["Next.js", "React.js", "Tailwind CSS", "JavaScript", "TypeScript", "Node.js", "AWS", "Django", "Python", "REST APIs", "DBMS"];

  return (
    <section className="pt-20 pb-5 px-6 md:px-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">

            {/* Image */}
            <div className="flex justify-center lg:justify-start">
                <img
                    src="https://cdn.cosmos.so/1bd6742e-a4d5-4478-8ca9-d3971304dd1e?format=jpeg"
                    // src="https://cdn.cosmos.so/824b72d2-592b-4582-a481-b2c3541cdfde?format=jpeg"
                    alt="About me"
                    className="w-full max-w-lg lg:max-w-xl rounded-lg shadow-lg grayscale-50 hover:grayscale-0 transition duration-200"
                />
            </div>

            {/* Text */}
            <div className="text-center lg:text-left space-y-4">
                <h1 className="text-gray-400 text-4xl md:text-5xl font-semibold">
                    MEET
                </h1>
                <h1 className="text-white text-6xl md:text-7xl font-semibold">
                    MAYANK PRUTHI
                </h1>
                <p className="text-gray-300 text-lg md:text-xl">
                    Turning coffee and code into seamless solutions. <br className="hidden md:block" />
                    Where ideas come alive on the web with clean, scalable, and modern code. <br className="hidden md:block" />
                    From concept to deployment, here transforming wireframes into polished web products.
                </p>
                <Link
                    href="/connect"
                    className="inline-flex items-center gap-2 border border-white text-white text-sm px-6 py-2 rounded-full hover:bg-white hover:text-black transition"
                >
                    Let’s Brew Something
                </Link>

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
