"use client";

// import Image from "next/image";
import testimonials from "../../assets/json/testimonials.json";

type Testimonial = {
  name: string;
  role: string;
  message: string;
  photo?: string;
};

export default function TestimonialsSection() {
  return (
    <section className="px-4 md:px-10 py-4 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">

        <div className="text-center flex flex-col-reverse md:flex-row items-center md:items-end justify-between mb-4">
            <span className="text-gray-400 text-3xl md:text-4xl">Generously sprinkled praise</span>

            <button className="my-4 md:my-0 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
                <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                </span>
                Testimonials
            </button>
        </div>

        <div className="flex space-x-4 overflow-x-scroll overflow-y-hidden scrollbar-hide pt-2">
            {testimonials.map((item: Testimonial, index: number) => (
                <div key={index} className="relative text-white flex-shrink-0 w-64 md:w-80 rounded-lg bg-black/40 border border-gray-700 p-5 flex flex-col justify-between">
                    <div className="flex items-center gap-3 mt-auto">
                        {/* {item.photo && (
                            <Image
                              src={item.photo}
                              alt={item.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                        )} */}
                        <div>
                            <p className="text-white font-semibold text-sm">{item.name}</p>
                            <p className="text-gray-400 text-xs">
                                {item.role}
                            </p>
                        </div>
                    </div>
                    <p className="text-gray-300 text-sm my-4">&quot;{item.message}&quot;</p>
                </div>
            ))}
        </div>

    </section>
  );
}
