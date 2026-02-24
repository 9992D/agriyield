"use client";

import { useState } from "react";
import Link from "next/link";
import { mockPortfolio, mockTransactions, formatCurrency, formatPercent } from "@/lib/data";
import StatCard from "@/components/StatCard";

export default function InvestisseurDashboard() {
  const [activeTab, setActiveTab] = useState<"portfolio" | "transactions">("portfolio");

  const totalInvested = mockPortfolio.reduce((acc, h) => acc + h.investedAt * h.tokens, 0);
  const totalCurrent = mockPortfolio.reduce((acc, h) => acc + h.currentValue * h.tokens, 0);
  const totalYield = mockPortfolio.reduce((acc, h) => acc + h.yieldEarned, 0);
  const totalTokens = mockPortfolio.reduce((acc, h) => acc + h.tokens, 0);
  const unrealizedGain = totalCurrent - totalInvested;

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">Espace Investisseur</p>
          <h1 className="text-4xl md:text-5xl text-forest mb-2" style={{ fontFamily: "var(--font-heading)" }}>
            Mon Portefeuille
          </h1>
          <p className="text-sage">Bienvenue, <span className="text-forest font-medium">Jean-Marc Dupont</span></p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            label="Valeur Totale"
            value={formatCurrency(totalCurrent)}
            subtitle={`${unrealizedGain >= 0 ? "+" : ""}${formatCurrency(unrealizedGain)} latent`}
            accent="gold"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            }
          />
          <StatCard
            label="Tokens Detenus"
            value={totalTokens.toString()}
            subtitle={`${mockPortfolio.length} domaines`}
            accent="forest"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 21V9" />
              </svg>
            }
          />
          <StatCard
            label="Dividendes Percus"
            value={formatCurrency(totalYield)}
            subtitle="Depuis le debut"
            accent="wine"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
              </svg>
            }
          />
          <StatCard
            label="Rendement Moyen"
            value={formatPercent((totalYield / totalInvested) * 100)}
            subtitle="Performance globale"
            accent="sage"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            }
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-cream-dark rounded-full p-1 w-fit">
          <button
            onClick={() => setActiveTab("portfolio")}
            className={`px-5 py-2 rounded-full text-sm transition-all ${
              activeTab === "portfolio"
                ? "bg-forest text-cream"
                : "text-sage hover:text-forest"
            }`}
          >
            Holdings
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={`px-5 py-2 rounded-full text-sm transition-all ${
              activeTab === "transactions"
                ? "bg-forest text-cream"
                : "text-sage hover:text-forest"
            }`}
          >
            Transactions
          </button>
        </div>

        {/* Portfolio holdings */}
        {activeTab === "portfolio" && (
          <div className="space-y-4">
            {mockPortfolio.map((holding, i) => {
              const gain = (holding.currentValue - holding.investedAt) * holding.tokens;
              const gainPercent = ((holding.currentValue - holding.investedAt) / holding.investedAt) * 100;
              const soldPct = ((holding.domaine.totalTokens - holding.domaine.availableTokens) / holding.domaine.totalTokens) * 100;

              return (
                <div
                  key={i}
                  className={`p-6 rounded-2xl bg-white border border-cream-dark/50 hover:border-gold/20 transition-all animate-fade-in-up stagger-${i + 1}`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Domaine info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Link
                          href={`/domaine/${holding.domaine.slug}`}
                          className="text-xl text-forest hover:text-gold transition-colors"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {holding.domaine.nom}
                        </Link>
                        <span className={`px-2 py-0.5 rounded-full text-xs badge-${holding.domaine.yieldType}`}>
                          {holding.domaine.yieldType === "fixe" ? "Fixe" : holding.domaine.yieldType === "variable" ? "Variable" : "Nature"}
                        </span>
                      </div>
                      <p className="text-sm text-sage">
                        {holding.domaine.appellation} — {holding.domaine.region}
                      </p>
                      <p className="text-xs text-sage/60 mt-1">
                        Acquis le {new Date(holding.purchaseDate).toLocaleDateString("fr-FR")}
                      </p>
                    </div>

                    {/* Numbers */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                      <div>
                        <p className="text-xs text-sage uppercase tracking-wider mb-1">Tokens</p>
                        <p className="text-lg font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                          {holding.tokens}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-sage uppercase tracking-wider mb-1">Valeur</p>
                        <p className="text-lg font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                          {formatCurrency(holding.currentValue * holding.tokens)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-sage uppercase tracking-wider mb-1">Plus-value</p>
                        <p className={`text-lg font-semibold ${gain >= 0 ? "text-forest-light" : "text-wine"}`} style={{ fontFamily: "var(--font-heading)" }}>
                          {gain >= 0 ? "+" : ""}{formatCurrency(gain)} ({gainPercent >= 0 ? "+" : ""}{gainPercent.toFixed(1)}%)
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-sage uppercase tracking-wider mb-1">Dividendes</p>
                        <p className="text-lg font-semibold text-gold" style={{ fontFamily: "var(--font-heading)" }}>
                          {formatCurrency(holding.yieldEarned)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar + actions */}
                  <div className="mt-5 pt-5 border-t border-cream-dark/50 flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs text-sage mb-1">
                        <span>Souscription domaine</span>
                        <span>{Math.round(soldPct)}%</span>
                      </div>
                      <div className="h-1.5 bg-cream-dark rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-gold-muted to-gold"
                          style={{ width: `${soldPct}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-xs bg-forest/5 hover:bg-forest/10 text-forest rounded-full transition-colors">
                        Revendre
                      </button>
                      <Link
                        href={`/domaine/${holding.domaine.slug}`}
                        className="px-4 py-2 text-xs bg-gold/10 hover:bg-gold/20 text-gold-muted rounded-full transition-colors"
                      >
                        Acheter plus
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Transactions */}
        {activeTab === "transactions" && (
          <div className="rounded-2xl bg-white border border-cream-dark/50 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cream-dark/50">
                  <th className="text-left px-6 py-4 text-xs text-sage uppercase tracking-wider font-medium">Date</th>
                  <th className="text-left px-6 py-4 text-xs text-sage uppercase tracking-wider font-medium">Type</th>
                  <th className="text-left px-6 py-4 text-xs text-sage uppercase tracking-wider font-medium hidden md:table-cell">Domaine</th>
                  <th className="text-left px-6 py-4 text-xs text-sage uppercase tracking-wider font-medium hidden md:table-cell">Description</th>
                  <th className="text-right px-6 py-4 text-xs text-sage uppercase tracking-wider font-medium">Montant</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((tx) => {
                  const typeColors = {
                    achat: "bg-forest/10 text-forest",
                    vente: "bg-wine/10 text-wine",
                    dividende: "bg-gold/10 text-gold-muted",
                    nature: "bg-sage/10 text-sage",
                  };
                  const typeLabels = {
                    achat: "Achat",
                    vente: "Vente",
                    dividende: "Dividende",
                    nature: "Nature",
                  };

                  return (
                    <tr key={tx.id} className="border-b border-cream-dark/30 hover:bg-cream-dark/20 transition-colors">
                      <td className="px-6 py-4 text-sm text-sage">
                        {new Date(tx.date).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs ${typeColors[tx.type]}`}>
                          {typeLabels[tx.type]}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-forest hidden md:table-cell">{tx.domaine}</td>
                      <td className="px-6 py-4 text-sm text-sage hidden md:table-cell">{tx.description}</td>
                      <td className={`px-6 py-4 text-sm text-right font-medium ${
                        tx.type === "achat" ? "text-forest" : tx.type === "nature" ? "text-sage" : "text-gold"
                      }`}>
                        {tx.type === "achat" ? "-" : tx.type === "nature" ? "" : "+"}{tx.montant > 0 ? formatCurrency(tx.montant) : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
