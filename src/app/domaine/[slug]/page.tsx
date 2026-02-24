"use client";

import { use, useState } from "react";
import Link from "next/link";
import { domaines, formatCurrency, formatPercent } from "@/lib/data";

const regionGradients: Record<string, string> = {
  Bordeaux: "from-wine to-wine-deep",
  Bourgogne: "from-wine-light to-wine",
  Champagne: "from-gold-muted to-gold",
  "Vallée du Rhône": "from-terre to-terre-light",
  Alsace: "from-sage to-forest-light",
};

export default function DomainePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const domaine = domaines.find((d) => d.slug === slug);

  const [tokenCount, setTokenCount] = useState(1);
  const [selectedYield, setSelectedYield] = useState<"fixe" | "variable" | "nature">(
    domaine?.yieldType || "fixe"
  );
  const [showSuccess, setShowSuccess] = useState(false);

  if (!domaine) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-3xl text-forest" style={{ fontFamily: "var(--font-heading)" }}>
          Domaine introuvable
        </h1>
        <Link href="/marketplace" className="text-gold mt-4 inline-block">
          Retour au marketplace
        </Link>
      </div>
    );
  }

  const soldPercent = ((domaine.totalTokens - domaine.availableTokens) / domaine.totalTokens) * 100;
  const totalInvestment = tokenCount * domaine.tokenPrice;
  const gradient = regionGradients[domaine.region] || "from-forest to-forest-light";

  const yieldOptions = [
    {
      key: "fixe" as const,
      label: "Dividende Fixe",
      rate: "3,0%",
      desc: "Pourcentage fixe du capital investi, verse annuellement. Stabilite maximale.",
      annual: totalInvestment * 0.03,
    },
    {
      key: "variable" as const,
      label: "Dividende Variable",
      rate: `${domaine.yieldRate}%`,
      desc: "Indexe sur le chiffre d'affaires de la recolte. Partagez le risque et le succes.",
      annual: totalInvestment * (domaine.yieldRate / 100),
    },
    {
      key: "nature" as const,
      label: "Rendement en Nature",
      rate: "Bouteilles",
      desc: "Recevez une allocation de bouteilles du domaine a prix preferentiel ou offertes.",
      annual: 0,
    },
  ];

  const handleInvest = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  return (
    <div className="pt-20 pb-16">
      {/* Hero banner */}
      <div className={`relative h-72 md:h-96 bg-gradient-to-br ${gradient} overflow-hidden`}>
        <div className="absolute inset-0 opacity-15">
          <svg className="w-full h-full" viewBox="0 0 800 400" fill="none" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1={0} y1={80 + i * 45} x2={800} y2={60 + i * 45 + Math.sin(i) * 25} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            ))}
          </svg>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <div className="absolute bottom-8 left-6 right-6 md:left-12 md:right-12 max-w-7xl mx-auto">
          <Link href="/marketplace" className="inline-flex items-center gap-2 text-white/60 text-sm mb-4 hover:text-white transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Marketplace
          </Link>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-white/60 text-sm tracking-wider uppercase mb-2">{domaine.appellation}</p>
              <h1 className="text-4xl md:text-5xl text-white" style={{ fontFamily: "var(--font-heading)" }}>
                {domaine.nom}
              </h1>
            </div>
            <div className="hidden md:block text-right">
              <p className="text-white/60 text-xs uppercase tracking-wider mb-1">{domaine.owner}</p>
              <p className="text-white text-sm">{domaine.region} — {domaine.surface}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-3 gap-10 mt-10">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-10">
            {/* Key metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white border border-cream-dark/50">
                <p className="text-xs text-sage uppercase tracking-wider mb-1">Prix / Token</p>
                <p className="text-xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                  {formatCurrency(domaine.tokenPrice)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-cream-dark/50">
                <p className="text-xs text-sage uppercase tracking-wider mb-1">Rendement</p>
                <p className="text-xl font-semibold text-wine" style={{ fontFamily: "var(--font-heading)" }}>
                  {formatPercent(domaine.yieldRate)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-cream-dark/50">
                <p className="text-xs text-sage uppercase tracking-wider mb-1">Disponibles</p>
                <p className="text-xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                  {domaine.availableTokens.toLocaleString("fr-FR")}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-cream-dark/50">
                <p className="text-xs text-sage uppercase tracking-wider mb-1">Fermage annuel</p>
                <p className="text-xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                  {formatCurrency(domaine.fermage)}
                </p>
              </div>
            </div>

            {/* Progress */}
            <div className="p-6 rounded-xl bg-white border border-cream-dark/50">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                  Souscription en cours
                </h3>
                <span className="text-sm text-sage">
                  {(domaine.totalTokens - domaine.availableTokens).toLocaleString("fr-FR")} / {domaine.totalTokens.toLocaleString("fr-FR")} tokens
                </span>
              </div>
              <div className="h-3 bg-cream-dark rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-muted to-gold progress-animate"
                  style={{ width: `${soldPercent}%` }}
                />
              </div>
              <p className="text-xs text-sage mt-2">{Math.round(soldPercent)}% souscrit</p>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl text-forest mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Le Terroir
              </h2>
              <p className="text-sage leading-relaxed mb-6">{domaine.description}</p>

              <h2 className="text-2xl text-forest mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                L&apos;Histoire
              </h2>
              <p className="text-sage leading-relaxed">{domaine.histoire}</p>
            </div>

            {/* Yield options */}
            <div>
              <h2 className="text-2xl text-forest mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Options de Rendement
              </h2>
              <div className="space-y-4">
                {yieldOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setSelectedYield(opt.key)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-300 ${
                      selectedYield === opt.key
                        ? "border-gold bg-gold/5 shadow-sm"
                        : "border-cream-dark/50 bg-white hover:border-gold/30"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          selectedYield === opt.key ? "border-gold" : "border-sage/30"
                        }`}>
                          {selectedYield === opt.key && (
                            <div className="w-2 h-2 rounded-full bg-gold" />
                          )}
                        </div>
                        <span className="font-medium text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                          {opt.label}
                        </span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium badge-${opt.key}`}>
                        {opt.rate}
                      </span>
                    </div>
                    <p className="text-sm text-sage ml-7">{opt.desc}</p>
                    {opt.key !== "nature" && tokenCount > 0 && (
                      <p className="text-sm text-gold ml-7 mt-2">
                        Estimation annuelle : {formatCurrency(opt.annual)}
                      </p>
                    )}
                    {opt.key === "nature" && tokenCount >= 10 && (
                      <p className="text-sm text-gold ml-7 mt-2">
                        ~{Math.floor(tokenCount / 5)} bouteilles / an
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Buyback info */}
            <div className="p-6 rounded-xl bg-forest text-cream">
              <h3 className="text-xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Option de Rachat par l&apos;Exploitant
              </h3>
              <p className="text-cream/60 text-sm leading-relaxed mb-4">
                Le contrat prevoit une clause de rachat prioritaire. L&apos;exploitant peut racheter
                les tokens a tout moment au prix suivant :
              </p>
              <div className="p-4 rounded-lg bg-cream/10 border border-cream/10 font-mono text-sm text-gold mb-4">
                Prix = Capital Initial x (1 + Taux Fixe + Prime de Marche)
              </div>
              <p className="text-cream/50 text-xs">
                Rachat partiel ou total possible. Progression actuelle : {domaine.rachatProgress}% reconstitue.
              </p>
            </div>
          </div>

          {/* Right: Investment panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="p-6 rounded-2xl bg-white border border-cream-dark/50 shadow-lg shadow-forest/5">
                <h3 className="text-xl text-forest mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                  Investir
                </h3>

                {/* Token slider */}
                <div className="mb-6">
                  <label className="text-xs text-sage uppercase tracking-wider block mb-3">
                    Nombre de tokens
                  </label>
                  <div className="flex items-center gap-4 mb-3">
                    <button
                      onClick={() => setTokenCount(Math.max(1, tokenCount - 1))}
                      className="w-10 h-10 rounded-full border border-cream-dark flex items-center justify-center text-sage hover:border-gold transition-colors"
                    >
                      -
                    </button>
                    <span className="text-3xl font-semibold text-forest flex-1 text-center" style={{ fontFamily: "var(--font-heading)" }}>
                      {tokenCount}
                    </span>
                    <button
                      onClick={() => setTokenCount(Math.min(domaine.availableTokens, tokenCount + 1))}
                      className="w-10 h-10 rounded-full border border-cream-dark flex items-center justify-center text-sage hover:border-gold transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={Math.min(100, domaine.availableTokens)}
                    value={tokenCount}
                    onChange={(e) => setTokenCount(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-sage mt-1">
                    <span>1</span>
                    <span>{Math.min(100, domaine.availableTokens)}</span>
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-3 py-5 border-t border-b border-cream-dark/50 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-sage">{tokenCount} x {formatCurrency(domaine.tokenPrice)}</span>
                    <span className="text-forest font-medium">{formatCurrency(totalInvestment)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-sage">Frais plateforme (1,5%)</span>
                    <span className="text-forest font-medium">{formatCurrency(totalInvestment * 0.015)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-sage">Rendement choisi</span>
                    <span className={`font-medium badge-${selectedYield} px-2 py-0.5 rounded-full text-xs`}>
                      {selectedYield === "fixe" ? "Fixe 3%" : selectedYield === "variable" ? `Variable ${domaine.yieldRate}%` : "Nature"}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-6">
                  <span className="text-sm text-sage">Total</span>
                  <span className="text-3xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                    {formatCurrency(totalInvestment + totalInvestment * 0.015)}
                  </span>
                </div>

                <button
                  onClick={handleInvest}
                  className="w-full py-4 bg-gold hover:bg-gold-light text-forest font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 text-sm tracking-wide"
                >
                  Confirmer l&apos;investissement
                </button>

                <p className="text-xs text-sage text-center mt-4">
                  Transaction securisee — Smart Contract audite
                </p>
              </div>

              {/* Success toast */}
              {showSuccess && (
                <div className="mt-4 p-4 rounded-xl bg-forest-light/10 border border-forest-light/30 text-forest text-sm animate-fade-in-up">
                  <div className="flex items-center gap-2 mb-1">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-forest-light">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className="font-medium">Investissement confirme !</span>
                  </div>
                  <p className="text-sage text-xs">
                    {tokenCount} tokens {domaine.nom} ajoutes a votre portefeuille (mock).
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
