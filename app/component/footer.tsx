"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full text-white px-10 md:px-20 py-20 border-t border-neutral-800">

      {/* Main Grid */}
      <div className="grid md:grid-cols-3 gap-16">

        {/* Column 1 – Brand */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-wider uppercase">
            Adhul c sanjay
          </h2>
          <p className="text-gray-400 max-w-sm">
            Frontend Developer crafting modern, responsive, 
            and high-performance web experiences.
          </p>
        </div>

        {/* Column 2 – Navigation */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold tracking-widest uppercase text-gray-300">
            Navigation
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <Link href="#about" className="hover:text-white transition">
              About
            </Link>
            <Link href="#projects" className="hover:text-white transition">
              Projects
            </Link>
            <Link href="#experience" className="hover:text-white transition">
              Experience
            </Link>
            <Link href="#contact" className="hover:text-white transition">
              Contact
            </Link>
          </div>
        </div>

        {/* Column 3 – Contact */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold tracking-widest uppercase text-gray-300">
            Contact
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <a
              href="mailto:yourmail@example.com"
              className="hover:text-white transition"
            >
              yourmail@example.com
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-white transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-20 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <p>Designed & Built with Next.js</p>
      </div>
    </footer>
  );
}