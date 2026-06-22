export const siteConfig = {
  name: "Freshers Career Hub",
  shortName: "Freshers Hub",
  description:
    "An SEO-first career platform for Indian freshers with jobs, company guides, resumes, interview prep, and growth resources.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fresherscareerhub.in",
  keywords: [
    "Freshers Jobs India",
    "software jobs for freshers",
    "resume tips for freshers",
    "interview preparation",
    "career guides",
  ],
};

export const primaryNav = [
  { label: "Jobs", href: "/jobs" },
  { label: "Companies", href: "/companies" },
  { label: "Careers", href: "/careers" },
  { label: "Resume Guides", href: "/resume-guides" },
  { label: "Interview Questions", href: "/interview-questions" },
  { label: "Services", href: "/services" },
] as const;

export const contentMix = [
  { value: "60%", label: "job pages and hiring guides" },
  { value: "20%", label: "company hiring process content" },
  { value: "20%", label: "career resources and roadmap posts" },
] as const;

export const platformPillars = [
  {
    title: "Jobs",
    description:
      "Freshers job alerts, hiring programs, software roles, and work-from-home opportunities.",
    href: "/jobs",
  },
  {
    title: "Companies",
    description:
      "Company-wise hiring process breakdowns, salary context, and interview preparation.",
    href: "/companies",
  },
  {
    title: "Careers",
    description:
      "SQL, Python, resume, LinkedIn, and interview guidance for 0-2 years experience.",
    href: "/careers",
  },
] as const;

export const monetizationPlan = [
  "Resume review and ATS optimization services",
  "Affiliate income from upskilling courses and tools",
  "AdSense after the quality-content threshold is met",
  "Premium membership for early alerts and resources",
  "Recruiter listings and featured hiring posts",
] as const;

export const roadmap = [
  { month: "Month 1", goal: "Launch the website and publish the first 50 pages." },
  { month: "Month 3", goal: "Cross 150 pages and apply for AdSense." },
  { month: "Month 6", goal: "Reach 5,000 monthly visitors and open services." },
  { month: "Month 12", goal: "Add premium membership and recruiter tools." },
] as const;

export const routeGuides = [
  {
    href: "/jobs",
    title: "Jobs pillar",
    description:
      "Latest entry-level openings, hiring programs, and application-ready job pages.",
  },
  {
    href: "/companies",
    title: "Companies pillar",
    description:
      "A company-first view of the hiring process, salary range, and interview questions.",
  },
  {
    href: "/careers",
    title: "Careers pillar",
    description:
      "Practical roadmaps and guides that help freshers become application-ready.",
  },
] as const;

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const staticPages = [
  "/",
  "/jobs",
  "/companies",
  "/careers",
  "/interview-questions",
  "/resume-guides",
  "/salary-guides",
  "/services",
  "/newsletter",
  "/about",
  "/contact",
  "/privacy-policy",
  "/disclaimer",
] as const;