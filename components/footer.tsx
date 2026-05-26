"use client";

import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Acasă" },
  { href: "/about", label: "Despre" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Coș" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-neutral-950 py-8 pt-14 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-pink-500 text-sm font-bold text-white">
                BS
              </span>
              <h3 className="font-bold">Beauty Store</h3>
            </div>

            <p className="max-w-sm leading-7 text-neutral-300">
              Magazin online de produse premium pentru îngrijire și frumusețe.
            </p>

            <p className="mt-4 text-sm font-semibold text-pink-200">
              Skincare, makeup și ritualuri de zi cu zi.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-bold">Navigare</h3>

            <div className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-neutral-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-bold">Contact</h3>

            <p className="mb-2.5 text-neutral-300">
              Email: contact@beautystore.com
            </p>

            <p className="mb-2.5 text-neutral-300">
              Telefon: +373 600 00000
            </p>

            <p className="text-neutral-300">Chișinău, Moldova</p>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-5 text-center">
          <p className="text-sm text-neutral-400">
            © {new Date().getFullYear()} Beauty Store. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
