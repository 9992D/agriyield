interface StatCardProps {
  label: string;
  value: string;
  subtitle?: string;
  accent?: "gold" | "wine" | "forest" | "sage";
  icon?: React.ReactNode;
}

const accentColors = {
  gold: "from-gold/20 to-gold/5 border-gold/20",
  wine: "from-wine/15 to-wine/5 border-wine/20",
  forest: "from-forest/10 to-forest/5 border-forest-light/20",
  sage: "from-sage/10 to-sage/5 border-sage/20",
};

export default function StatCard({ label, value, subtitle, accent = "gold", icon }: StatCardProps) {
  return (
    <div className={`rounded-xl p-5 bg-gradient-to-br ${accentColors[accent]} border`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs text-sage uppercase tracking-wider" style={{ fontFamily: "var(--font-body)" }}>
          {label}
        </p>
        {icon && <div className="text-sage/60">{icon}</div>}
      </div>
      <p className="text-2xl font-semibold text-forest" style={{ fontFamily: "var(--font-heading)" }}>
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-sage mt-1">{subtitle}</p>
      )}
    </div>
  );
}
