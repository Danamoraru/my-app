"use client";

import Link from "next/link";

const navigationLinks = [
  { href: "/", label: "Acasă" },
  { href: "/about", label: "Despre" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Coș" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/85 text-neutral-950 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="group flex w-fit items-center gap-3 text-xl font-bold tracking-tight text-neutral-950 transition hover:text-pink-600"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-neutral-950 text-sm text-white shadow-sm transition group-hover:bg-pink-600">
            BS
          </span>
          <span>Beauty Store</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 sm:gap-5">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-pink-50 hover:text-pink-700 sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
