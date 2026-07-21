/**
 * Site content for Qubulashe Tech Innovations.
 *
 * Service copy, the About text, and contact details come from the client's
 * supplied content. Icons are `lucide-react` components chosen to match each
 * item. Images are Unsplash URLs (free to use) with a comment above each one so
 * they are easy to swap for real photos of the business.
 */

import type { LucideIcon } from "lucide-react";
import {
  Laptop,
  Wifi,
  Store,
  GraduationCap,
  PackageSearch,
  MapPin,
  Clock,
  Truck,
  Users,
  Wrench,
  Banknote,
  HeartHandshake,
  MessageCircle,
  ClipboardCheck,
  Headphones,
  Smartphone,
  FileText,
  ShieldCheck,
  School,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Trust band                                                          */
/* Factual points from the client brief. No performance metrics are     */
/* claimed here, since none were supplied.                              */
/* ------------------------------------------------------------------ */
export interface TrustPoint {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const trustPoints: TrustPoint[] = [
  { value: "Dutywa", label: "Based in the Eastern Cape", icon: MapPin },
  { value: "Mon to Sat", label: "8:00 AM to 5:00 PM", icon: Clock },
  { value: "Delivery", label: "In Dutywa and surrounding areas", icon: Truck },
  { value: "Homes & business", label: "Plus schools and NGOs", icon: Users },
];

/* ------------------------------------------------------------------ */
/* Core services (exactly as supplied by the client)                    */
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
    slug: "computer-laptop-solutions",
    title: "Computer & Laptop Solutions",
    description:
      "Keep your computer working the way it should. We handle setup, software installation, repairs, upgrades, and ongoing maintenance for laptops and desktops.",
    icon: Laptop,
    points: [
      "Setup and software installation",
      "Repairs and upgrades",
      "Ongoing maintenance",
    ],
  },
  {
    slug: "internet-network-services",
    title: "Internet & Network Services",
    description:
      "Get connected and stay connected. We supply 4G and 5G routers, install WiFi, and troubleshoot network problems for homes and businesses.",
    icon: Wifi,
    points: [
      "4G and 5G router sales",
      "WiFi installation",
      "Network troubleshooting",
    ],
  },
  {
    slug: "business-technology-support",
    title: "Business Technology Support",
    description:
      "Practical technology to help your business sell and be found. We set up point-of-sale systems, build WhatsApp Business catalogues, and design basic websites.",
    icon: Store,
    points: [
      "POS system setup and equipment supply",
      "WhatsApp Business catalogues",
      "Basic website design",
    ],
  },
  {
    slug: "rural-youth-digital-training",
    title: "Rural Youth Digital Training",
    description:
      "Digital skills training for young people in rural areas, delivered as workshops for schools and community groups.",
    icon: GraduationCap,
    points: [
      "Basic computer literacy: MS Word, Excel, Email",
      "Smartphone for business and online tools",
      "Social media management and online safety",
      "CV writing and online job and bursary applications",
      "Workshops for schools and community groups",
    ],
  },
  {
    slug: "technology-procurement",
    title: "Technology Procurement",
    description:
      "Sourcing and supply of new technology equipment for individuals, schools, NGOs, and small businesses, with delivery available in Dutywa and surrounding areas.",
    icon: PackageSearch,
    points: [
      "Equipment sourcing and supply",
      "For individuals, schools, NGOs, and small businesses",
      "Delivery in Dutywa and surrounding areas",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Training topics (from the Rural Youth Digital Training service)      */
/* ------------------------------------------------------------------ */
export interface TrainingTopic {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const trainingTopics: TrainingTopic[] = [
  {
    title: "Basic computer literacy",
    description:
      "Getting comfortable with MS Word, Excel, and email, the everyday tools that most jobs and studies expect.",
    icon: FileText,
  },
  {
    title: "Smartphone for business",
    description:
      "Using the phone already in your pocket as a business tool, along with the online services that go with it.",
    icon: Smartphone,
  },
  {
    title: "Social media and online safety",
    description:
      "Managing social media accounts well, and staying safe from scams and privacy risks online.",
    icon: ShieldCheck,
  },
  {
    title: "CV writing and applications",
    description:
      "Writing a CV that gets read, and applying for jobs and bursaries online with confidence.",
    icon: ClipboardCheck,
  },
  {
    title: "School and community workshops",
    description:
      "Group sessions run on site for schools and community organisations across the district.",
    icon: School,
  },
];

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* Positioning drawn from the client's About text and service list.     */
/* ------------------------------------------------------------------ */
export interface Differentiator {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const differentiators: Differentiator[] = [
  {
    title: "Local and on the ground",
    description:
      "We are based in Dutywa, not a call centre in another province. You can reach a real person who knows the area.",
    icon: MapPin,
  },
  {
    title: "Affordable by design",
    description:
      "Our solutions are priced for rural households and small businesses, not for corporate budgets.",
    icon: Banknote,
  },
  {
    title: "One place for everything tech",
    description:
      "Repairs, internet, point of sale, and equipment supply, all handled by the same team.",
    icon: Wrench,
  },
  {
    title: "Easy to reach on WhatsApp",
    description:
      "Message us on WhatsApp to describe the problem and we will tell you what it takes to fix it.",
    icon: MessageCircle,
  },
  {
    title: "Committed to the community",
    description:
      "We run digital skills training for young people in rural areas so that opportunity reaches further.",
    icon: HeartHandshake,
  },
  {
    title: "Support after the job",
    description:
      "We do not disappear once the setup is done. Come back to us when something needs attention.",
    icon: Headphones,
  },
];

/* ------------------------------------------------------------------ */
/* How we work                                                         */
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
    title: "Get in touch",
    description:
      "Message us on WhatsApp or send an email describing what you need, whether it is a repair, a router, or a workshop.",
    icon: MessageCircle,
  },
  {
    step: "02",
    title: "We assess",
    description:
      "We look at the device, the site, or the requirement, then explain clearly what is involved and what it will cost.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "We deliver",
    description:
      "We do the repair, install the connection, set up the system, or run the training session.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "We stay available",
    description:
      "If something needs adjusting afterwards, you know where to find us. We are here six days a week.",
    icon: Headphones,
  },
];

/* ------------------------------------------------------------------ */
/* How we help (illustrative examples)                                  */
/*                                                                      */
/* IMPORTANT: These are examples of the kind of work we do, written to   */
/* show what each service looks like in practice. They are NOT real      */
/* client case studies and contain no client names or claimed results.   */
/* Replace with real jobs (with the customer's permission) when          */
/* available.                                                           */
/* ------------------------------------------------------------------ */
export interface WorkExample {
  title: string;
  audience: string;
  summary: string;
  outcome: string;
  image: string;
  alt: string;
}

export const workExamples: WorkExample[] = [
  {
    title: "Getting a spaza shop selling online",
    audience: "Small business",
    summary:
      "A local shop needs to take card payments and show customers what is in stock without printing a catalogue.",
    outcome:
      "We set up the point-of-sale equipment and build a WhatsApp Business catalogue the owner can update from their phone.",
    // Unsplash — small shop owner at a counter. Replace with a real photo of your work.
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    alt: "Shop owner accepting a card payment at a counter",
  },
  {
    title: "Bringing a household online",
    audience: "Homes",
    summary:
      "A family has no fixed line and needs reliable internet for schoolwork and job applications.",
    outcome:
      "We supply a 4G or 5G router, install the WiFi, and make sure the signal reaches every room in the house.",
    // Unsplash — WiFi router at home. Replace with a real photo of your work.
    image:
      "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=1200&q=80",
    alt: "WiFi router set up on a table in a home",
  },
  {
    title: "Running a school digital skills workshop",
    audience: "Schools and community groups",
    summary:
      "A school wants its learners to leave with practical computer skills and the ability to apply for bursaries online.",
    outcome:
      "We run a workshop covering Word, Excel, email, CV writing, and online safety, using equipment we bring with us.",
    // Unsplash — students learning on computers. Replace with a real photo of your training.
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    alt: "Group of learners working together at laptops in a classroom",
  },
];

/* ------------------------------------------------------------------ */
/* Community impact highlights (About section)                          */
/* ------------------------------------------------------------------ */
export interface Impact {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const impactHighlights: Impact[] = [
  {
    title: "Digital skills for rural youth",
    description:
      "Training young people in the practical computer and smartphone skills that jobs and studies ask for.",
    icon: GraduationCap,
  },
  {
    title: "Support for small businesses",
    description:
      "Helping local traders take payments, reach customers, and keep their technology running.",
    icon: Store,
  },
  {
    title: "Connectivity where it is needed",
    description:
      "Bringing reliable internet to homes and businesses across Dutywa and the surrounding areas.",
    icon: Wifi,
  },
];
