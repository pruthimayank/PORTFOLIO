"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaGoogle, FaEnvelope, FaGithub, FaMedium } from "react-icons/fa";

export default function Connect() {
  const myEmail = "pruthimayank2003@gmail.com";
  const username = "pruthimayank";
  const githubProfile = `https://github.com/${username}`;
  const mediumProfile = `https://medium.com/@${username}`;

  const googleCalendarLink =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=Let%27s+Cook+Up+Some+Code" +
    "&details=Pick+a+slot+you+like.+We+can+chat+about+projects,+coffee,+and+life." +
    `&add=${myEmail}` +
    "&location=Online";

  const [stats, setStats] = useState<{
    public_repos?: number;
    followers?: number;
    following?: number;
  }>({});

  const [userInfo, setUserInfo] = useState<{
    name?: string;
    bio?: string;
  }>({});

  useEffect(() => {
    const cacheKey = `githubData_${username}`;
    const cached = localStorage.getItem(cacheKey);

    if (cached) {
      const parsed = JSON.parse(cached);
      const now = new Date().getTime();

      // If cached data is less than 1 hour old, use it
      if (now - parsed.timestamp < 60 * 60 * 1000) {
        setStats(parsed.stats);
        setUserInfo(parsed.userInfo);
        return;
      }
    }

    // Fetch fresh GitHub data
    fetch(`https://api.github.com/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        const newStats = {
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
        };
        const newUserInfo = {
          name: data.name,
          bio: data.bio,
        };

        setStats(newStats);
        setUserInfo(newUserInfo);

        // Cache it with timestamp
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            stats: newStats,
            userInfo: newUserInfo,
            timestamp: new Date().getTime(),
          })
        );
      })
      .catch(console.error);
  }, [username]);

  return (
    <section className="mt-5 md:px-10 pt-12 bg-black text-white relative text-center transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
      {/* Section Tag */}
      <button className="mb-4 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full border border-gray-700">
        <span className="w-4 h-4 border-2 border-white rounded-full flex-shrink-0 flex items-center justify-center">
          <span className="w-2 h-2 bg-white rounded-full"></span>
        </span>
        Connect
      </button>

      {/* Heading */}
      <h1 className="text-white text-5xl md:text-6xl mb-5">Brainstorm</h1>

      {/* Subheading */}
      <p className="text-gray-500 mb-8 text-3xl md:text-4xl mx-auto">
        Have a project in mind? <br />
        Let&apos;s bring it to life, together. <br />
      </p>

      {/* Small Note */}
      <p className="text-gray-400 mb-8 mx-auto">
        Reach out anytime, I usually reply within a day.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
        {/* Google Calendar Button */}
        <Link
          href={googleCalendarLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-black border border-gray-700 hover:bg-gray-800 transition"
        >
          <span className="text-xl">
            <FaGoogle />
          </span>
          <span className="font-semibold">Lock In a Google Time</span>
        </Link>

        {/* Direct Mail Button */}
        <a
          href={`mailto:${myEmail}`}
          className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-black border border-gray-700 hover:bg-gray-800 transition"
        >
          <span className="text-xl">
            <FaEnvelope />
          </span>
          <span className="font-semibold">Send Some Ideas</span>
        </a>
      </div>

      {/* GitHub Profile + Stats */}
      <div className="my-8 cursor-default flex flex-col sm:flex-row items-center justify-center gap-5 transition-all duration-1000 opacity-100 scale-100 animate-zoom-in">
        <Link
          href={githubProfile}
          target="_blank"
          className="relative shrink-0 group"
          aria-label="GitHub profile"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://github.com/${username}.png?size=200`}
            alt={userInfo.name || username}
            width={96}
            height={96}
            className="w-24 h-24 rounded-full border-2 border-gray-700 object-cover grayscale group-hover:grayscale-0 group-hover:border-white transition duration-300"
          />
          <span className="absolute -bottom-1 -right-1 bg-black rounded-full p-1 border border-gray-700">
            <FaGithub className="text-lg" />
          </span>
        </Link>

        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <Link
            href={githubProfile}
            target="_blank"
            className="text-white hover:text-gray-400 transition"
          >
            <p className="font-semibold text-lg">{userInfo.name || `@${username}`}</p>
          </Link>
          {userInfo.bio && (
            <p className="text-gray-400 text-sm mb-2">{userInfo.bio}</p>
          )}
          {stats.public_repos !== undefined && (
            <p className="text-gray-400 text-sm">
              {stats.public_repos} repositories • {stats.followers} followers •{" "}
              {stats.following} following
            </p>
          )}
        </div>
      </div>

      {/* GitHub + Medium Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-8">
        {/* Follow on GitHub */}
        <div className="flex flex-col items-center">
          <p className="text-gray-400 mb-3">Want to see what I’m building?</p>
          <Link
            href={githubProfile}
            target="_blank"
            className="flex items-center gap-3 px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-800 transition"
          >
            <FaGithub className="text-2xl" />
            <span className="font-semibold">Follow me on GitHub</span>
          </Link>
        </div>

        {/* Medium Profile */}
        <div className="flex flex-col items-center">
          <p className="text-gray-400 mb-3">Curious about my writing?</p>
          <Link
            href={mediumProfile}
            target="_blank"
            className="flex items-center gap-3 px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-800 transition"
          >
            <FaMedium className="text-2xl" />
            <span className="font-semibold">Read me on Medium</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
