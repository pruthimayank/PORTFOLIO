import Link from "next/link";
export default function ExpertiseGrid() {
  const images = [
      "https://cdn.cosmos.so/824b72d2-592b-4582-a481-b2c3541cdfde?format=jpeg", // elements
      "https://cdn.cosmos.so/b97fc732-ff25-451f-b2ac-9d183f406854?format=jpeg", // noemi
      "https://cdn.cosmos.so/817bfdf3-ed21-4553-9fac-3564557052aa?format=jpeg", // stats
      "https://cdn.cosmos.so/1c1fc93f-e7c7-468b-a8d2-3c80ea16a4e0?format=jpeg", // lost
      "https://cdn.cosmos.so/c1ff4b85-7941-491c-bb40-3c4914205c21?format=jpeg", // activity
      "https://cdn.cosmos.so/563c1813-4f45-42ad-810a-fdfb4a9dd918?format=jpeg", // map
      "https://cdn.cosmos.so/5a662939-bf92-43b2-8a41-49aac2247222?format=jpeg", // aria phone
      "https://cdn.cosmos.so/2a504640-36cc-4b44-bbe5-25f20aac30be?format=jpeg", // webpage
  ];

  // Utility to split into N columns
  const splitIntoColumns = (arr: string[], cols: number) =>
    Array.from({ length: cols }, (_, colIndex) =>
        arr.filter((_, i) => i % cols === colIndex)
    );

  return (
    <section className="text-center mt-0 md:-mt-10 lg:-mt-25 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
        <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {splitIntoColumns(images, 4).map((col, colIndex) => (
                <div
                  key={colIndex}
                  className="flex flex-col justify-end gap-4"
                >
                {col.map((src, i) => (
                    <Link key={i} href="/expertise">
                      <img
                        key={i}
                        src={src}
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

