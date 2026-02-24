"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/marketplace", label: "Marketplace" },
    { href: "/investisseur", label: "Mon Portefeuille" },
    { href: "/exploitant", label: "Espace Exploitant" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold to-gold-muted flex items-center justify-center">
            <span className="text-forest font-bold text-sm" style={{ fontFamily: "var(--font-heading)" }}>AY</span>
          </div>
          <span
            className="text-xl tracking-wide text-cream"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            AgriYield
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors duration-300 ${
                pathname === link.href
                  ? "text-gold"
                  : "text-cream/70 hover:text-cream"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {link.label}
            </Link>
          ))}
          <button className="ml-4 px-5 py-2 bg-gold/90 hover:bg-gold text-forest text-sm font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Connexion
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-cream"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 space-y-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block text-sm tracking-wide ${
                pathname === link.href ? "text-gold" : "text-cream/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button className="w-full px-5 py-2 bg-gold/90 text-forest text-sm font-medium rounded-full">
            Connexion
          </button>
        </div>
      )}
    </nav>
  );
}
