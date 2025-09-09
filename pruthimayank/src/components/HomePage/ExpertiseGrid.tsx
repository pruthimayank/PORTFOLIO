import Image from "next/image";
import Link from "next/link";
import expertise from "@/assets/json/expertise.json";

export default function ExpertiseGrid() {
  // Utility to split into N columns
  const splitIntoColumns = (arr: string[], cols: number) =>
    Array.from({ length: cols }, (_, colIndex) =>
        arr.filter((_, i) => i % cols === colIndex)
    );

  return (
    <section className="text-center mt-0 md:-mt-10 lg:-mt-25 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
        <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {splitIntoColumns(expertise, 4).map((col, colIndex) => (
                <div
                  key={colIndex}
                  className="flex flex-col justify-end gap-4"
                >
                {col.map((src, i) => (
                    <Link key={i} href="/expertise">
                      <Image
                        key={i}
                        src={src}
                        width={200}
                        height={400}
                        alt={`Expertise ${i + 1}`}
                        className="w-full rounded-lg shadow-md filter grayscale-90 hover:grayscale-0 hover:cursor-pointer transform hover:scale-105 transition duration-300 ease-in-out"
                      />
                    </Link>
                ))}
                </div>
            ))}
            </div>
        </div>

        <br />
        <span> Expertise → <Link href="/expertise" className="text-white hover:underline">Check Out</Link></span>
    </section>
  );
}

