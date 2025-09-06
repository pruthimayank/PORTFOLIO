import Link from "next/link";

export default function RecentThoughts() {
  const thoughts = [
    {
      date: "Aug 10, 2025",
      title: "Building Modern Web Experiences",
      content: "Exploring the latest trends in web development, from interactive UIs to performance optimizations."
    },
    {
      date: "Jul 22, 2025",
      title: "React & Next.js Tips",
      content: "Tips and tricks for building scalable and maintainable React & Next.js applications."
    },
    {
      date: "Jun 15, 2025",
      title: "Tailwind CSS Tricks",
      content: "Learn how to style efficiently using Tailwind CSS with practical examples."
    },
    {
      date: "May 30, 2025",
      title: "Optimizing Web Performance",
      content: "Best practices to make your web applications faster and more responsive."
    },
    {
      date: "Apr 12, 2025",
      title: "Deploying Next.js Apps",
      content: "Step-by-step guide to deploying Next.js applications smoothly to production."
    },
    {
      date: "Mar 28, 2025",
      title: "Writing Clean JavaScript",
      content: "Tips for writing readable, maintainable, and bug-free JavaScript code."
    },
  ];

  return (
    <section className="py-5 px-6 md:px-10 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      <h2 className="text-white text-3xl md:text-4xl font-semibold mb-4 flex items-center justify-start gap-4">
        <span>Recent Thoughts</span>
        <span className="mt-1 w-8 h-8 border-2 border-white rounded-full flex items-center justify-center cursor-default">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </h2>

      <div className="flex space-x-4 overflow-x-scroll overflow-y-hidden scrollbar-hide pt-2">
        {thoughts.map((item, i) => (
          <div
            key={i}
            className="relative text-white flex-shrink-0 w-64 md:w-80 rounded-lg shadow-lg bg-transparent border border-gray-700 p-4"
          >
            <h3 className="text-lg font-semibold cursor-pointer">{item.title}</h3>
            <small className="text-gray-400">{item.date}</small>
            <hr className="border-gray-700 my-2" />
            <p className="text-sm text-gray-200">{item.content}</p>

            <br />
            
            <Link href="/thoughts">
              <span className="absolute bottom-3 right-3 transform -rotate-45 text-2xl inline-block text-white cursor-pointer hover:text-gray-400">
                →
              </span>
            </Link>
          </div>
        ))}
      </div>

      <br /> <br />
      <p className="text-center -mt-5 pt-0">
        Dev Diary → <Link href="/thoughts" className="text-white hover:underline">Read</Link>
      </p>
    </section>
  );
}
