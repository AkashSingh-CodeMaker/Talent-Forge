export const APP_NAME = "TalentForge";
export const APP_DESCRIPTION =
  "Premium freelance marketplace for companies hiring top contract professionals.";

export const EMPLOYER_NAV_ITEMS = [
  { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { title: "Projects", href: "/projects", icon: "FolderKanban" },
  { title: "Applicants", href: "/applicants", icon: "UserPlus" },
  { title: "Contracts", href: "/contracts", icon: "FileText" },
  { title: "Messages", href: "/messages", icon: "MessageSquare" },
  { title: "Payments", href: "/payments", icon: "CreditCard" },
  { title: "Team Members", href: "/team", icon: "UsersRound" },
  { title: "Settings", href: "/settings", icon: "Settings" },
] as const;

/** @deprecated Use EMPLOYER_NAV_ITEMS */
export const NAV_ITEMS = EMPLOYER_NAV_ITEMS;

export const FREELANCER_NAV_ITEMS = [
  { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { title: "Profile", href: "/profile", icon: "User" },
  { title: "Portfolio", href: "/portfolio", icon: "Briefcase" },
  { title: "Applications", href: "/applications", icon: "Send" },
  { title: "Contracts", href: "/contracts", icon: "FileText" },
  { title: "Messages", href: "/messages", icon: "MessageSquare" },
  { title: "Payments", href: "/payments", icon: "CreditCard" },
  { title: "Reviews", href: "/reviews", icon: "Star" },
  { title: "Settings", href: "/settings", icon: "Settings" },
] as const;

export type NavItem =
  | (typeof EMPLOYER_NAV_ITEMS)[number]
  | (typeof FREELANCER_NAV_ITEMS)[number];

export const ADMIN_NAV_ITEMS = [
  { title: "Overview", href: "/admin", icon: "LayoutDashboard" },
  { title: "Users", href: "/admin/users", icon: "Users" },
  { title: "Companies", href: "/admin/companies", icon: "Building2" },
  { title: "Contracts", href: "/admin/contracts", icon: "FileText" },
  { title: "Payments", href: "/admin/payments", icon: "CreditCard" },
  { title: "Reports", href: "/admin/reports", icon: "FileBarChart" },
  { title: "Analytics", href: "/admin/analytics", icon: "BarChart3" },
  { title: "Fraud Detection", href: "/admin/fraud", icon: "ShieldAlert" },
  { title: "Verifications", href: "/admin/verifications", icon: "BadgeCheck" },
] as const;

export type AdminNavItem = (typeof ADMIN_NAV_ITEMS)[number];

export const CONTRACT_STATUSES = [
  "draft",
  "pending",
  "active",
  "completed",
  "cancelled",
] as const;

export const PROJECT_STATUSES = [
  "planning",
  "in_progress",
  "review",
  "completed",
  "on_hold",
] as const;

export const PAYMENT_STATUSES = [
  "pending",
  "processing",
  "completed",
  "failed",
  "refunded",
] as const;

export const MESSAGE_STATUSES = ["unread", "read", "archived"] as const;

export const APPLICATION_STATUSES = [
  "pending",
  "reviewing",
  "shortlisted",
  "interview",
  "rejected",
  "hired",
] as const;

export const TEAM_ROLES = [
  "owner",
  "admin",
  "hiring_manager",
  "finance",
  "member",
] as const;

export const FREELANCER_LEVELS = [
  "entry",
  "intermediate",
  "expert",
  "enterprise",
] as const;

export const VERIFICATION_LEVELS = [
  "basic",
  "verified",
  "premium",
  "enterprise",
] as const;

export const FREELANCER_SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "talent_score", label: "Talent Score" },
  { value: "rating", label: "Highest Rated" },
  { value: "rate_low", label: "Rate: Low to High" },
  { value: "rate_high", label: "Rate: High to Low" },
  { value: "experience", label: "Most Experienced" },
] as const;

export const TALENT_SEARCH_LOCATIONS = [
  "San Francisco, CA",
  "New York, NY",
  "Austin, TX",
  "Seattle, WA",
  "Los Angeles, CA",
  "Chicago, IL",
  "Boston, MA",
  "Denver, CO",
  "Remote",
  "London, UK",
  "Berlin, Germany",
  "Toronto, Canada",
] as const;

export const MOCK_API_DELAY_MS = 400;

export const PROJECT_DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Data & Analytics",
  "Infrastructure",
  "Security",
  "Marketing",
  "Operations",
] as const;

export const PROJECT_TIMEZONES = [
  "Americas (PT/ET)",
  "Europe (GMT/CET)",
  "Asia-Pacific",
  "Flexible / Any",
] as const;
