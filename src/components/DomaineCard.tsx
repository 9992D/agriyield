import Link from "next/link";
import type { Domaine } from "@/lib/data";
import { formatCurrency, formatPercent } from "@/lib/data";

const regionColors: Record<string, string> = {
  Bordeaux: "from-wine to-wine-deep",
  Bourgogne: "from-wine-light to-wine",
  Champagne: "from-gold-muted to-gold",
  "Vallée du Rhône": "from-terre to-terre-light",
  Alsace: "from-sage to-forest-light",
};

const yieldLabels: Record<string, string> = {
  fixe: "Rendement Fixe",
  variable: "Rendement Variable",
  nature: "Rendement en Nature",
};

export default function DomaineCard({ domaine }: { domaine: Domaine }) {
  const gradient = regionColors[domaine.region] || "from-forest to-forest-light";
  const soldPercent = ((domaine.totalTokens - domaine.availableTokens) / domaine.totalTokens) * 100;

  return (
    <Link href={`/domaine/${domaine.slug}`}>
      <article className="card-vineyard group rounded-2xl overflow-hidden bg-white border border-cream-dark/50 cursor-pointer">
        {/* Image placeholder with gradient */}
        <div className={`relative h-52 bg-gradient-to-br ${gradient} overflow-hidden`}>
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
              <path d="M0 150 Q100 100 200 140 Q300 180 400 120 L400 200 L0 200Z" fill="rgba(255,255,255,0.1)" />
              <path d="M0 170 Q150 130 250 160 Q350 190 400 150 L400 200 L0 200Z" fill="rgba(255,255,255,0.08)" />
            </svg>
          </div>

          {/* Region badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white border border-white/20">
              {domaine.region}
            </span>
          </div>

          {/* Yield badge */}
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1.5 rounded-full text-xs font-medium badge-${domaine.yieldType}`}>
              {yieldLabels[domaine.yieldType]}
            </span>
          </div>

          {/* Appellation */}
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white/70 text-xs tracking-wider uppercase mb-1">
              {domaine.appellation}
            </p>
            <h3 className="text-white text-xl font-medium" style={{ fontFamily: "var(--font-heading)" }}>
              {domaine.nom}
            </h3>
          </div>
        </div>

        {/* Card body */}
        <div className="p-5">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <p className="text-xs text-sage uppercase tracking-wider mb-1">Prix par token</p>
              <p className="text-2xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                {formatCurrency(domaine.tokenPrice)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-sage uppercase tracking-wider mb-1">Rendement</p>
              <p className="text-xl font-semibold text-wine" style={{ fontFamily: "var(--font-heading)" }}>
                {formatPercent(domaine.yieldRate)}
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="flex justify-between text-xs text-sage mb-1.5">
              <span>{domaine.availableTokens.toLocaleString("fr-FR")} tokens disponibles</span>
              <span>{Math.round(soldPercent)}% souscrit</span>
            </div>
            <div className="h-2 bg-cream-dark rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-muted to-gold transition-all duration-1000"
                style={{ width: `${soldPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-cream-dark/50">
            <span className="text-xs text-sage">{domaine.surface} — Depuis {domaine.annee}</span>
            <span className="text-xs text-gold font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Investir
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
