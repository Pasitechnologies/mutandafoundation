"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-12 items-center"
          aria-label="Mutanda Foundation home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/brand/mutanda-foundation-logo.jpg"
            alt="Mutanda Foundation"
            width={220}
            height={72}
            priority
            className="h-14 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          className="min-h-11 min-w-11 rounded-md border border-slate-300 px-3 text-sm font-bold text-slate-900 md:hidden"
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${open ? "flex" : "hidden"} absolute left-0 top-20 z-40 w-full flex-col border-b border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:p-0 md:shadow-none`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-100 hover:text-slate-950"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--navy-950)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-lg font-bold">Mutanda Foundation</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-200">
              Empowered Youth, Prosperous Communities, A Greater Uganda.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-100 underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-8 border-t border-white/20 pt-5 text-sm text-slate-300">
          © {new Date().getFullYear()} Mutanda Foundation
        </p>
      </div>
    </footer>
  );
}
