"use client";

import { useState } from "react";
import { domaines } from "@/lib/data";
import DomaineCard from "@/components/DomaineCard";

const regions = ["Tous", "Bordeaux", "Bourgogne", "Champagne", "Vallée du Rhône", "Alsace"];
const yieldTypes = [
  { key: "all", label: "Tous les rendements" },
  { key: "fixe", label: "Fixe" },
  { key: "variable", label: "Variable" },
  { key: "nature", label: "En Nature" },
];

export default function Marketplace() {
  const [region, setRegion] = useState("Tous");
  const [yieldFilter, setYieldFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"price" | "yield" | "available">("yield");

  const filtered = domaines
    .filter((d) => region === "Tous" || d.region === region)
    .filter((d) => yieldFilter === "all" || d.yieldType === yieldFilter)
    .sort((a, b) => {
      if (sortBy === "price") return a.tokenPrice - b.tokenPrice;
      if (sortBy === "yield") return b.yieldRate - a.yieldRate;
      return b.availableTokens - a.availableTokens;
    });

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">Marketplace</p>
          <h1 className="text-4xl md:text-5xl text-forest mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Les Domaines
          </h1>
          <p className="text-sage max-w-xl">
            Explorez les domaines viticoles tokenises et investissez dans le patrimoine foncier francais.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 mb-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Region filter */}
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    region === r
                      ? "bg-forest text-cream"
                      : "bg-white text-sage border border-cream-dark hover:border-gold/30"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              {/* Yield type */}
              <select
                value={yieldFilter}
                onChange={(e) => setYieldFilter(e.target.value)}
                className="px-4 py-2 rounded-full text-sm bg-white border border-cream-dark text-sage appearance-none pr-8 cursor-pointer focus:outline-none focus:border-gold/50"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%237A8B6F' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}
              >
                {yieldTypes.map((yt) => (
                  <option key={yt.key} value={yt.key}>{yt.label}</option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "price" | "yield" | "available")}
                className="px-4 py-2 rounded-full text-sm bg-white border border-cream-dark text-sage appearance-none pr-8 cursor-pointer focus:outline-none focus:border-gold/50"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%237A8B6F' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}
              >
                <option value="yield">Rendement (desc.)</option>
                <option value="price">Prix (asc.)</option>
                <option value="available">Disponibilite</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="px-6 mb-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white border border-cream-dark/50 text-center">
              <p className="text-2xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                {filtered.length}
              </p>
              <p className="text-xs text-sage uppercase tracking-wider mt-1">Domaines</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-cream-dark/50 text-center">
              <p className="text-2xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                {filtered.reduce((acc, d) => acc + d.availableTokens, 0).toLocaleString("fr-FR")}
              </p>
              <p className="text-xs text-sage uppercase tracking-wider mt-1">Tokens disponibles</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-cream-dark/50 text-center">
              <p className="text-2xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                {Math.min(...filtered.map(d => d.tokenPrice))}&#8364; — {Math.max(...filtered.map(d => d.tokenPrice))}&#8364;
              </p>
              <p className="text-xs text-sage uppercase tracking-wider mt-1">Fourchette de prix</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-cream-dark/50 text-center">
              <p className="text-2xl font-semibold text-wine" style={{ fontFamily: "var(--font-heading)" }}>
                {(filtered.reduce((acc, d) => acc + d.yieldRate, 0) / filtered.length).toFixed(1)}%
              </p>
              <p className="text-xs text-sage uppercase tracking-wider mt-1">Rendement moyen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-sage text-lg">Aucun domaine ne correspond a vos criteres.</p>
              <button
                onClick={() => { setRegion("Tous"); setYieldFilter("all"); }}
                className="mt-4 text-sm text-gold hover:text-gold-light transition-colors"
              >
                Reinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((d, i) => (
                <div key={d.slug} className={`animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}>
                  <DomaineCard domaine={d} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
