import Link from "next/link";
import { FaLinkedin, FaGithub, FaMedium, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const linkedinURL = "https://www.linkedin.com/in/pruthimayank/";
  const githubURL = "https://github.com/pruthimayank";
  const mediumURL = "https://medium.com/@pruthimayank";
  const instagramURL = "https://www.instagram.com/pruthimayank";

  return (
    <footer className="bg-black pt-8 pb-20 border-t border-gray-800">
      {/* Handle */}
      <div className="text-center text-white text-2xl font-semibold">
        @pruthimayank
      </div>
      <div className="text-center text-white mt-2 mb-10">
        <Link href="mailto:pruthimayank2003@gmail.com">
          pruthimayank2003@gmail.com
        </Link>
      </div>

      {/* Social Icons Row */}
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-16 mb-10">
        <Link
          href={linkedinURL}
          target="_blank"
          className="flex flex-col items-center gap-2 text-gray-400 hover:text-white text-sm md:text-xl"
        >
          <FaLinkedin className="text-2xl" />
          LINKEDIN
        </Link>

        <Link
          href={githubURL}
          target="_blank"
          className="flex flex-col items-center gap-2 text-gray-400 hover:text-white text-sm md:text-xl"
        >
          <FaGithub className="text-2xl" />
          GITHUB
        </Link>

        <Link
          href={mediumURL}
          target="_blank"
          className="flex flex-col items-center gap-2 text-gray-400 hover:text-white text-sm md:text-xl"
        >
          <FaMedium className="text-2xl" />
          MEDIUM
        </Link>

        <Link
          href={instagramURL}
          target="_blank"
          className="flex flex-col items-center gap-2 text-gray-400 hover:text-white text-sm md:text-xl"
        >
          <FaInstagram className="text-2xl" />
          INSTAGRAM
        </Link>
      </div>

      {/* Footer Note */}
      <div className="text-center text-sm text-gray-500 pt-6">
        © {new Date().getFullYear()} Mayank Pruthi. All rights reserved.
      </div>
    </footer>
  );
}
