"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/interactive-lab", label: "Interactive Lab" },
  { href: "/expert-perspectives", label: "Expert Perspectives" },
  { href: "/research-insights", label: "Research Insights" },
  { href: "/filmmakers-toolkit", label: "Filmmakers Toolkit" },
  { href: "/about", label: "About" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-obsidian/45 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="font-display text-lg font-semibold tracking-wide text-fog">
          Frame<span className="text-gold">Stalk</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition hover:text-gold ${pathname === link.href ? "text-gold" : "text-white/72"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center border border-white/10 bg-white/5 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-obsidian/95 px-5 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2 text-sm ${pathname === link.href ? "text-gold" : "text-white/75"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
