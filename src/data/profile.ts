import logoMaaya from "@/assets/logos/maaya.svg";
import logoIdentityLabs from "@/assets/logos/identitylabs.png";
import logoAxionic from "@/assets/logos/axionic.png";
import logoArmoriq from "@/assets/logos/armoriq.png";
import logoAydus from "@/assets/logos/aydus.png";
import logoRunable from "@/assets/logos/runable.png";
import logoFaff from "@/assets/logos/faff.png";
import logoGrapevine from "@/assets/logos/grapevine.png";
import logoOtter from "@/assets/logos/otter.png";
import logoChrist from "@/assets/logos/christ.png";
import logoDps from "@/assets/logos/dps.png";
import logoTeamify from "@/assets/logos/teamify.svg";
import logoBharatLiquid from "@/assets/logos/bharatliquid.svg";

export const EMAIL = "navyachoudhari2@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/navyachoudhari";
export const TWITTER = "https://x.com/nachoyaps";
export const TWITTER_HANDLE = "@nachoyaps";

export { logoChrist, logoDps };

/** Rotating line in the hero: "...growth operator who ___" */
export const taglines = [
  "makes messy funnels behave.",
  "took a dev community from 0 to 25,000.",
  "closed 15 creator deals in one day.",
  "vibecoded a dating app in a month.",
  "taught herself marketing. No degree needed.",
  "makes revenue show up.",
];

export type Job = {
  company: string;
  logo: string;
  role: string;
  where: string;
  dates: string;
  headline: string;
  /** What she owned, shown as tags */
  owned?: string[];
  /** Each detail is a short label + what happened */
  details: { k: string; v: string }[];
  url?: string;
};

export const jobs: Job[] = [
  {
    company: "Identity Labs",
    logo: logoIdentityLabs,
    role: "Junior Head of Growth",
    where: "London · Bangalore · San Francisco",
    dates: "Now",
    headline:
      "Just joined the consulting firm that engineers virality for the biggest tech companies: algorithm research, analytics software and a forward-deployed growth team.",
    details: [],
    url: "https://www.identitylabs.com",
  },
  {
    company: "Axionic Labs",
    logo: logoAxionic,
    role: "Head of Growth",
    where: "San Francisco",
    dates: "Aug – Nov 2026",
    headline: "Headed growth for an ~8-person AI research lab backed by Entrepreneur First. If it grew, she built it.",
    owned: ["LinkedIn", "X content", "Events", "B2B sales"],
    details: [
      { k: "Content", v: "Ran the lab's LinkedIn and X: research launches, founder posts and event pushes." },
      {
        k: "Cold invites",
        v: "3-touch personalised sequences to ~100 founders and execs, including leaders at ElevenLabs, Hugging Face, LangChain, Ramp, Decagon and World Labs.",
      },
      { k: "Events", v: "Filled a 20-seat private NYC dinner co-hosted with Crossmint, and a 50-person LA founders' party." },
      {
        k: "Hiring funnel",
        v: "Designed a public research-critique competition ($1,000+ prize pool) that drew 150 participants and doubled as the funnel for paid Growth Fellows and Campus Ambassadors.",
      },
    ],
    url: "https://axioniclabs.ai",
  },
  {
    company: "ArmorIQ",
    logo: logoArmoriq,
    role: "Head of Growth",
    where: "Fremont, CA · remote",
    dates: "Dec 2025 – Aug 2026",
    headline: "Headed growth end to end. Took the developer community from 0 to 25,000 in 6 months.",
    owned: ["LinkedIn", "X content", "Dev community", "Creators", "Events", "B2B sales"],
    details: [
      { k: "Content", v: "Launched LinkedIn, X and Substack from zero. Website traffic up 50%, qualified inbound up 3x." },
      { k: "Dev community", v: "0 to 25,000 developers in 6 months, about 4,150 net new every month." },
      {
        k: "Cold invites",
        v: "Outbound and cold invites that built a B2B pipeline of 40+ qualified opportunities after launches and GTM repositioning.",
      },
      {
        k: "Creators",
        v: "Built the creator programme from scratch: 300+ US creators closed in 2 months (peak: 15 in a day), 10M+ views, rates down to a $4 CPM.",
      },
      { k: "Events", v: "TiE Global Summit, DevCon, and 18 campus events across 9 IITs and 6 NITs reaching 4,000+ students." },
    ],
    url: "https://armoriq.ai",
  },
  {
    company: "Runable",
    logo: logoRunable,
    role: "Influencer Marketing",
    where: "Bengaluru",
    dates: "Nov 2025",
    headline: "Sourced, pitched and closed 100 creators a month on TikTok and Instagram.",
    details: [],
  },
  {
    company: "faff",
    logo: logoFaff,
    role: "Growth Intern",
    where: "Bengaluru",
    dates: "Oct 2025",
    headline: "Referral cohorts, incentive tiers, and a personalised NFC gifting card.",
    details: [],
  },
  {
    company: "Grapevine",
    logo: logoGrapevine,
    role: "Growth Intern",
    where: "Round1 AI · Bengaluru",
    dates: "Apr – May 2025",
    headline: "Channel tests that contributed to a 22% lift in engagement and 15% more new users in 8 weeks.",
    details: [],
  },
];

export type Project = {
  name: string;
  logo: string;
  role: string;
  dates: string;
  blurb: string;
  chips: string[];
  badge?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Maaya",
    logo: logoMaaya,
    role: "Founder, solo",
    dates: "Oct 2026 – now",
    blurb: "Nepal's first AI dating app. Self-made, solo, and very much vibecoded. Idea to launch in about a month.",
    chips: ["1 founder, no co-founder", "2,000 on the waitlist", "60% signed up at launch", "4 ticketed events", "₹3L revenue", "36 iOS builds in 24 days", "100% vibecoded"],
    badge: "Building",
    url: "https://maayasocials.com",
  },
  {
    name: "The Teamify",
    logo: logoTeamify,
    role: "Founder · building right now",
    dates: "Now",
    blurb: "Pickup sports in Bangalore. Find a game, book your spot, show up and play.",
    chips: ["Bangalore", "Pickup games", "Book one spot", "No team needed"],
    badge: "Building",
  },
  {
    name: "Bharat Liquid",
    logo: logoBharatLiquid,
    role: "Waitlist growth · side project",
    dates: "Now",
    blurb: "Global markets, settled in INR. She makes the videos and gets the word out to grow their waitlist.",
    chips: ["Waitlist growth", "Short-form video", "Awareness"],
    url: "https://www.bharatliquid.xyz",
  },
  {
    name: "Aydus",
    logo: logoAydus,
    role: "Creator Manager, freelance",
    dates: "Sep – Oct 2026",
    blurb: "UGC creator campaigns for Emergent, VEED, Higgsfield and Polymarket.",
    chips: ["594+ creators sourced", "~38 creators for Emergent", "$1k–$12.5k quotes"],
    url: "https://aydus.co",
  },
  {
    name: "Otter",
    logo: logoOtter,
    role: "Growth",
    dates: "Side project",
    blurb: "An internship platform for startups.",
    chips: ["1,500 users in month one", "$0 paid spend"],
    url: "https://useotter.app",
  },
];

/** Logo wall: everything, jobs and projects. */
export const allLogos = [
  { name: "Identity Labs", logo: logoIdentityLabs, tag: "Jr. Head of Growth" },
  { name: "Maaya", logo: logoMaaya, tag: "Founder" },
  { name: "The Teamify", logo: logoTeamify, tag: "Founder" },
  { name: "Axionic Labs", logo: logoAxionic, tag: "Head of Growth" },
  { name: "ArmorIQ", logo: logoArmoriq, tag: "Head of Growth" },
  { name: "Aydus", logo: logoAydus, tag: "Creators" },
  { name: "Runable", logo: logoRunable, tag: "Influencers" },
  { name: "faff", logo: logoFaff, tag: "Referrals" },
  { name: "Grapevine", logo: logoGrapevine, tag: "Growth" },
  { name: "Otter", logo: logoOtter, tag: "Growth" },
  { name: "Bharat Liquid", logo: logoBharatLiquid, tag: "Waitlist" },
];

export const stats = [
  { value: 25000, display: (n: number) => `${Math.round(n / 1000)}k`, label: "developers in 6 months" },
  { value: 400, display: (n: number) => `${Math.round(n)}+`, label: "creator contracts closed" },
  { value: 10, display: (n: number) => `${Math.round(n)}M+`, label: "views from creator campaigns" },
  { value: 3, display: (n: number) => `₹${Math.round(n)}L`, label: "revenue at Maaya, so far" },
];

export const flexes = [
  { big: "20", small: "Age she won the Women in Leadership Excellence Award at the GCC Leadership Conclave, Bengaluru." },
  { big: "15", small: "creator deals closed in a single day. Personal best." },
  { big: "$4", small: "CPM. Negotiated, not discounted." },
  { big: "36", small: "iOS builds shipped in 24 days." },
  { big: "10.6k", small: "LinkedIn followers. Finds LinkedIn cringe. Both are true." },
  { big: "0", small: "Marketing degrees. Self-taught, all reps, no course." },
  { big: "4,000+", small: "Students reached across 18 campus events at 9 IITs and 6 NITs." },
  { big: "Best", small: "Guest Speaker at Toastmasters in Nepal, as a visiting guest. March 2023." },
];

export const extras = ["McKinsey Forward"];

/** Spec-sheet facts. Keep them short. */
export const lore: { k: string; v: string }[] = [
  { k: "Natural habitat", v: "Twitter. Certified nerd. @nachoyaps" },
  { k: "LinkedIn", v: "Finds it cringe. Has 10.6k followers there anyway." },
  { k: "Psychology", v: "Studied it. Now abuses it for conversion rates." },
  { k: "College", v: "Dropped out. The funnel was calling." },
  { k: "Marketing", v: "Self-made. Learned it by doing it, then got paid to do it." },
  { k: "Content", v: "Her actual expertise. LinkedIn, X, Substack, reels. From zero, every time." },
  { k: "Tech", v: "Currently learning it from her ex. It's going surprisingly well." },
  { k: "Maaya", v: "Vibecoded. 36 TestFlight builds in 24 days. Shipped anyway." },
  { k: "Ludo", v: "Pro. Plays with her parents every day, no exceptions." },
  { k: "Gym", v: "Pull-ups and push-ups. Unassisted." },
  { k: "Languages", v: "Sells in English, Hindi and Nepali. Also French." },
  { k: "Schooling", v: "DPS R.K. Puram, Delhi. Then Christ University. Then the real world." },
  { k: "Status", v: "Junior Head of Growth at Identity Labs. Building Maaya and The Teamify on the side. Probably also winning at Ludo." },
];

/** Places I've spoken. */
export const stages = [
  { name: "IIT Delhi", kind: "Speaker" },
  { name: "IIT Bombay", kind: "Speaker" },
  { name: "IIT Roorkee", kind: "Speaker" },
  { name: "BITS Pilani", kind: "Speaker" },
  { name: "Hackbriven", kind: "Speaker" },
  { name: "Toastmasters Nepal", kind: "Best Guest Speaker" },
];
