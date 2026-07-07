export const trustedCompanies = [
  { name: "Stripe", logo: "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=635bff", contracts: 48 },
  { name: "Linear", logo: "https://api.dicebear.com/7.x/initials/svg?seed=LN&backgroundColor=5e6ad2", contracts: 32 },
  { name: "Notion", logo: "https://api.dicebear.com/7.x/initials/svg?seed=NT&backgroundColor=000000", contracts: 56 },
  { name: "Vercel", logo: "https://api.dicebear.com/7.x/initials/svg?seed=VC&backgroundColor=000000", contracts: 24 },
  { name: "Figma", logo: "https://api.dicebear.com/7.x/initials/svg?seed=FG&backgroundColor=f24e1e", contracts: 41 },
  { name: "Ramp", logo: "https://api.dicebear.com/7.x/initials/svg?seed=RM&backgroundColor=00d084", contracts: 19 },
  { name: "Datadog", logo: "https://api.dicebear.com/7.x/initials/svg?seed=DD&backgroundColor=632ca6", contracts: 27 },
  { name: "Airbnb", logo: "https://api.dicebear.com/7.x/initials/svg?seed=AB&backgroundColor=ff5a5f", contracts: 35 },
];

export const popularCategories = [
  {
    id: "engineering",
    name: "Engineering",
    icon: "Code2",
    count: 2840,
    avgRate: 165,
    trending: true,
    skills: ["React", "Node.js", "Python", "AWS"],
  },
  {
    id: "design",
    name: "Product Design",
    icon: "Palette",
    count: 1920,
    avgRate: 145,
    trending: true,
    skills: ["Figma", "UI/UX", "Design Systems"],
  },
  {
    id: "devops",
    name: "DevOps & Cloud",
    icon: "Cloud",
    count: 1240,
    avgRate: 175,
    trending: false,
    skills: ["Kubernetes", "Terraform", "AWS"],
  },
  {
    id: "data",
    name: "Data & AI",
    icon: "Brain",
    count: 1680,
    avgRate: 155,
    trending: true,
    skills: ["Python", "ML", "dbt", "Spark"],
  },
  {
    id: "mobile",
    name: "Mobile Development",
    icon: "Smartphone",
    count: 980,
    avgRate: 185,
    trending: false,
    skills: ["Swift", "React Native", "Kotlin"],
  },
  {
    id: "security",
    name: "Security & Compliance",
    icon: "Shield",
    count: 640,
    avgRate: 195,
    trending: true,
    skills: ["SOC2", "Pen Testing", "AWS Security"],
  },
  {
    id: "marketing",
    name: "Growth & Marketing",
    icon: "TrendingUp",
    count: 1120,
    avgRate: 120,
    trending: false,
    skills: ["SEO", "Analytics", "Content"],
  },
  {
    id: "pm",
    name: "Product Management",
    icon: "LayoutGrid",
    count: 860,
    avgRate: 140,
    trending: false,
    skills: ["Roadmaps", "Agile", "Strategy"],
  },
];

export const whyTalentForge = [
  {
    icon: "BadgeCheck",
    title: "Enterprise-vetted talent",
    description:
      "Every freelancer passes identity verification, skills assessment, and background checks before joining the platform.",
  },
  {
    icon: "FileSignature",
    title: "Smart contract automation",
    description:
      "Generate legally-compliant contracts in minutes with e-signatures, milestone tracking, and automated invoicing.",
  },
  {
    icon: "Lock",
    title: "Secure escrow payments",
    description:
      "Funds held in escrow until milestones are approved. SOC2 Type II certified with bank-grade encryption.",
  },
  {
    icon: "Globe",
    title: "Global talent pool",
    description:
      "Access 12,000+ professionals across 80 countries. Hire in any timezone with built-in compliance support.",
  },
  {
    icon: "BarChart3",
    title: "Real-time analytics",
    description:
      "Track spend, project velocity, and team performance with executive dashboards and exportable reports.",
  },
  {
    icon: "Headphones",
    title: "Dedicated support",
    description:
      "Enterprise customers get a dedicated account manager, priority matching, and 24/7 concierge support.",
  },
];

export const aiFeatures = [
  {
    icon: "Sparkles",
    title: "Intelligent talent matching",
    description:
      "Our AI analyzes 40+ signals — skills, availability, past performance, and culture fit — to surface the top 3 candidates for every role in under 60 seconds.",
    metric: "94% match accuracy",
  },
  {
    icon: "MessageSquareText",
    title: "AI-powered screening",
    description:
      "Automated technical assessments and behavioral interviews pre-qualify candidates, saving your team 15+ hours per hire.",
    metric: "15hrs saved per hire",
  },
  {
    icon: "Calculator",
    title: "Smart rate benchmarking",
    description:
      "Get real-time market rate recommendations based on role, seniority, location, and demand — never overpay again.",
    metric: "12% avg. cost savings",
  },
  {
    icon: "Workflow",
    title: "Project risk detection",
    description:
      "ML models flag at-risk projects early by analyzing communication patterns, milestone delays, and scope changes.",
    metric: "3x faster issue resolution",
  },
];

export const successStories = [
  {
    id: "story-1",
    company: "Stripe",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=635bff",
    title: "Scaled payment infra team 3x in 6 months",
    description:
      "Stripe hired 24 senior engineers through TalentForge to accelerate their API gateway migration, delivering 2 months ahead of schedule.",
    metric: "$4.2M saved",
    metricLabel: "vs. traditional recruiting",
    freelancer: "Marcus Johnson",
    role: "Staff Engineer",
    duration: "6 months",
  },
  {
    id: "story-2",
    company: "Linear",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=LN&backgroundColor=5e6ad2",
    title: "Multi-region infra deployed in 90 days",
    description:
      "Linear's platform team leveraged TalentForge DevOps specialists to deploy Kubernetes clusters across US and EU with zero downtime.",
    metric: "99.99% uptime",
    metricLabel: "during migration",
    freelancer: "David Okonkwo",
    role: "DevOps Architect",
    duration: "3 months",
  },
  {
    id: "story-3",
    company: "Notion",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=NT&backgroundColor=000000",
    title: "Complete data pipeline modernization",
    description:
      "Notion migrated 200+ ETL pipelines to a modern dbt + Airflow stack with zero data loss, enabling real-time analytics.",
    metric: "500M events/day",
    metricLabel: "processed in real-time",
    freelancer: "Priya Sharma",
    role: "Senior Data Engineer",
    duration: "5 months",
  },
];

export const platformStats = [
  { value: "12,400+", label: "Vetted freelancers", suffix: "" },
  { value: "850", label: "Enterprise clients", suffix: "+" },
  { value: "$240M", label: "Processed in payments", suffix: "+" },
  { value: "4.9", label: "Average client rating", suffix: "/5" },
  { value: "48hrs", label: "Avg. time to first hire", suffix: "" },
  { value: "96%", label: "Project completion rate", suffix: "" },
];

export const testimonials = [
  {
    id: "test-1",
    quote:
      "TalentForge transformed how we scale engineering. We went from 3-month hiring cycles to 48-hour placements without compromising on quality.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "Stripe",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
  },
  {
    id: "test-2",
    quote:
      "The AI matching is genuinely impressive. We posted a role Friday afternoon and had three perfect-fit candidates by Monday morning.",
    author: "Karri Saarinen",
    role: "CEO & Co-founder",
    company: "Linear",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Karri",
    rating: 5,
  },
  {
    id: "test-3",
    quote:
      "Contract management used to be a nightmare. Now everything — from SOW to payment — happens in one platform. Our legal team loves it.",
    author: "Ivan Zhao",
    role: "CEO",
    company: "Notion",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan",
    rating: 5,
  },
  {
    id: "test-4",
    quote:
      "As a freelancer, TalentForge gives me access to premium enterprise clients I couldn't reach on my own. The payment terms are always fair and on time.",
    author: "Elena Vasquez",
    role: "Principal Product Designer",
    company: "Independent",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    rating: 5,
  },
];

export const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    description: "For small teams getting started with contract hiring",
    price: "Free",
    period: "forever",
    fee: "8%",
    feeLabel: "platform fee",
    features: [
      "Up to 5 active contracts",
      "Basic talent search",
      "Standard contracts",
      "Email support",
      "Payment processing",
    ],
    cta: "Get started free",
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing teams with regular hiring needs",
    price: "$499",
    period: "/month",
    fee: "5%",
    feeLabel: "platform fee",
    features: [
      "Unlimited contracts",
      "AI talent matching",
      "Custom contract templates",
      "Priority support",
      "Advanced analytics",
      "Team collaboration tools",
      "Escrow payments",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For organizations with complex hiring at scale",
    price: "Custom",
    period: "",
    fee: "3%",
    feeLabel: "platform fee",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom integrations (API)",
      "SSO & advanced security",
      "Compliance packages (SOC2)",
      "Volume discounts",
      "SLA guarantees",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export const faqItems = [
  {
    question: "How does TalentForge vet freelancers?",
    answer:
      "Every freelancer goes through a 4-step verification: identity verification, portfolio review, skills assessment (technical or design challenge), and reference checks. Only the top 8% of applicants are approved. Enterprise-level freelancers additionally pass background checks and client reference verification.",
  },
  {
    question: "What types of contracts does TalentForge support?",
    answer:
      "We support fixed-price, hourly, and retainer contracts. All contracts include milestone-based payments, e-signatures, IP assignment clauses, and NDA templates. Custom contract templates can be created for Enterprise customers.",
  },
  {
    question: "How does the AI matching work?",
    answer:
      "Our matching engine analyzes skills, experience level, availability, timezone, past project performance, client ratings, and cultural fit signals. When you post a role, you receive a ranked shortlist of 3-5 candidates within 60 seconds, each with a match score and explanation.",
  },
  {
    question: "How are payments handled?",
    answer:
      "Payments are processed through secure escrow. Companies fund milestones upfront, and funds are released to freelancers upon milestone approval. We support bank transfer, wire, credit card, and PayPal. All transactions are SOC2 compliant with full audit trails.",
  },
  {
    question: "Can I hire freelancers internationally?",
    answer:
      "Yes. TalentForge supports hiring in 80+ countries with built-in compliance for contractor classification, tax documentation (W-8BEN, W-9), and local labor law guidance. Our Enterprise plan includes dedicated compliance support.",
  },
  {
    question: "What's the difference between platform fee and subscription?",
    answer:
      "The subscription covers platform access, features, and support. The platform fee is a percentage charged on each payment processed through TalentForge. Higher-tier plans have lower platform fees — Enterprise customers pay as little as 3%.",
  },
  {
    question: "Is there a minimum contract duration?",
    answer:
      "No minimum duration. Contracts can range from 2-week sprints to multi-year engagements. Many clients start with a 2-week trial project before committing to longer contracts.",
  },
  {
    question: "What happens if a freelancer doesn't deliver?",
    answer:
      "Our milestone-based escrow system protects both parties. If deliverables don't meet agreed standards, you can request revisions or dispute the milestone before funds are released. Our resolution team mediates disputes with a 98% satisfaction rate.",
  },
];

export const heroSearchSuggestions = [
  "Senior React Developer",
  "Product Designer",
  "DevOps Engineer",
  "Data Scientist",
  "Mobile Developer",
];
