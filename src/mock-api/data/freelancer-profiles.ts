import type { FreelancerProfile } from "@/types";

export const freelancerProfiles: Record<string, FreelancerProfile> = {
  "freelancer-1": {
    id: "freelancer-1",
    userId: "user-2",
    name: "Marcus Johnson",
    firstName: "Marcus",
    lastName: "Johnson",
    email: "marcus.johnson@talentforge.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    coverImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&h=400&fit=crop",
    title: "Senior React Developer",
    bio: "Senior React Developer with 8 years of experience building high-performance web applications for Fortune 500 companies.",
    summary: `I'm a Senior React Developer with 8 years of experience architecting and shipping production-grade frontend systems for companies like Stripe, Meta, and high-growth startups.

I specialize in React 19, TypeScript, Next.js, and design systems — with a track record of leading teams, reducing bundle sizes by 40%+, and delivering accessible, performant UIs at scale. I thrive in complex product environments where code quality, developer experience, and user experience all matter.

Whether you need a staff-level engineer to lead a migration, build a component library, or ship a greenfield product — I bring enterprise rigor with startup velocity.`,
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    hourlyRate: 185,
    level: "expert",
    rating: 4.9,
    reviewCount: 127,
    completedProjects: 89,
    availability: "available",
    verified: true,
    verificationLevel: "premium",
    featured: true,
    joinedAt: "2023-08-20T10:00:00Z",
    talentScore: 96,
    yearsOfExperience: 8,
    responseTime: "< 2 hours",
    successRate: 98,
    repeatClients: 74,
    skills: [
      { name: "React", level: 98, yearsOfExperience: 8 },
      { name: "TypeScript", level: 95, yearsOfExperience: 6 },
      { name: "Next.js", level: 94, yearsOfExperience: 5 },
      { name: "Node.js", level: 88, yearsOfExperience: 7 },
      { name: "GraphQL", level: 85, yearsOfExperience: 4 },
      { name: "Tailwind CSS", level: 92, yearsOfExperience: 5 },
      { name: "Testing (Jest/RTL)", level: 90, yearsOfExperience: 6 },
      { name: "AWS", level: 82, yearsOfExperience: 4 },
    ],
    experience: [
      {
        id: "exp-1",
        company: "Stripe",
        role: "Staff Frontend Engineer",
        startDate: "2021-03-01",
        endDate: "2024-06-30",
        description:
          "Led the merchant dashboard rewrite in React 18 + TypeScript. Architected a shared design system used by 40+ engineers. Reduced Time-to-Interactive by 52% and improved Lighthouse scores from 62 to 96.",
      },
      {
        id: "exp-2",
        company: "Meta",
        role: "Senior React Engineer",
        startDate: "2018-01-01",
        endDate: "2021-02-28",
        description:
          "Built core Instagram web features serving 2B+ users. Implemented React Server Components prototypes and optimized rendering pipelines, cutting re-renders by 35% on feed components.",
      },
      {
        id: "exp-3",
        company: "Airbnb",
        role: "Frontend Engineer",
        startDate: "2016-06-01",
        endDate: "2017-12-31",
        description:
          "Developed booking flow components in React. Contributed to internal component library and mentored 3 junior engineers on modern React patterns and testing best practices.",
      },
    ],
    languages: ["English", "Spanish"],
    languageProficiency: [
      { language: "English", level: "native" },
      { language: "Spanish", level: "professional" },
    ],
    portfolio: [
      {
        id: "port-1",
        title: "Stripe Merchant Dashboard",
        description:
          "Complete redesign of the merchant analytics dashboard with real-time charts, drill-down views, and mobile-responsive layouts.",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
        tags: ["React", "TypeScript", "D3.js", "Design System"],
        year: 2023,
      },
      {
        id: "port-2",
        title: "TalentForge Component Library",
        description:
          "Open-source React component library with 60+ accessible components, Storybook docs, and full TypeScript support.",
        image:
          "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=500&fit=crop",
        tags: ["React", "Storybook", "Radix UI", "Tailwind"],
        url: "https://github.com",
        year: 2024,
      },
      {
        id: "port-3",
        title: "Real-time Collaboration Tool",
        description:
          "Multiplayer whiteboard app with WebSocket sync, CRDT conflict resolution, and sub-50ms latency for 100+ concurrent users.",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
        tags: ["React", "WebSockets", "Canvas API"],
        year: 2022,
      },
      {
        id: "port-4",
        title: "E-commerce Platform",
        description:
          "Headless commerce storefront with Next.js 14 App Router, ISR, and Stripe integration processing $2M+ monthly GMV.",
        image:
          "https://images.unsplash.com/photo-1472851298517-52c7d98ccc48?w=800&h=500&fit=crop",
        tags: ["Next.js", "Stripe", "PostgreSQL"],
        year: 2021,
      },
    ],
    caseStudies: [
      {
        id: "cs-1",
        title: "Payment Dashboard Migration",
        client: "Stripe",
        industry: "Fintech",
        challenge:
          "Legacy jQuery dashboard with 400K+ LOC, 8-second load times, and zero test coverage blocking product velocity.",
        solution:
          "Led incremental migration to React 18 + TypeScript with module federation. Built design system first, then migrated page-by-page with feature flags and A/B testing.",
        results: [
          "52% reduction in Time-to-Interactive",
          "Lighthouse score improved from 62 to 96",
          "Zero downtime during 18-month migration",
          "Test coverage increased from 12% to 89%",
        ],
        metrics: [
          { label: "Bundle size", value: "-41%" },
          { label: "Dev velocity", value: "+3.2x" },
          { label: "Bug reports", value: "-67%" },
        ],
        duration: "18 months",
        technologies: ["React", "TypeScript", "Module Federation", "Jest"],
      },
      {
        id: "cs-2",
        title: "Instagram Web Performance",
        client: "Meta",
        industry: "Social Media",
        challenge:
          "Feed component re-rendering caused jank on low-end devices affecting 500M+ mobile web users.",
        solution:
          "Implemented virtualized lists, memoization strategies, and React Concurrent features. Built performance monitoring dashboard for real-user metrics.",
        results: [
          "35% fewer re-renders on feed scroll",
          "28% improvement in Interaction to Next Paint",
          "Reduced memory usage by 22% on mobile",
        ],
        metrics: [
          { label: "INP improvement", value: "28%" },
          { label: "Users impacted", value: "500M+" },
          { label: "Crash rate", value: "-45%" },
        ],
        duration: "6 months",
        technologies: ["React", "Performance API", "Web Vitals"],
      },
    ],
    certifications: [
      {
        id: "cert-1",
        name: "AWS Certified Developer – Associate",
        issuer: "Amazon Web Services",
        issuedDate: "2023-06-15",
        expiryDate: "2026-06-15",
        credentialId: "AWS-DEV-2023-MJ",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=AWS&backgroundColor=ff9900",
      },
      {
        id: "cert-2",
        name: "Meta Front-End Developer Professional",
        issuer: "Meta",
        issuedDate: "2022-03-01",
        credentialId: "META-FE-2022-4821",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=ME&backgroundColor=0668E1",
      },
      {
        id: "cert-3",
        name: "Professional Scrum Master I",
        issuer: "Scrum.org",
        issuedDate: "2021-09-20",
        credentialId: "PSM-I-921847",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=SCR&backgroundColor=009FDA",
      },
    ],
    reviews: [
      {
        id: "rev-1",
        clientName: "Sarah Chen",
        clientRole: "VP of Engineering",
        company: "Stripe",
        companyLogo:
          "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=635bff",
        rating: 5,
        comment:
          "Marcus is one of the best frontend engineers I've worked with. He led our dashboard migration flawlessly — always proactive, incredibly thorough, and delivers code that's a pleasure to review.",
        projectTitle: "Merchant Dashboard Rewrite",
        date: "2024-05-12",
      },
      {
        id: "rev-2",
        clientName: "James Park",
        clientRole: "Engineering Manager",
        company: "Linear",
        companyLogo:
          "https://api.dicebear.com/7.x/initials/svg?seed=LN&backgroundColor=5e6ad2",
        rating: 5,
        comment:
          "Hired Marcus for a 3-month contract to build our design system in React. He exceeded expectations — delivered 60+ components with full accessibility and documentation ahead of schedule.",
        projectTitle: "Design System Implementation",
        date: "2024-02-28",
      },
      {
        id: "rev-3",
        clientName: "Priya Sharma",
        clientRole: "CTO",
        company: "Stealth Startup",
        companyLogo:
          "https://api.dicebear.com/7.x/initials/svg?seed=SS&backgroundColor=6366f1",
        rating: 5,
        comment:
          "Marcus built our entire MVP frontend in 6 weeks. Clean architecture, great communication, and he mentored our junior devs along the way. Already planning our next engagement.",
        projectTitle: "MVP Frontend Development",
        date: "2023-11-15",
      },
      {
        id: "rev-4",
        clientName: "David Kim",
        clientRole: "Product Lead",
        company: "Notion",
        companyLogo:
          "https://api.dicebear.com/7.x/initials/svg?seed=NT&backgroundColor=000000",
        rating: 4,
        comment:
          "Strong React expertise and great attention to performance. Integrated seamlessly with our team. Would hire again for complex frontend challenges.",
        projectTitle: "Editor Performance Optimization",
        date: "2023-08-02",
      },
    ],
    achievements: [
      {
        id: "ach-1",
        title: "Top 1% Talent",
        description: "Ranked in the top 1% of React developers on TalentForge",
        icon: "Trophy",
        date: "2024-01-01",
      },
      {
        id: "ach-2",
        title: "100 Projects Milestone",
        description: "Successfully completed 100+ client projects with 98% satisfaction",
        icon: "Target",
        date: "2024-03-15",
      },
      {
        id: "ach-3",
        title: "Open Source Contributor",
        description: "500+ contributions to React ecosystem libraries",
        icon: "GitBranch",
        date: "2023-06-01",
      },
      {
        id: "ach-4",
        title: "Conference Speaker",
        description: "Spoke at React Summit 2023 on performance optimization patterns",
        icon: "Mic",
        date: "2023-09-20",
      },
    ],
    education: [
      {
        id: "edu-1",
        institution: "University of California, Berkeley",
        degree: "Bachelor of Science",
        field: "Computer Science",
        startYear: 2012,
        endYear: 2016,
        description:
          "Focus on software engineering and human-computer interaction. Teaching assistant for CS61A.",
      },
      {
        id: "edu-2",
        institution: "Frontend Masters",
        degree: "Advanced React Patterns",
        field: "Professional Development",
        startYear: 2020,
        endYear: 2020,
        description: "Completed advanced coursework on React performance and architecture.",
      },
    ],
  },
};

export function getProfileForFreelancer(
  freelancerId: string
): FreelancerProfile | null {
  return freelancerProfiles[freelancerId] ?? null;
}
