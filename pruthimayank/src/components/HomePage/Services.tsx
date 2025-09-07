"use client";

import { useRef, useState, MouseEvent, JSX } from "react";
import Link from "next/link";
import {
  FaCode,
  FaChartLine,
  FaPalette,
  FaCogs,
  FaServer, FaRocket,
  FaCheckCircle, FaBitcoin,
  FaLock, FaRobot,
  FaLaptopCode, FaShoppingCart,
} from "react-icons/fa";

type Service = {
  title: string;
  detail: string;
  icon: JSX.Element;
};

export default function Work() {
  const services: Service[] = [
    { title: "Web Development", detail: "Custom responsive websites/apps", icon: <FaCode /> },
    { title: "Dashboards", detail: "Admin panels, analytics, real-time data", icon: <FaChartLine /> },
    { title: "UI/UX Design", detail: "Interfaces, wireframes, prototyping", icon: <FaPalette /> },
    { title: "Tech Consulting", detail: "Architecture planning, stack selection", icon: <FaCogs /> },
    { title: "DevOps", detail: "CI/CD, cloud setup, performance tuning", icon: <FaServer /> },
    { title: "Software Testing & QA", detail: "Manual + automated testing, QA workflows", icon: <FaCheckCircle /> },
    { title: "Data Security", detail: "Secure coding, encryption, compliance checks", icon: <FaLock /> },
    { title: "Freelance Development", detail: "Flexible, short-term or on-demand support", icon: <FaLaptopCode /> },
    { title: "E-commerce Solutions", detail: "Online store, payment integration, product management", icon: <FaShoppingCart /> },
    { title: "AI & Automation", detail: "Machine learning, chatbots, workflow automation", icon: <FaRobot /> },
    { title: "Crypto & Blockchain", detail: "Smart contracts, DApps, wallets", icon: <FaBitcoin /> },
    { title: "Performance Optimization", detail: "Web/app tuning, SEO-friendly, scalable", icon: <FaRocket /> },
    { title: "E-commerce Solutions", detail: "Online stores, payment gateways, and product management", icon: <FaShoppingCart /> }
  ];

  // Refs & state for drag-to-scroll
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDown(false);
  const handleMouseUp = () => setIsDown(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="px-6 md:px-10 -mt-5 select-none transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <div
        ref={scrollRef}
        className="overflow-x-hidden relative cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        <div className="flex animate-marquee space-x-4 select-none">
          {services.concat(services).map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-64 md:w-80 rounded-lg shadow-lg bg-black p-4 border border-gray-700 flex flex-col gap-3 select-none"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg text-white">{item.icon}</span>
                <h3 className="text-white font-semibold text-lg">{item.title}</h3>
              </div>
              <p className="text-gray-300 text-sm">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center mt-5 pt-0">
        Live Projects → <Link href="/projects" className="text-white hover:underline"> View </Link>
      </p>

      <style jsx>{`
        .animate-marquee {
          display: flex;
          animation: marquee 10s linear infinite;
          animation-play-state: running;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </section>
  );
}
