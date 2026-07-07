/**
 * Generates TalentForge mock datasets with Faker.js (deterministic seed).
 * Run: npm run generate:mock-data
 */
import { faker } from "@faker-js/faker";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const SEED = 20250615;
const OUT_DIR = join(process.cwd(), "src/mock-api/data/generated");

const COUNTS = {
  freelancers: 100,
  companies: 20,
  projects: 50,
  contracts: 100,
  messages: 500,
  payments: 200,
  conversations: 60,
};

const SKILL_POOL = [
  "React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "Kubernetes",
  "GraphQL", "PostgreSQL", "MongoDB", "Next.js", "Vue.js", "Figma", "UI/UX",
  "Terraform", "Go", "Rust", "Swift", "Flutter", "Machine Learning",
  "Data Engineering", "DevOps", "Security", "Product Design", "Agile",
];

const TITLES = [
  "Senior Full-Stack Engineer", "Principal Product Designer", "DevOps Architect",
  "Data Engineer", "Mobile Engineering Lead", "Security Consultant",
  "Frontend Performance Engineer", "Cloud Solutions Architect", "ML Engineer",
  "Technical Program Manager", "Backend Engineer", "UI/UX Designer",
];

const INDUSTRIES = [
  "Fintech", "SaaS", "Developer Tools", "Design Tools", "Healthcare",
  "E-commerce", "EdTech", "Cybersecurity", "AI/ML", "Media",
];

const PROJECT_STATUSES = ["planning", "in_progress", "review", "completed", "on_hold"] as const;
const CONTRACT_STATUSES = ["draft", "pending", "active", "completed", "cancelled"] as const;
const CONTRACT_TYPES = ["fixed", "hourly", "retainer"] as const;
const PAYMENT_STATUSES = ["pending", "processing", "completed", "failed", "refunded"] as const;
const PAYMENT_METHODS = ["bank_transfer", "credit_card", "paypal", "wire"] as const;
const LEVELS = ["entry", "intermediate", "expert", "enterprise"] as const;
const AVAILABILITY = ["available", "limited", "unavailable"] as const;

const CORE_COMPANIES = [
  { id: "company-1", name: "Stripe", slug: "stripe", industry: "Fintech", size: "enterprise" as const },
  { id: "company-2", name: "Linear", slug: "linear", industry: "SaaS", size: "medium" as const },
  { id: "company-3", name: "Notion", slug: "notion", industry: "SaaS", size: "large" as const },
  { id: "company-4", name: "Vercel", slug: "vercel", industry: "Developer Tools", size: "medium" as const },
  { id: "company-5", name: "Figma", slug: "figma", industry: "Design Tools", size: "large" as const },
  { id: "company-6", name: "Ramp", slug: "ramp", industry: "Fintech", size: "medium" as const },
];

function pick<T>(arr: readonly T[]): T {
  return arr[faker.number.int({ min: 0, max: arr.length - 1 })];
}

function pickN<T>(arr: readonly T[], n: number): T[] {
  return faker.helpers.arrayElements([...arr], Math.min(n, arr.length));
}

function writeDataFile(
  filename: string,
  exportName: string,
  typeName: string,
  typeImport: string,
  data: unknown
) {
  const content = `// AUTO-GENERATED — run \`npm run generate:mock-data\` to regenerate
${typeImport}

export const ${exportName}: ${typeName} = ${JSON.stringify(data, null, 2)};
`;
  writeFileSync(join(OUT_DIR, filename), content, "utf-8");
}

function generateCompanies() {
  const companies = [];

  for (let i = 0; i < COUNTS.companies; i++) {
    const core = CORE_COMPANIES[i];
    const id = `company-${i + 1}`;
    const name = core?.name ?? faker.company.name();
    const slug = core?.slug ?? faker.helpers.slugify(name).toLowerCase();
    const initials = name.slice(0, 2).toUpperCase();

    companies.push({
      id,
      name,
      slug,
      logo: `https://api.dicebear.com/7.x/initials/svg?seed=${initials}&backgroundColor=${faker.color.rgb({ prefix: "#" }).slice(1)}`,
      description: faker.company.catchPhrase() + ". " + faker.lorem.sentence(12),
      industry: core?.industry ?? pick(INDUSTRIES),
      size: core?.size ?? pick(["startup", "small", "medium", "large", "enterprise"]),
      location: faker.location.city() + ", " + faker.location.state({ abbreviated: true }),
      website: `https://${slug}.com`,
      founded: faker.number.int({ min: 2008, max: 2023 }),
      employeeCount: faker.number.int({ min: 20, max: 12000 }),
      activeContracts: faker.number.int({ min: 1, max: 20 }),
      totalSpend: faker.number.int({ min: 80000, max: 3500000 }),
      rating: Math.round(faker.number.float({ min: 4.2, max: 5, fractionDigits: 2 }) * 100) / 100,
      verified: faker.datatype.boolean(0.85),
      contactEmail: faker.internet.email({ firstName: "hiring" }),
      contactName: faker.person.fullName(),
      joinedAt: faker.date.past({ years: 3 }).toISOString(),
    });
  }

  return companies;
}

function generateFreelancers(companies: ReturnType<typeof generateCompanies>) {
  const freelancers = [];

  for (let i = 0; i < COUNTS.freelancers; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const name = `${firstName} ${lastName}`;
    const level = pick(LEVELS);
    const yearsOfExperience = faker.number.int({ min: 1, max: 18 });
    const hourlyRate =
      level === "entry"
        ? faker.number.int({ min: 40, max: 75 })
        : level === "intermediate"
          ? faker.number.int({ min: 70, max: 120 })
          : level === "expert"
            ? faker.number.int({ min: 115, max: 185 })
            : faker.number.int({ min: 160, max: 250 });
    const rating = Math.round(faker.number.float({ min: 3.8, max: 5, fractionDigits: 1 }) * 10) / 10;
    const reviews = faker.number.int({ min: 5, max: 200 });
    const skills = pickN(SKILL_POOL, faker.number.int({ min: 4, max: 8 })).map((skillName) => ({
      name: skillName,
      level: faker.number.int({ min: 65, max: 99 }),
      yearsOfExperience: faker.number.int({ min: 1, max: yearsOfExperience }),
    }));
    const verified = faker.datatype.boolean(0.82);
    const talentScore = Math.min(
      99,
      Math.round(rating * 16 + (verified ? 8 : 0) + Math.min(yearsOfExperience, 10))
    );
    const company = pick(companies).name;

    freelancers.push({
      id: `freelancer-${i + 1}`,
      userId: `user-f-${i + 1}`,
      name,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@talentforge.io`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      title: pick(TITLES),
      bio: `${pick(TITLES)} with ${yearsOfExperience} years of experience. ${faker.lorem.paragraph(2)} Previously worked with ${company}.`,
      location: faker.helpers.arrayElement([
        "San Francisco, CA", "New York, NY", "Austin, TX", "Seattle, WA",
        "Remote", "London, UK", "Berlin, Germany", "Toronto, Canada",
      ]),
      timezone: faker.location.timeZone(),
      hourlyRate,
      level,
      rating,
      reviewCount: reviews,
      reviews,
      completedProjects: faker.number.int({ min: 3, max: 120 }),
      availability: pick(AVAILABILITY),
      skills,
      experience: Array.from({ length: faker.number.int({ min: 1, max: 3 }) }, (_, j) => ({
        id: `exp-${i + 1}-${j + 1}`,
        company: pick(companies).name,
        role: pick(TITLES),
        startDate: faker.date.past({ years: yearsOfExperience }).toISOString().slice(0, 10),
        endDate: j === 0 ? undefined : faker.date.past({ years: 2 }).toISOString().slice(0, 10),
        description: faker.lorem.sentence(14),
      })),
      certifications: Array.from({ length: faker.number.int({ min: 0, max: 4 }) }, (_, j) => ({
        id: `cert-${i + 1}-${j + 1}`,
        name: faker.helpers.arrayElement([
          "AWS Solutions Architect", "Google Cloud Professional", "Certified Kubernetes Administrator",
          "PMP", "Scrum Master", "CISSP", "Meta Frontend Professional",
        ]),
        issuer: faker.company.name(),
        issuedAt: faker.date.past({ years: 5 }).toISOString().slice(0, 10),
        expiresAt: faker.datatype.boolean(0.6)
          ? faker.date.future({ years: 2 }).toISOString().slice(0, 10)
          : undefined,
        credentialUrl: faker.internet.url(),
      })),
      portfolio: Array.from({ length: faker.number.int({ min: 2, max: 5 }) }, (_, j) => ({
        id: `port-${i + 1}-${j + 1}`,
        title: faker.commerce.productName(),
        description: faker.lorem.paragraph(1),
        imageUrl: `https://picsum.photos/seed/${i}-${j}/640/400`,
        projectUrl: faker.internet.url(),
        tags: pickN(SKILL_POOL, 3),
        completedAt: faker.date.past({ years: 3 }).toISOString().slice(0, 10),
      })),
      languages: pickN(["English", "Spanish", "French", "German", "Portuguese", "Japanese"], faker.number.int({ min: 1, max: 2 })),
      verified,
      featured: i < 12,
      joinedAt: faker.date.past({ years: 4 }).toISOString(),
      talentScore,
      yearsOfExperience,
      verificationLevel: verified
        ? pick(["verified", "premium", "enterprise"] as const)
        : "basic",
    });
  }

  return freelancers;
}

function generateProjects(
  companies: ReturnType<typeof generateCompanies>,
  freelancers: ReturnType<typeof generateFreelancers>
) {
  const projects = [];

  for (let i = 0; i < COUNTS.projects; i++) {
    const company = companies[i % companies.length];
    const hasFreelancer = faker.datatype.boolean(0.7);
    const freelancer = hasFreelancer ? freelancers[i % freelancers.length] : undefined;
    const budget = faker.number.int({ min: 25000, max: 250000 });
    const progress = faker.number.int({ min: 0, max: 100 });
    const status = pick(PROJECT_STATUSES);

    projects.push({
      id: `project-${i + 1}`,
      title: faker.commerce.productName() + " " + pick(["Platform", "Redesign", "Migration", "Integration", "Overhaul"]),
      description: faker.lorem.paragraph(3),
      companyId: company.id,
      companyName: company.name,
      freelancerId: freelancer?.id,
      freelancerName: freelancer ? freelancer.name : undefined,
      status,
      budget,
      spent: Math.round(budget * (progress / 100) * faker.number.float({ min: 0.8, max: 1.1 })),
      startDate: faker.date.past({ years: 1 }).toISOString().slice(0, 10),
      endDate: faker.date.future({ years: 1 }).toISOString().slice(0, 10),
      skills: pickN(SKILL_POOL, faker.number.int({ min: 3, max: 6 })),
      milestones: Array.from({ length: faker.number.int({ min: 2, max: 4 }) }, (_, j) => ({
        id: `ms-${i + 1}-${j + 1}`,
        title: `Milestone ${j + 1}: ${faker.hacker.verb()} ${faker.hacker.noun()}`,
        description: faker.lorem.sentence(10),
        dueDate: faker.date.future({ years: 1 }).toISOString().slice(0, 10),
        completed: j < Math.floor(progress / 30),
        amount: Math.round(budget / 4),
      })),
      progress,
      priority: pick(["low", "medium", "high", "urgent"] as const),
      createdAt: faker.date.past({ years: 1 }).toISOString(),
      updatedAt: faker.date.recent({ days: 30 }).toISOString(),
    });
  }

  return projects;
}

function generateContracts(
  companies: ReturnType<typeof generateCompanies>,
  freelancers: ReturnType<typeof generateFreelancers>,
  projects: ReturnType<typeof generateProjects>
) {
  const contracts = [];

  for (let i = 0; i < COUNTS.contracts; i++) {
    const company = companies[i % companies.length];
    const freelancer = freelancers[i % freelancers.length];
    const project = projects[i % projects.length];
    const type = pick(CONTRACT_TYPES);
    const status = pick(CONTRACT_STATUSES);
    const amount =
      type === "hourly"
        ? faker.number.int({ min: 30000, max: 120000 })
        : faker.number.int({ min: 40000, max: 200000 });

    contracts.push({
      id: `contract-${i + 1}`,
      title: `${freelancer.title} — ${company.name}`,
      description: faker.lorem.paragraph(2),
      companyId: company.id,
      companyName: company.name,
      freelancerId: freelancer.id,
      freelancerName: freelancer.name,
      projectId: project.id,
      projectName: project.title,
      status,
      type,
      amount,
      hourlyRate: type === "hourly" ? freelancer.hourlyRate : undefined,
      estimatedHours: type === "hourly" ? faker.number.int({ min: 100, max: 600 }) : undefined,
      startDate: faker.date.past({ years: 1 }).toISOString().slice(0, 10),
      endDate: faker.date.future({ years: 1 }).toISOString().slice(0, 10),
      terms: [
        {
          id: `term-${i + 1}-1`,
          title: "Scope of Work",
          description: faker.lorem.sentence(12),
        },
        {
          id: `term-${i + 1}-2`,
          title: "Payment Schedule",
          description: "Milestone-based invoicing per agreed schedule.",
        },
      ],
      signedByCompany: status !== "draft" && faker.datatype.boolean(0.85),
      signedByFreelancer: status !== "draft" && status !== "pending" && faker.datatype.boolean(0.8),
      progress: status === "completed" ? 100 : status === "draft" ? 0 : faker.number.int({ min: 5, max: 95 }),
      createdAt: faker.date.past({ years: 1 }).toISOString(),
      updatedAt: faker.date.recent({ days: 14 }).toISOString(),
    });
  }

  return contracts;
}

function generatePayments(
  contracts: ReturnType<typeof generateContracts>,
  companies: ReturnType<typeof generateCompanies>,
  freelancers: ReturnType<typeof generateFreelancers>
) {
  const payments = [];

  for (let i = 0; i < COUNTS.payments; i++) {
    const contract = contracts[i % contracts.length];
    const amount = faker.number.int({ min: 5000, max: Math.max(8000, Math.round(contract.amount / 4)) });
    const fee = Math.round(amount * 0.05);
    const status = pick(PAYMENT_STATUSES);
    const createdAt = faker.date.past({ years: 1 }).toISOString();

    payments.push({
      id: `payment-${i + 1}`,
      invoiceNumber: `INV-${faker.date.past().getFullYear()}-${String(1000 + i).padStart(4, "0")}`,
      contractId: contract.id,
      contractTitle: contract.title,
      companyId: contract.companyId,
      companyName: contract.companyName,
      freelancerId: contract.freelancerId,
      freelancerName: contract.freelancerName,
      amount,
      fee,
      netAmount: amount - fee,
      status,
      method: pick(PAYMENT_METHODS),
      dueDate: faker.date.soon({ days: 30 }).toISOString().slice(0, 10),
      paidAt: status === "completed" ? faker.date.recent({ days: 60 }).toISOString() : undefined,
      description: faker.lorem.sentence(8),
      createdAt,
    });
  }

  return payments;
}

function generateMessagesAndConversations(
  companies: ReturnType<typeof generateCompanies>,
  freelancers: ReturnType<typeof generateFreelancers>,
  projects: ReturnType<typeof generateProjects>
) {
  const conversations: Array<Record<string, unknown>> = [];
  const messages: Array<Record<string, unknown>> = [];

  for (let c = 0; c < COUNTS.conversations; c++) {
    const company = companies[c % companies.length];
    const freelancer = freelancers[c % freelancers.length];
    const project = projects[c % projects.length];
    const convId = `conv-${c + 1}`;

    const companyParticipant = {
      id: `user-c-${c + 1}`,
      name: company.contactName,
      avatar: company.logo,
      role: "Company",
    };
    const freelancerParticipant = {
      id: freelancer.userId,
      name: freelancer.name,
      avatar: freelancer.avatar,
      role: "Freelancer",
    };

    conversations.push({
      id: convId,
      companyId: company.id,
      participants: [companyParticipant, freelancerParticipant],
      unreadCount: faker.number.int({ min: 0, max: 3 }),
      projectId: project.id,
      projectName: project.title,
      updatedAt: faker.date.recent({ days: 14 }).toISOString(),
      lastMessage: null as unknown,
    });
  }

  const DEMO_CONVERSATIONS = 5;
  const generatedMessageTarget = COUNTS.messages;

  const bulkConversations = COUNTS.conversations - DEMO_CONVERSATIONS;
  const basePerConv = Math.floor(generatedMessageTarget / bulkConversations);
  let remainder = generatedMessageTarget % bulkConversations;

  for (let c = DEMO_CONVERSATIONS; c < COUNTS.conversations; c++) {
    const conv = conversations[c];
    const convId = conv.id as string;
    const participants = conv.participants as Array<{ id: string; name: string; avatar?: string }>;
    let lastMsg: Record<string, unknown> | null = null;

    const count = basePerConv + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;

    for (let m = 0; m < count; m++) {
      const sender = pick(participants);
      const msg = {
        id: `msg-gen-${messages.length + 1}`,
        conversationId: convId,
        senderId: sender.id,
        senderName: sender.name,
        senderAvatar: sender.avatar,
        content: faker.helpers.arrayElement([
          faker.lorem.paragraph(1),
          faker.lorem.sentence(faker.number.int({ min: 6, max: 18 })),
          "Thanks for the update! 👍",
          "Can we schedule a call to discuss the next milestone?",
          "I've uploaded the latest deliverables for your review.",
          "Looks good — approved from our side.",
        ]),
        status: pick(["read", "read", "read", "unread"] as const),
        attachments:
          faker.datatype.boolean(0.12)
            ? [
                {
                  id: `att-${messages.length + 1}`,
                  name: faker.system.fileName(),
                  url: "#",
                  size: faker.number.int({ min: 10000, max: 5000000 }),
                  type: faker.helpers.arrayElement(["application/pdf", "image/png", "application/figma"]),
                  kind: "file",
                },
              ]
            : [],
        createdAt: faker.date.recent({ days: 30 }).toISOString(),
      };
      messages.push(msg);
      lastMsg = msg;
    }

    if (lastMsg) {
      conv.lastMessage = lastMsg;
      conv.updatedAt = lastMsg.createdAt;
    } else {
      conv.lastMessage = {
        id: `msg-empty-${convId}`,
        conversationId: convId,
        senderId: participants[0].id,
        senderName: participants[0].name,
        content: "No messages yet.",
        status: "read",
        attachments: [],
        createdAt: conv.updatedAt as string,
      };
    }
  }

  // Placeholder lastMessage for demo conversations (overridden in wrapper)
  for (let c = 0; c < DEMO_CONVERSATIONS; c++) {
    const conv = conversations[c];
    if (!conv.lastMessage) {
      const participants = conv.participants as Array<{ id: string; name: string }>;
      conv.lastMessage = {
        id: `msg-empty-${conv.id}`,
        conversationId: conv.id,
        senderId: participants[0]?.id ?? "system",
        senderName: participants[0]?.name ?? "System",
        content: "Conversation started.",
        status: "read",
        attachments: [],
        createdAt: conv.updatedAt as string,
      };
    }
  }

  return { conversations, messages };
}

function main() {
  faker.seed(SEED);
  mkdirSync(OUT_DIR, { recursive: true });

  console.log("Generating companies...");
  const companies = generateCompanies();

  console.log("Generating freelancers...");
  const freelancers = generateFreelancers(companies);

  console.log("Generating projects...");
  const projects = generateProjects(companies, freelancers);

  console.log("Generating contracts...");
  const contracts = generateContracts(companies, freelancers, projects);

  console.log("Generating payments...");
  const payments = generatePayments(contracts, companies, freelancers);

  console.log("Generating messages & conversations...");
  const { conversations, messages } = generateMessagesAndConversations(companies, freelancers, projects);

  writeDataFile(
    "freelancers.data.ts",
    "mockFreelancers",
    "FreelancerMockEntity[]",
    `import type { FreelancerMockEntity } from "@/types/mock-data";`,
    freelancers
  );
  writeDataFile(
    "companies.data.ts",
    "mockCompanies",
    "CompanyMockEntity[]",
    `import type { CompanyMockEntity } from "@/types/mock-data";`,
    companies
  );
  writeDataFile(
    "projects.data.ts",
    "mockProjects",
    "ProjectMockEntity[]",
    `import type { ProjectMockEntity } from "@/types/mock-data";`,
    projects
  );
  writeDataFile(
    "contracts.data.ts",
    "mockContracts",
    "ContractMockEntity[]",
    `import type { ContractMockEntity } from "@/types/mock-data";`,
    contracts
  );
  writeDataFile(
    "payments.data.ts",
    "mockPayments",
    "PaymentMockEntity[]",
    `import type { PaymentMockEntity } from "@/types/mock-data";`,
    payments
  );
  writeDataFile(
    "messages.data.ts",
    "mockMessages",
    "MessageMockEntity[]",
    `import type { MessageMockEntity } from "@/types/mock-data";`,
    messages
  );
  writeDataFile(
    "conversations.data.ts",
    "mockConversations",
    "ConversationMockEntity[]",
    `import type { ConversationMockEntity } from "@/types/mock-data";`,
    conversations
  );

  writeFileSync(
    join(OUT_DIR, "index.ts"),
    `// AUTO-GENERATED barrel
export { mockFreelancers } from "./freelancers.data";
export { mockCompanies } from "./companies.data";
export { mockProjects } from "./projects.data";
export { mockContracts } from "./contracts.data";
export { mockPayments } from "./payments.data";
export { mockMessages } from "./messages.data";
export { mockConversations } from "./conversations.data";
`,
    "utf-8"
  );

  console.log(`
Done!
  Freelancers:    ${freelancers.length}
  Companies:      ${companies.length}
  Projects:       ${projects.length}
  Contracts:      ${contracts.length}
  Messages:       ${messages.length}
  Conversations:  ${conversations.length}
  Payments:       ${payments.length}
`);
}

main();
