import Link from "next/link";

export default function Footer() {
  return (
    <div>
        <Link href="/" className="fixed bottom-10 right-6 flex flex-col items-end z-50">
            <img src="https://cdn.cosmos.so/d981893e-3c59-454d-80c2-a6f8c371d854?format=jpeg" alt="mnk" className="w-10 h-15 mb-2 rounded-t-lg shadow-md hover:scale-110 transition duration-1000"/>
        </Link>
        <Link href="/connect" className="fixed bottom-6 right-6 flex flex-col items-end z-50">
            <span className="bg-white text-black px-4 py-1 rounded-lg rounded-tr-none shadow-lg font-semibold tracking-wide hover:shadow-xl transition hover:scale-110 duration-1000">
                Get in Touch
            </span>
        </Link>
    </div>
  );
}