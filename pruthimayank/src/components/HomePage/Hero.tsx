import Link from "next/link";

export default function Hero(){
    return (
        <section className="text-center mt-20 py-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in h-100 space-y-4">
            <h1 className="text-white text-7xl md:text-8xl font-semibold">
                MAYANK PRUTHI
            </h1>
            <h1 className="font-semibold">
                Build modern web experiences with clean, scalable code. <br className="hidden md:block" />
                Transform ideas into seamless digital solutions.
            </h1>
            <h3 className="font-semibold">DUBAI <span className="text-white">🇦🇪</span> <span className="text-xl">|</span> DELHI <span className="text-white">🇮🇳</span></h3>
            <Link href="/connect" className="inline-flex items-center gap-2 border border-white text-white text-sm px-6 py-2 rounded-full">
                Collaborate Today
                <span className="transform -rotate-45 text-2xl inline-block">→</span>
            </Link>
        </section>
    )
}