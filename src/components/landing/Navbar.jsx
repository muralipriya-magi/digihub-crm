"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Get Started", href: "#get-started" },
];

function LogoIcon() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC4899] via-[#C084FC] to-[#60A5FA] shadow-[0_8px_24px_rgba(192,132,252,0.28)]">
      <span className="text-lg font-black text-white">R</span>
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-10">
      <nav className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between rounded-[26px] border border-white/60 bg-white/72 px-4 shadow-[0_18px_50px_rgba(148,163,184,0.12)] backdrop-blur-2xl sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <LogoIcon />
          <div className="leading-tight">
            <span className="brand-gradient-text block text-[1.05rem] font-extrabold sm:text-xl">
              Ragathisri Digihub
            </span>
            <span className="hidden text-[11px] text-slate-500 sm:block">
              AI marketing workspace
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-slate-600 transition-colors hover:text-rose-500"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:bg-white/80"
          >
            Login
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-gradient-to-r from-[#EC4899] via-[#818CF8] to-[#60A5FA] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(236,72,153,0.26)] transition-all hover:-translate-y-0.5 hover:opacity-95"
          >
            Admin Login
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen((current) => !current)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/50 bg-white/80 lg:hidden"
        >
          {menuOpen ? <HiX size={22} className="text-rose-500" /> : <HiOutlineMenuAlt3 size={22} className="text-slate-700" />}
        </button>
      </nav>

      {menuOpen ? (
        <div className="mx-auto mt-3 max-w-[1240px] rounded-[24px] border border-white/60 bg-white/92 px-6 py-5 shadow-[0_18px_50px_rgba(148,163,184,0.12)] backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-2 py-3 text-[15px] font-medium text-slate-700 transition-colors hover:bg-rose-50 hover:text-rose-500"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-700"
            >
              Login
            </Link>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-gradient-to-r from-[#EC4899] via-[#818CF8] to-[#60A5FA] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Admin Login
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
