import {
  Award,
  Briefcase,
  Sparkles,
  Globe,
  TrendingUp,
  Users,
} from "lucide-react";

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const STATS: Stat[] = [
  { value: "25+", label: "Years of Excellence", icon: Award },
  { value: "100+", label: "Global Projects", icon: Briefcase },
  { value: "100%", label: "Client Satisfaction", icon: Sparkles },
  { value: "100%", label: "Projects Delivered", icon: TrendingUp },
];

export const FOOTER_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vijaywade/",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/vijay.wade.3?mibextid=wwXIfr&rdid=g5kwlghpTdHiMZ5m&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1bYE2vQA66%2F%3Fmibextid%3DwwXIfr#",
    external: true,
  },
  {
    label: "Twitter",
    href: "https://x.com/WadeVijay",
    external: true,
  },
];

export const BRAND_NAME = {
  name: "Vijay Wade",
  brandName: "Vijay Wade",
  role: "Founder & Agile Consultant",
  location: "India 🇮🇳",
  experience: "20+ Years",
  tagline: "Helping teams build better products through Agile thinking.",
  description:
    "Founder and Agile practitioner focused on organizational agility, leadership, and product execution.",
  quote:
    "The best products come from the right mix of people, tools, and processes—not from having the best of all. I make that mix happen.",
  contact: {
    LinkedIn: "https://www.linkedin.com/in/vijaywade/",
    facebook:
      "https://www.facebook.com/vijay.wade.3?mibextid=wwXIfr&rdid=g5kwlghpTdHiMZ5m&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1bYE2vQA66%2F%3Fmibextid%3DwwXIfr#",
    twitter: "https://x.com/WadeVijay",
    gmail: "vijay.wade@gmail.com",
    number: "8888888888",
    status: "Open to consulting engagements & strategic advisory roles",
  },
};
