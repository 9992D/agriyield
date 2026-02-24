import Link from "next/link";
import { domaines } from "@/lib/data";
import DomaineCard from "@/components/DomaineCard";

export default function Home() {
  const featured = domaines.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-wine-gradient">
        {/* Decorative vineyard lines */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={0}
                y1={200 + i * 50}
                x2={1200}
                y2={150 + i * 50 + Math.sin(i) * 30}
                stroke="rgba(201,169,78,0.3)"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 30 }).map((_, i) => (
              <circle
                key={`c-${i}`}
                cx={40 + (i % 10) * 120}
                cy={220 + Math.floor(i / 10) * 180 + Math.sin(i * 0.7) * 20}
                r="3"
                fill="rgba(201,169,78,0.2)"
              />
            ))}
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent z-10" />

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
          <div className="animate-fade-in-up stagger-1">
            <p className="text-gold/80 text-sm tracking-[0.3em] uppercase mb-6" style={{ fontFamily: "var(--font-body)" }}>
              Tokenisation Fonciere Viticole
            </p>
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-8xl text-cream leading-[1.05] mb-8 animate-fade-in-up stagger-2"
            style={{ fontFamily: "var(--font-heading)", fontWeight: 400 }}
          >
            Preservons les
            <br />
            <span className="gold-shimmer">terroirs familiaux</span>
            <br />
            de France
          </h1>

          <p
            className="text-cream/60 text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed animate-fade-in-up stagger-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Chaque annee, des domaines viticoles centenaires sont vendus a de grands groupes
            pour financer des droits de succession pouvant atteindre <strong className="text-cream/90">45%</strong>.
          </p>

          <p
            className="text-cream/50 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up stagger-4"
            style={{ fontFamily: "var(--font-body)" }}
          >
            AgriYield transforme la terre en actif liquide.
            Investissez dans les plus grands terroirs, preservez un patrimoine irremplacable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-5">
            <Link
              href="/marketplace"
              className="px-8 py-4 bg-gold hover:bg-gold-light text-forest font-medium rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold/20 text-sm tracking-wide"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Explorer les Domaines
            </Link>
            <Link
              href="/exploitant"
              className="px-8 py-4 border border-cream/20 hover:border-cream/40 text-cream rounded-full transition-all duration-300 text-sm tracking-wide"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Je suis Exploitant
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up stagger-6">
            <div>
              <p className="text-3xl md:text-4xl text-cream" style={{ fontFamily: "var(--font-heading)" }}>6</p>
              <p className="text-cream/40 text-xs tracking-wider uppercase mt-1">Domaines</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl text-cream" style={{ fontFamily: "var(--font-heading)" }}>28k</p>
              <p className="text-cream/40 text-xs tracking-wider uppercase mt-1">Tokens emis</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl text-cream" style={{ fontFamily: "var(--font-heading)" }}>3.4%</p>
              <p className="text-cream/40 text-xs tracking-wider uppercase mt-1">Rendement moy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Le probleme
            </p>
            <h2 className="text-4xl md:text-5xl text-forest mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Un patrimoine en danger
            </h2>
            <div className="ornament max-w-xs mx-auto mb-8">
              <span className="text-gold">&#9830;</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-white border border-cream-dark/40">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-wine/10 flex items-center justify-center">
                <span className="text-3xl text-wine" style={{ fontFamily: "var(--font-heading)" }}>45%</span>
              </div>
              <h3 className="text-lg font-medium text-forest mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                Droits de Succession
              </h3>
              <p className="text-sm text-sage leading-relaxed">
                En France, les droits de succession sur le foncier viticole peuvent atteindre 45%.
                Une charge souvent impossible a absorber pour les familles.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white border border-cream-dark/40">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-wine/10 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-wine">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-forest mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                Actif Illiquide
              </h3>
              <p className="text-sm text-sage leading-relaxed">
                La terre ne se decoupe pas facilement. Vendre une parcelle casse la coherence
                de l&apos;exploitation et detruit sa valeur.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white border border-cream-dark/40">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-wine/10 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-wine">
                  <path d="M3 21h18M3 7v1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7H3l2-4h14l2 4" />
                  <path d="M5 21V10.8M19 21V10.8" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-forest mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                Concentration
              </h3>
              <p className="text-sm text-sage leading-relaxed">
                Les grands groupes rachetent les exploitations familiales, effacant
                des siecles de savoir-faire et d&apos;identite locale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution section */}
      <section className="py-24 px-6 bg-forest">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              La solution
            </p>
            <h2 className="text-4xl md:text-5xl text-cream mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              La terre, rendue liquide
            </h2>
            <div className="ornament max-w-xs mx-auto mb-8">
              <span className="text-gold">&#9830;</span>
            </div>
            <p className="text-cream/60 max-w-2xl mx-auto">
              AgriYield fractionne le foncier viticole en droits numeriques echangeables.
              L&apos;exploitant conserve ses terres, l&apos;investisseur accede au terroir.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                step: "01",
                title: "Tokenisation",
                desc: "L'exploitant tokenise une partie de ses terres. Chaque token represente un droit economique sur la parcelle, sans transfert physique.",
              },
              {
                step: "02",
                title: "Investissement",
                desc: "Les investisseurs achetent des tokens a partir de 150\u20AC. Ils s'exposent au foncier viticole de luxe sans minimum d'entree prohibitif.",
              },
              {
                step: "03",
                title: "Rendement",
                desc: "Trois options : dividende fixe, dividende indexe sur le chiffre d'affaires, ou allocation de bouteilles du domaine.",
              },
              {
                step: "04",
                title: "Option de Rachat",
                desc: "L'exploitant rachete ses parts progressivement grace a un prix de rachat encadre par contrat. Il reconstitue 100% de son patrimoine.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-8 rounded-2xl border border-cream/10 bg-cream/5 hover:bg-cream/8 transition-colors duration-300"
              >
                <span className="text-gold text-sm tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
                  {item.step}
                </span>
                <h3 className="text-xl text-cream mt-3 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                  {item.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured domains */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
                Domaines a la une
              </p>
              <h2 className="text-4xl md:text-5xl text-forest" style={{ fontFamily: "var(--font-heading)" }}>
                Investissez dans l&apos;excellence
              </h2>
            </div>
            <Link
              href="/marketplace"
              className="hidden md:inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors"
            >
              Voir tout
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((d) => (
              <DomaineCard key={d.slug} domaine={d} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 text-sm text-gold"
            >
              Voir tous les domaines
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Dual CTA */}
      <section className="py-24 px-6 bg-cream-dark">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="p-10 rounded-2xl bg-white border border-cream-dark">
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-6">Investisseurs</p>
            <h3 className="text-3xl text-forest mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Diversifiez dans le terroir
            </h3>
            <ul className="space-y-3 text-sm text-sage mb-8">
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Acces au foncier viticole des 150&#8364;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Rendements annuels de 2,5% a 4,2%
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Liquidite 24/7 sur le marche secondaire
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Recevez des bouteilles du domaine
              </li>
            </ul>
            <Link
              href="/marketplace"
              className="inline-block px-6 py-3 bg-forest hover:bg-forest-light text-cream text-sm rounded-full transition-colors"
            >
              Decouvrir les domaines
            </Link>
          </div>

          <div className="p-10 rounded-2xl bg-forest border border-forest-light/30">
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-6">Exploitants</p>
            <h3 className="text-3xl text-cream mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Preservez votre heritage
            </h3>
            <ul className="space-y-3 text-sm text-cream/60 mb-8">
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Financez votre succession sans vendre
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Conservez l&apos;exploitation et le savoir-faire
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Rachetez vos parts a votre rythme
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">&#9670;</span>
                Creez une communaute d&apos;ambassadeurs
              </li>
            </ul>
            <Link
              href="/exploitant"
              className="inline-block px-6 py-3 bg-gold hover:bg-gold-light text-forest text-sm rounded-full transition-colors"
            >
              Tokeniser mon domaine
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
