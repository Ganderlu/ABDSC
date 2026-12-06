import {
  Code2,
  Brain,
  Palette,
  ShieldCheck,
  Megaphone,
  BarChart3,
  Image as ImageIcon,
  Rocket,
} from "lucide-react";

export type CareerTrack = {
  title: string;
  subtitle: string;
  icon: typeof Code2;
  accent: string;
};

export const careerTracks: CareerTrack[] = [
  {
    title: "Software Development",
    subtitle: "Web, mobile, APIs, full-stack",
    icon: Code2,
    accent: "#12B8E8",
  },
  {
    title: "AI & Emerging Technology",
    subtitle: "AI, machine learning, prompt engineering",
    icon: Brain,
    accent: "#7C8CFF",
  },
  {
    title: "UI/UX Design",
    subtitle: "Design thinking, Figma, product design",
    icon: Palette,
    accent: "#0B5CAD",
  },
  {
    title: "Cybersecurity",
    subtitle: "Security, networking, digital safety",
    icon: ShieldCheck,
    accent: "#7A5CFF",
  },
  {
    title: "Digital Marketing",
    subtitle: "Social media, SEO, branding",
    icon: Megaphone,
    accent: "#F7C62F",
  },
  {
    title: "Data & Analytics",
    subtitle: "Data analysis, visualization, statistics",
    icon: BarChart3,
    accent: "#12B8E8",
  },
  {
    title: "Graphics & Creative Design",
    subtitle: "Photoshop, Illustrator, Canva, visual communication",
    icon: ImageIcon,
    accent: "#FF6B81",
  },
  {
    title: "Entrepreneurship",
    subtitle: "Business, e-commerce, financial literacy",
    icon: Rocket,
    accent: "#5ECB72",
  },
];
