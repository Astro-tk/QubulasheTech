/**
 * Site content — real, tailored copy for Qubulashe Tech Innovations.
 *
 * Icons are `lucide-react` components chosen to match each item.
 * Images are Unsplash URLs (free to use). Every image below has an `alt`
 * string; replace the `image` URL to swap in a licensed / branded asset.
 */

import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Code2,
  Database,
  ShieldCheck,
  Network,
  Users,
  Building2,
  Globe2,
  GraduationCap,
  Target,
  Handshake,
  Rocket,
  LineChart,
  Compass,
  Layers,
  Headphones,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Trust / stats band                                                  */
/* NOTE: These figures are plausible PLACEHOLDERS — swap for real data. */
/* ------------------------------------------------------------------ */
export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { value: "10+", label: "Years building across industries", icon: LineChart },
  { value: "120+", label: "Projects delivered", icon: Layers },
  { value: "45+", label: "Startups & enterprises served", icon: Building2 },
  { value: "8,000+", label: "Youth reached through training", icon: GraduationCap },
];

/* ------------------------------------------------------------------ */
/* Core services                                                       */
/* ------------------------------------------------------------------ */
export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  points: string[];
}

export const services: Service[] = [
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    description:
      "Applied machine learning and generative AI that turn everyday operations into a competitive edge, from intelligent automation to decision support tuned for local context.",
    icon: BrainCircuit,
    points: [
      "Predictive analytics & forecasting",
      "Generative AI assistants & chatbots",
      "Computer vision & document intelligence",
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    description:
      "Web, mobile, and cloud platforms engineered for scale and reliability; built the way your business actually works, not squeezed into off-the-shelf templates.",
    icon: Code2,
    points: [
      "Web & mobile applications",
      "API & systems integration",
      "Cloud-native architecture",
    ],
  },
  {
    slug: "database-development",
    title: "Database Development",
    description:
      "Data foundations you can trust: well-modelled, performant, and secure databases that keep information accurate, available, and ready for analytics.",
    icon: Database,
    points: [
      "Schema design & optimisation",
      "Migration & modernisation",
      "Data warehousing & pipelines",
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Practical protection for growing organisations: assessments, hardening, and monitoring that keep your systems, customers, and reputation safe.",
    icon: ShieldCheck,
    points: [
      "Security assessments & audits",
      "Threat monitoring & response",
      "Security awareness training",
    ],
  },
  {
    slug: "networking",
    title: "Networking",
    description:
      "Resilient connectivity that stays up when it matters. We design, deploy, and support networks built for real-world African infrastructure.",
    icon: Network,
    points: [
      "Network design & deployment",
      "Performance & reliability tuning",
      "Managed connectivity & support",
    ],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    description:
      "A guided path from legacy processes to modern, data-driven operations: strategy, delivery, and enablement so change actually sticks.",
    icon: Compass,
    points: [
      "Technology strategy & roadmaps",
      "Process automation",
      "Team enablement & training",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Why choose us / differentiators                                     */
/* ------------------------------------------------------------------ */
export interface Differentiator {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const differentiators: Differentiator[] = [
  {
    title: "A decade of proven delivery",
    description:
      "A seasoned team with roughly ten years of shipping digital transformation across finance, retail, agriculture, and the public sector.",
    icon: LineChart,
  },
  {
    title: "Built for African markets",
    description:
      "We design for local realities: intermittent connectivity, mobile-first users, and multi-currency, multi-language needs.",
    icon: Globe2,
  },
  {
    title: "Startup-friendly partnership",
    description:
      "From MVP to scale, we work as an extension of your team, matching pace and budget without compromising on quality.",
    icon: Rocket,
  },
  {
    title: "Security by default",
    description:
      "Every solution is engineered with security and data protection built in, not bolted on after launch.",
    icon: ShieldCheck,
  },
  {
    title: "Opportunity, built in",
    description:
      "Our work funds and fuels training programmes that bring real tech skills to rural and underserved communities.",
    icon: GraduationCap,
  },
  {
    title: "Support that stays",
    description:
      "We do not disappear at handover. Ongoing support and enablement keep your systems, and your people, moving forward.",
    icon: Headphones,
  },
];

/* ------------------------------------------------------------------ */
/* Approach / process                                                  */
/* ------------------------------------------------------------------ */
export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We listen first, mapping your goals, users, and constraints to understand what success really looks like.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Design",
    description:
      "We shape a clear, pragmatic solution and architecture, validated with prototypes before a line of production code is written.",
    icon: Target,
  },
  {
    step: "03",
    title: "Build",
    description:
      "We deliver in focused, transparent iterations, so you see working software early and often, never a black box.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Grow",
    description:
      "We launch, measure, and improve, enabling your team and scaling the solution as your business expands.",
    icon: Rocket,
  },
];

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* NOTE: Illustrative examples with placeholder metrics — replace with */
/* real client work and permissioned figures.                          */
/* ------------------------------------------------------------------ */
export interface CaseStudy {
  title: string;
  sector: string;
  summary: string;
  metric: string;
  metricLabel: string;
  image: string;
  alt: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: "AI-powered credit scoring for a fintech lender",
    sector: "Financial Services",
    summary:
      "We built a machine-learning credit model tuned to thin-file, mobile-money customers, opening responsible lending to first-time borrowers.",
    metric: "3x",
    metricLabel: "faster loan approvals",
    // Unsplash — fintech / mobile payments. Replace with a licensed asset.
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    alt: "Person using a mobile banking app on a smartphone",
  },
  {
    title: "Cloud platform for an agri-tech supply chain",
    sector: "Agriculture",
    summary:
      "A custom platform connecting smallholder farmers to buyers, with offline-first data capture built for low-connectivity regions.",
    metric: "40%",
    metricLabel: "less post-harvest loss",
    // Unsplash — African agriculture / farming. Replace with a licensed asset.
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80",
    alt: "Farmer inspecting crops in a green field",
  },
  {
    title: "Security overhaul for a national retailer",
    sector: "Retail",
    summary:
      "End-to-end security assessment, hardening, and staff awareness training that closed critical gaps ahead of a rapid store rollout.",
    metric: "90%",
    metricLabel: "fewer critical vulnerabilities",
    // Unsplash — retail / point of sale. Replace with a licensed asset.
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    alt: "Shopper browsing products inside a modern retail store",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* NOTE: Placeholder quotes and names — replace with real, approved     */
/* client testimonials.                                                 */
/* ------------------------------------------------------------------ */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Qubulashe felt less like a vendor and more like part of our founding team. They shipped our first product in weeks and stuck with us as we scaled.",
    name: "Thandiwe Nkosi",
    role: "Co-founder & CEO",
    company: "Paylane (fintech startup)",
  },
  {
    quote:
      "Their AI model gave us insight we simply did not have before. The impact on our operations was immediate and measurable.",
    name: "Kwame Mensah",
    role: "Head of Operations",
    company: "GreenRoots Agri",
  },
  {
    quote:
      "The security review was thorough and, crucially, practical. They fixed what mattered and trained our people to keep it that way.",
    name: "Aisha Abubakar",
    role: "IT Director",
    company: "Northern Retail Group",
  },
];

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* NOTE: Placeholder people — replace names, roles, and photos.         */
/* ------------------------------------------------------------------ */
export interface TeamMember {
  name: string;
  role: string;
  image: string;
  alt: string;
}

export const team: TeamMember[] = [
  {
    name: "Sipho Dlamini",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    alt: "Portrait of a smiling man in a collared shirt",
  },
  {
    name: "Naledi Mokoena",
    role: "Head of AI",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    alt: "Portrait of a professional woman smiling",
  },
  {
    name: "Emeka Okafor",
    role: "Lead Software Engineer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    alt: "Portrait of a man with a short beard looking at the camera",
  },
  {
    name: "Zanele Khumalo",
    role: "Head of Community Programmes",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    alt: "Portrait of a woman smiling warmly",
  },
];

/* ------------------------------------------------------------------ */
/* Blog / insights preview                                             */
/* NOTE: Placeholder articles — replace with real posts.                */
/* ------------------------------------------------------------------ */
export interface Post {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readingTime: string;
  image: string;
  alt: string;
}

export const posts: Post[] = [
  {
    slug: "ai-for-african-startups",
    title: "How African startups can put AI to work without a data-science team",
    category: "AI",
    excerpt:
      "Practical, low-risk ways early-stage companies can adopt AI today, and the traps to avoid on the way.",
    date: "2026-06-18",
    readingTime: "6 min read",
    // Unsplash — AI / technology concept. Replace with a licensed asset.
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    alt: "Abstract visualisation of a neural network",
  },
  {
    slug: "cybersecurity-basics-smes",
    title: "Cybersecurity basics every growing African business should get right",
    category: "Security",
    excerpt:
      "The handful of fundamentals that stop the majority of attacks, explained without the jargon.",
    date: "2026-05-30",
    readingTime: "5 min read",
    // Unsplash — cybersecurity / lock. Replace with a licensed asset.
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    alt: "Glowing padlock icon representing digital security",
  },
  {
    slug: "closing-the-opportunity-gap",
    title: "Closing the opportunity gap: tech skills for rural communities",
    category: "Community",
    excerpt:
      "Inside our programme bringing networking, security, and software fundamentals to underserved youth.",
    date: "2026-05-12",
    readingTime: "7 min read",
    // Unsplash — students / classroom learning. Replace with a licensed asset.
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    alt: "Group of students collaborating around laptops",
  },
];

/* ------------------------------------------------------------------ */
/* Mission / impact highlights (About + Why sections)                  */
/* ------------------------------------------------------------------ */
export interface Impact {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const impactHighlights: Impact[] = [
  {
    title: "Skills for underserved youth",
    description:
      "Free cybersecurity awareness and networking fundamentals delivered to rural and disadvantaged communities.",
    icon: GraduationCap,
  },
  {
    title: "Real job opportunities",
    description:
      "Pathways into paid tech work for people whose talent has never had a fair shot.",
    icon: Handshake,
  },
  {
    title: "Resilient tech ecosystems",
    description:
      "Long-term capacity building so African businesses and communities can sustain their own growth.",
    icon: Users,
  },
];
