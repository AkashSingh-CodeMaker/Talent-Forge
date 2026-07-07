import type { FreelancerApplication } from "@/types";

export const mockFreelancerApplications: FreelancerApplication[] = [
  {
    id: "fapp-1",
    freelancerId: "freelancer-1",
    companyId: "company-1",
    companyName: "Stripe",
    companyLogo:
      "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=635bff",
    roleTitle: "Senior Full-Stack Engineer",
    projectTitle: "API Gateway Migration",
    proposedRate: 185,
    status: "hired",
    coverLetter:
      "Led GraphQL migrations at Meta and Stripe. Ready to architect your payment API federation layer.",
    appliedAt: "2024-12-10T10:00:00Z",
  },
  {
    id: "fapp-2",
    freelancerId: "freelancer-1",
    companyId: "company-4",
    companyName: "Vercel",
    companyLogo:
      "https://api.dicebear.com/7.x/initials/svg?seed=VC&backgroundColor=000000",
    roleTitle: "Staff Frontend Engineer",
    projectTitle: "Edge Runtime Dashboard",
    proposedRate: 195,
    status: "interview",
    coverLetter:
      "Deep Next.js and edge runtime experience. Built performance tooling used by 50+ teams.",
    appliedAt: "2025-06-08T14:30:00Z",
  },
  {
    id: "fapp-3",
    freelancerId: "freelancer-1",
    companyId: "company-3",
    companyName: "Notion",
    companyLogo:
      "https://api.dicebear.com/7.x/initials/svg?seed=NT&backgroundColor=000000",
    roleTitle: "React Architect",
    projectTitle: "Collaborative Editor v2",
    proposedRate: 190,
    status: "shortlisted",
    coverLetter:
      "Architected real-time collaboration features at scale. Strong CRDT and React concurrent mode background.",
    appliedAt: "2025-06-05T11:00:00Z",
  },
  {
    id: "fapp-4",
    freelancerId: "freelancer-1",
    companyId: "company-2",
    companyName: "Linear",
    companyLogo:
      "https://api.dicebear.com/7.x/initials/svg?seed=LN&backgroundColor=5e6ad2",
    roleTitle: "Frontend Tech Lead",
    proposedRate: 200,
    status: "reviewing",
    coverLetter:
      "Passionate about craft and velocity. Would love to help Linear's web experience reach the next level.",
    appliedAt: "2025-06-12T09:00:00Z",
  },
  {
    id: "fapp-5",
    freelancerId: "freelancer-1",
    companyId: "company-5",
    companyName: "Figma",
    companyLogo:
      "https://api.dicebear.com/7.x/initials/svg?seed=FG&backgroundColor=a259ff",
    roleTitle: "Design Systems Engineer",
    proposedRate: 180,
    status: "pending",
    coverLetter:
      "Built design system infrastructure at Stripe. Bridge between design and engineering.",
    appliedAt: "2025-06-14T16:00:00Z",
  },
  {
    id: "fapp-6",
    freelancerId: "freelancer-1",
    companyId: "company-6",
    companyName: "Shopify",
    companyLogo:
      "https://api.dicebear.com/7.x/initials/svg?seed=SH&backgroundColor=96bf48",
    roleTitle: "Senior React Developer",
    proposedRate: 175,
    status: "rejected",
    coverLetter:
      "Interested in merchant-facing dashboard work. Extensive e-commerce frontend experience.",
    appliedAt: "2025-05-20T10:00:00Z",
  },
  {
    id: "fapp-7",
    freelancerId: "freelancer-2",
    companyId: "company-1",
    companyName: "Stripe",
    roleTitle: "Principal Product Designer",
    projectTitle: "Payment Dashboard Redesign",
    proposedRate: 165,
    status: "hired",
    coverLetter: "Design systems expert with fintech portfolio.",
    appliedAt: "2025-02-01T10:00:00Z",
  },
];
