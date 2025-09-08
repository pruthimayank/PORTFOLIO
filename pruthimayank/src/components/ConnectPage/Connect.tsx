"use client";

import Link from "next/link";
import { FaGoogle, FaEnvelope } from "react-icons/fa";

export default function Connect() {
  const myEmail = "pruthimayank2003@gmail.com";

  // Example: pre-filled Google Calendar link
  const googleCalendarLink =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=Let%27s+Cook+Up+Some+Code" +
    "&details=Pick+a+slot+you+like.+We+can+chat+about+projects,+coffee,+and+life." +
    `&add=${myEmail}` +
    "&location=Online";

  return (
    <section className="mt-5 px-6 md:px-12 py-8 bg-black text-white relative text-center transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
        <button className="mb-4 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
            <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
                <span className="w-2 h-2 bg-white rounded-full"></span>
            </span>
            Connect
        </button>
        <h1 className="text-white text-5xl md:text-6xl mb-5">
            Brainstorm
        </h1>
        <p className="text-gray-500 mb-8 text-3xl md:text-4xl mx-auto">
            Have a project in mind? <br />
            Let’s bring it to life, together. <br />
        </p>
        <p className="text-gray-500 mb-2 mx-auto">
            Reach Out & Pretend It’s Urgent
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Google Calendar Button */}
            <Link
                href={googleCalendarLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-black border border-gray-700"
            >
                <span className="text-xl"><FaGoogle /></span>
                <span className="font-semibold">Lock In a Google Time</span>
            </Link>

            {/* Direct Mail Button */}
            <a
                href={`mailto:${myEmail}`}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-black border border-gray-700"
            >
                <span className="text-xl"><FaEnvelope /></span>
                <span className="font-semibold">Send Some Ideas</span>
            </a>
        </div>
    </section>
  );
}
