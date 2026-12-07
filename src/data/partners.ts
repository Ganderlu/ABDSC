import {
  GraduationCap,
  Cpu,
  Building2,
  Landmark,
  Target,
  Eye,
  Sparkles,
  Users,
  TrendingUp,
  HeartHandshake,
  Award,
} from "lucide-react";

export type PartnerCategory = {
  title: string;
  description: string;
  icon: typeof GraduationCap;
  accent: string;
};

export const partnerCategories: PartnerCategory[] = [
  {
    title: "Education & Institutions",
    description:
      "Secondary schools, universities and education bodies that host training hubs and nominate outstanding students for the programme.",
    icon: GraduationCap,
    accent: "#12B8E8",
  },
  {
    title: "Technology Partners",
    description:
      "Tech companies and platforms that provide tools, software licenses, infrastructure and technical mentorship for the training tracks.",
    icon: Cpu,
    accent: "#0B5CAD",
  },
  {
    title: "Corporate Sponsors",
    description:
      "Businesses and brands that fund scholarships, prizes, certification and the long-term empowerment of top-performing students.",
    icon: Building2,
    accent: "#F7C62F",
  },
  {
    title: "Government & CSR",
    description:
      "Government agencies and CSR initiatives aligned with youth development, digital inclusion and human capacity building in Anambra State.",
    icon: Landmark,
    accent: "#7A5CFF",
  },
];

export type PartnerLogo = {
  name: string;
  tag: string;
};

export const partnerLogos: PartnerLogo[] = [
  { name: "Anambra State Ministry of Education", tag: "Government" },
  { name: "Ganderlu Technologies", tag: "Technology" },
  { name: "Nigerian Students ICT Foundation", tag: "Education" },
  { name: "SkyeEdge Digital Academy", tag: "Education" },
  { name: "Passer-Tech Innovations", tag: "Technology" },
  { name: "MatchMetric Analytics", tag: "Data" },
  { name: "QFS Technologies", tag: "Technology" },
  { name: "Cj-Velentino Media", tag: "Media" },
  { name: "Anambra SME Development Hub", tag: "Business" },
  { name: "Lamah Enterprises", tag: "Corporate" },
  { name: "FixNux Solutions", tag: "Technology" },
  { name: "Recov Digital Services", tag: "Technology" },
  { name: "EarnSupport Foundation", tag: "CSR" },
  { name: "Piteam Africa", tag: "Education" },
  { name: "Qantuz Software", tag: "Technology" },
  { name: "MyBanking Initiative", tag: "Finance" },
];

export type PartnerBenefit = {
  icon: typeof Target;
  title: string;
  description: string;
};

export const partnerBenefits: PartnerBenefit[] = [
  {
    icon: Eye,
    title: "Brand Visibility",
    description:
      "Featured across our website, programme materials, event branding and the statewide competition finale reaching thousands of students, educators and families.",
  },
  {
    icon: Users,
    title: "Access to Talent",
    description:
      "Early access to a vetted pipeline of digitally skilled students ready for internships, apprenticeships and entry-level roles within your organisation.",
  },
  {
    icon: HeartHandshake,
    title: "Measurable Social Impact",
    description:
      "Directly contribute to youth empowerment and digital inclusion in Anambra State with transparent, reportable outcomes your stakeholders can see.",
  },
  {
    icon: Sparkles,
    title: "Joint Innovation Programmes",
    description:
      "Co-create specialised tracks, hackathons and capstone projects that address real industry challenges while building the skills you need.",
  },
  {
    icon: TrendingUp,
    title: "Long-term Talent Pipeline",
    description:
      "Build a sustained relationship with Anambra's brightest digital talents from secondary school through to certification and employment.",
  },
  {
    icon: Award,
    title: "Credible CSR Alignment",
    description:
      "Align your corporate responsibility goals with a structured, education-led initiative focused on sustainable human capital development.",
  },
];

export type PartnerTier = {
  tier: string;
  badge: string;
  accent: string;
  features: string[];
};

export const partnerTiers: PartnerTier[] = [
  {
    tier: "Silver",
    badge: "Silver Partner",
    accent: "#9AA7B8",
    features: [
      "Logo on programme website",
      "Recognition in event materials",
      "Access to talent showcase",
      "Programme impact report",
    ],
  },
  {
    tier: "Gold",
    badge: "Gold Partner",
    accent: "#F7C62F",
    features: [
      "Everything in Silver",
      "Sponsored track or cohort",
      "Mentorship placement",
      "Joint press release",
      "Priority at finale event",
    ],
  },
  {
    tier: "Platinum",
    badge: "Platinum Partner",
    accent: "#12B8E8",
    features: [
      "Everything in Gold",
      "Headline sponsor status",
      "Dedicated capstone projects",
      "Customised talent pipeline",
      "Speaking slots at finale",
      "Year-round co-branding",
    ],
  },
];
