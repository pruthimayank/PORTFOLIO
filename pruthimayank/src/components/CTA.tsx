import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div>
        <Link href="/" className="fixed bottom-10 right-6 flex flex-col items-end z-50">
            <Image src="/aboutImg/me.jpeg" alt="mayank" width={20} height={40} priority className="w-10 h-15 mb-2 rounded-t-lg shadow-md transition hover:scale-105"/>
        </Link>
        <Link href="/connect" className="fixed bottom-6 right-6 flex flex-col items-end z-50">
            <span className="bg-white text-black px-4 py-1 rounded-lg rounded-tr-none shadow-lg font-semibold hover:bg-black hover:text-white hover:border hover:border-white">
                Get in Touch
            </span>
        </Link>
    </div>
  );
}