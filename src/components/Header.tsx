import React from "react";
import Link from "next/link";

const LINKS = [
  { href: "/tanks", label: "Tank sizes" },
  { href: "/fish", label: "Fish guides" },
  { href: "/calculators", label: "Calculators" },
  { href: "/how-it-works", label: "How it works" },
];

export default function Header() {
  return (
    <header className="site">
      <div className="wrap">
        <Link className="logo" href="/">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect x="2" y="5" width="26" height="20" rx="5" fill="#dcf2ee" stroke="#0f766e" strokeWidth="2" />
            <path d="M2 12 q4 -3 8 0 t8 0 t8 0" fill="none" stroke="#0f766e" strokeWidth="2" />
            <path d="M11 19 q4 -4 8 0 q-4 4 -8 0z M19 19 l3 -2.5 v5z" fill="#e8573a" />
          </svg>
          <b>
            Tank<span>Starter</span>
          </b>
        </Link>
        <nav className="main" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="nav-cta" href="/#builder">
          Plan my tank
        </Link>
      </div>
      <nav className="sub" aria-label="Sections">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
