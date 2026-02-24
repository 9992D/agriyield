export interface Domaine {
  slug: string;
  nom: string;
  region: string;
  appellation: string;
  surface: string;
  description: string;
  histoire: string;
  annee: number;
  tokenPrice: number;
  totalTokens: number;
  availableTokens: number;
  yieldType: "fixe" | "variable" | "nature";
  yieldRate: number;
  image: string;
  owner: string;
  rachatProgress: number;
  fermage: number;
}

export const domaines: Domaine[] = [
  {
    slug: "chateau-saint-emilion",
    nom: "Château Beauséjour",
    region: "Bordeaux",
    appellation: "Saint-Émilion Grand Cru",
    surface: "7,2 ha",
    description:
      "Domaine familial depuis 1847, niché sur le plateau calcaire de Saint-Émilion. Sols argilo-calcaires offrant une minéralité exceptionnelle aux vins rouges de garde.",
    histoire:
      "Cinq générations de la famille Duffau-Lagarrosse ont façonné ce terroir. Suite au décès de Jean-Pierre en 2024, ses trois enfants font face à 2,1M€ de droits de succession.",
    annee: 1847,
    tokenPrice: 320,
    totalTokens: 5000,
    availableTokens: 2100,
    yieldType: "variable",
    yieldRate: 4.2,
    image: "/domaines/bordeaux.jpg",
    owner: "Famille Duffau-Lagarrosse",
    rachatProgress: 58,
    fermage: 85000,
  },
  {
    slug: "clos-vougeot-heritage",
    nom: "Clos de la Roche",
    region: "Bourgogne",
    appellation: "Morey-Saint-Denis 1er Cru",
    surface: "3,8 ha",
    description:
      "Parcelle historique en Côte de Nuits, exposée est-sud-est. Le pinot noir y exprime une finesse et une complexité rares, avec des notes de fruits noirs et de sous-bois.",
    histoire:
      "Propriété de la famille Groffier depuis 1933. La transmission à la quatrième génération nécessite une levée de 1,8M€ pour couvrir les droits et moderniser le chai.",
    annee: 1933,
    tokenPrice: 480,
    totalTokens: 3000,
    availableTokens: 900,
    yieldType: "nature",
    yieldRate: 3.1,
    image: "/domaines/bourgogne.jpg",
    owner: "Famille Groffier",
    rachatProgress: 70,
    fermage: 62000,
  },
  {
    slug: "maison-moet-vignoble",
    nom: "Domaine de la Côte aux Enfants",
    region: "Champagne",
    appellation: "Aÿ Grand Cru",
    surface: "5,1 ha",
    description:
      "Vignoble d'exception sur le coteau sud d'Aÿ, planté exclusivement en Pinot Noir. L'un des rares coteaux champenois encore en exploitation familiale indépendante.",
    histoire:
      "Exploité par les Bollinger collatéraux depuis 1920. La pression foncière champenoise (2M€/ha) rend la succession quasi impossible sans vente aux grandes maisons.",
    annee: 1920,
    tokenPrice: 500,
    totalTokens: 8000,
    availableTokens: 3200,
    yieldType: "fixe",
    yieldRate: 3.5,
    image: "/domaines/champagne.jpg",
    owner: "Famille Renaudin",
    rachatProgress: 60,
    fermage: 145000,
  },
  {
    slug: "domaine-hermitage",
    nom: "Domaine des Murets",
    region: "Vallée du Rhône",
    appellation: "Hermitage",
    surface: "2,4 ha",
    description:
      "Terrasses granitiques en coteau escarpé dominant le Rhône. La syrah y produit des vins d'une puissance et d'une longévité exceptionnelles, classés parmi les plus grands du monde.",
    histoire:
      "La famille Sorrel cultive ces terrasses depuis 1928. Avec seulement 136 ha d'appellation, chaque parcelle est un trésor national. Les droits de succession menacent 4 générations de travail.",
    annee: 1928,
    tokenPrice: 420,
    totalTokens: 2000,
    availableTokens: 600,
    yieldType: "variable",
    yieldRate: 3.8,
    image: "/domaines/rhone.jpg",
    owner: "Famille Sorrel",
    rachatProgress: 70,
    fermage: 48000,
  },
  {
    slug: "chateau-margaux-petit",
    nom: "Château Labégorce",
    region: "Bordeaux",
    appellation: "Margaux",
    surface: "9,5 ha",
    description:
      "Propriété au cœur de l'appellation Margaux, avec une mosaïque de graves günziennes idéale pour le cabernet sauvignon. Le vin est d'une élégance florale caractéristique.",
    histoire:
      "Racheté par Hubert Perrodo en 2006, le domaine est revenu aux héritiers après son décès. Faute de repreneur familial unique, la tokenisation permet de maintenir l'unité du vignoble.",
    annee: 1865,
    tokenPrice: 280,
    totalTokens: 6000,
    availableTokens: 4200,
    yieldType: "fixe",
    yieldRate: 2.8,
    image: "/domaines/margaux.jpg",
    owner: "Famille Perrodo",
    rachatProgress: 30,
    fermage: 110000,
  },
  {
    slug: "domaine-alsace-riesling",
    nom: "Domaine Schoenenbourg",
    region: "Alsace",
    appellation: "Grand Cru Schoenenbourg",
    surface: "4,3 ha",
    description:
      "Coteau marneux et gypseux de Riquewihr, berceau des plus grands rieslings d'Alsace. Vins d'une tension minérale unique, capables de vieillir plusieurs décennies.",
    histoire:
      "Famille Hugel, vignerons depuis 1639. La 13ème génération souhaite moderniser sans céder aux groupes industriels. La tokenisation finance la conversion biodynamique complète.",
    annee: 1639,
    tokenPrice: 150,
    totalTokens: 4000,
    availableTokens: 2800,
    yieldType: "nature",
    yieldRate: 2.5,
    image: "/domaines/alsace.jpg",
    owner: "Famille Hugel",
    rachatProgress: 30,
    fermage: 38000,
  },
];

export interface PortfolioHolding {
  domaine: Domaine;
  tokens: number;
  investedAt: number;
  currentValue: number;
  yieldEarned: number;
  purchaseDate: string;
}

export const mockPortfolio: PortfolioHolding[] = [
  {
    domaine: domaines[0],
    tokens: 25,
    investedAt: 310,
    currentValue: 320,
    yieldEarned: 1260,
    purchaseDate: "2025-03-15",
  },
  {
    domaine: domaines[2],
    tokens: 10,
    investedAt: 485,
    currentValue: 500,
    yieldEarned: 680,
    purchaseDate: "2025-06-01",
  },
  {
    domaine: domaines[3],
    tokens: 40,
    investedAt: 400,
    currentValue: 420,
    yieldEarned: 2430,
    purchaseDate: "2025-01-20",
  },
];

export interface Transaction {
  id: string;
  type: "achat" | "vente" | "dividende" | "nature";
  domaine: string;
  montant: number;
  tokens?: number;
  date: string;
  description: string;
}

export const mockTransactions: Transaction[] = [
  {
    id: "tx-001",
    type: "achat",
    domaine: "Château Beauséjour",
    montant: 7750,
    tokens: 25,
    date: "2025-03-15",
    description: "Acquisition de 25 tokens",
  },
  {
    id: "tx-002",
    type: "dividende",
    domaine: "Château Beauséjour",
    montant: 630,
    date: "2025-09-01",
    description: "Dividende variable S1 2025 — 4,2%",
  },
  {
    id: "tx-003",
    type: "achat",
    domaine: "Domaine de la Côte aux Enfants",
    montant: 4850,
    tokens: 10,
    date: "2025-06-01",
    description: "Acquisition de 10 tokens",
  },
  {
    id: "tx-004",
    type: "nature",
    domaine: "Domaine de la Côte aux Enfants",
    montant: 0,
    date: "2025-11-15",
    description: "6 bouteilles Champagne Grand Cru 2020 reçues",
  },
  {
    id: "tx-005",
    type: "achat",
    domaine: "Domaine des Murets",
    montant: 16000,
    tokens: 40,
    date: "2025-01-20",
    description: "Acquisition de 40 tokens",
  },
  {
    id: "tx-006",
    type: "dividende",
    domaine: "Domaine des Murets",
    montant: 1215,
    date: "2025-07-01",
    description: "Dividende variable S1 2025 — 3,8%",
  },
  {
    id: "tx-007",
    type: "dividende",
    domaine: "Château Beauséjour",
    montant: 630,
    date: "2026-01-15",
    description: "Dividende variable S2 2025 — 4,2%",
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
