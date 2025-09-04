export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-5xl font-bold text-blue-600 mb-4">
        Hi, I’m Mayank 👋
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl">
        I’m a web developer passionate about building modern, scalable, and
        user-friendly applications. Welcome to my portfolio!
      </p>
      <div className="mt-6 flex gap-4">
        <a
          href="/projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          View Projects
        </a>
        <a
          href="/contact"
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
