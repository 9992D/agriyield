import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest text-cream/60 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-muted flex items-center justify-center">
                <span className="text-forest font-bold text-xs" style={{ fontFamily: "var(--font-heading)" }}>AY</span>
              </div>
              <span className="text-lg text-cream" style={{ fontFamily: "var(--font-heading)" }}>
                AgriYield
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Préserver le patrimoine viticole français grâce à la tokenisation foncière.
            </p>
          </div>

          <div>
            <h4 className="text-cream text-sm font-medium mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
              Plateforme
            </h4>
            <div className="space-y-3">
              <Link href="/marketplace" className="block text-sm hover:text-gold transition-colors">Marketplace</Link>
              <Link href="/investisseur" className="block text-sm hover:text-gold transition-colors">Investir</Link>
              <Link href="/exploitant" className="block text-sm hover:text-gold transition-colors">Exploitants</Link>
            </div>
          </div>

          <div>
            <h4 className="text-cream text-sm font-medium mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
              Ressources
            </h4>
            <div className="space-y-3">
              <span className="block text-sm cursor-default">Livre Blanc</span>
              <span className="block text-sm cursor-default">FAQ</span>
              <span className="block text-sm cursor-default">Guide Fiscal</span>
            </div>
          </div>

          <div>
            <h4 className="text-cream text-sm font-medium mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
              Légal
            </h4>
            <div className="space-y-3">
              <span className="block text-sm cursor-default">Conditions Générales</span>
              <span className="block text-sm cursor-default">Politique de Confidentialité</span>
              <span className="block text-sm cursor-default">Agrément PSAN</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            &copy; 2026 AgriYield SAS — Prestataire de Services sur Actifs Numériques enregistré auprès de l&apos;AMF (mock)
          </p>
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Prototype — Aucune transaction réelle
          </div>
        </div>
      </div>
    </footer>
  );
}
