import type {
  ContractDetail,
  ContractMilestone,
  ContractSignature,
  ContractTimelineEvent,
} from "@/types";

type DetailExtras = Pick<
  ContractDetail,
  | "milestones"
  | "deliverables"
  | "timeline"
  | "signatures"
  | "payments"
  | "amountPaid"
  | "amountPending"
  | "amountProcessing"
  | "progress"
>;

const contractDetailExtras: Record<string, DetailExtras> = {
  "contract-1": {
    progress: 45,
    amountPaid: 45000,
    amountPending: 25000,
    amountProcessing: 25000,
    milestones: [
      {
        id: "cm-1-1",
        title: "Architecture Design",
        description:
          "GraphQL federation architecture, schema design, and migration plan approved by platform team.",
        dueDate: "2025-02-28",
        amount: 20000,
        status: "paid",
        completedAt: "2025-02-25T17:00:00Z",
        paymentId: "payment-1",
      },
      {
        id: "cm-1-2",
        title: "Core Migration — Phase 1",
        description:
          "Migrate payment intent, charge, and refund endpoints to federated GraphQL layer.",
        dueDate: "2025-06-30",
        amount: 45000,
        status: "submitted",
        completedAt: "2025-06-08T14:00:00Z",
        paymentId: "payment-2",
      },
      {
        id: "cm-1-3",
        title: "Webhook & Events Layer",
        description:
          "Implement webhook routing, event subscriptions, and idempotency guarantees.",
        dueDate: "2025-08-15",
        amount: 30000,
        status: "in_progress",
      },
      {
        id: "cm-1-4",
        title: "Production Rollout",
        description:
          "Phased rollout, load testing, monitoring dashboards, and runbook documentation.",
        dueDate: "2025-09-30",
        amount: 25000,
        status: "pending",
      },
    ],
    deliverables: [
      {
        id: "cd-1-1",
        title: "GraphQL Schema Specification",
        description: "OpenAPI-to-GraphQL mapping document with federation directives.",
        dueDate: "2025-02-15",
        status: "approved",
        milestoneId: "cm-1-1",
        submittedAt: "2025-02-10T10:00:00Z",
        approvedAt: "2025-02-12T16:00:00Z",
        attachments: [
          { name: "graphql-schema-v2.pdf", url: "#", size: "245 KB" },
          { name: "federation-architecture.pdf", url: "#", size: "1.2 MB" },
        ],
      },
      {
        id: "cd-1-2",
        title: "Migration Runbook",
        description: "Step-by-step migration guide with rollback procedures.",
        dueDate: "2025-06-15",
        status: "submitted",
        milestoneId: "cm-1-2",
        submittedAt: "2025-06-10T09:00:00Z",
        attachments: [{ name: "migration-runbook.md", url: "#", size: "89 KB" }],
      },
      {
        id: "cd-1-3",
        title: "Integration Test Suite",
        description: "Automated test coverage for all migrated endpoints (>90% coverage).",
        dueDate: "2025-06-30",
        status: "in_progress",
        milestoneId: "cm-1-2",
      },
      {
        id: "cd-1-4",
        title: "Monitoring Dashboard",
        description: "Grafana dashboards for latency, error rates, and federation health.",
        dueDate: "2025-09-15",
        status: "not_started",
        milestoneId: "cm-1-4",
      },
    ],
    timeline: [
      {
        id: "ct-1-1",
        type: "created",
        title: "Contract created",
        description: "Contract draft generated from project API Gateway Migration.",
        timestamp: "2025-01-01T10:00:00Z",
        actor: "Sarah Chen",
      },
      {
        id: "ct-1-2",
        type: "sent",
        title: "Sent for signature",
        description: "Contract sent to Marcus Johnson for review and signature.",
        timestamp: "2025-01-05T11:00:00Z",
        actor: "Sarah Chen",
      },
      {
        id: "ct-1-3",
        type: "signed",
        title: "Fully executed",
        description: "Both parties signed. Contract is now active.",
        timestamp: "2025-01-10T14:30:00Z",
      },
      {
        id: "ct-1-4",
        type: "milestone",
        title: "Milestone 1 approved",
        description: "Architecture Design milestone approved by engineering lead.",
        timestamp: "2025-02-25T17:00:00Z",
        actor: "Michael Torres",
      },
      {
        id: "ct-1-5",
        type: "payment",
        title: "Payment completed",
        description: "INV-2025-0142 — $20,000 paid for Architecture Design.",
        timestamp: "2025-06-03T10:00:00Z",
      },
      {
        id: "ct-1-6",
        type: "deliverable",
        title: "Migration runbook submitted",
        description: "Marcus submitted the migration runbook for review.",
        timestamp: "2025-06-10T09:00:00Z",
        actor: "Marcus Johnson",
      },
      {
        id: "ct-1-7",
        type: "payment",
        title: "Payment processing",
        description: "INV-2025-0156 — $25,000 processing for Core Migration Phase 1.",
        timestamp: "2025-06-10T10:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Sarah Chen",
        signerRole: "Engineering Manager",
        signerEmail: "sarah.chen@stripe.com",
        signedAt: "2025-01-10T14:20:00Z",
        signatureData: "Sarah Chen",
        ipAddress: "192.168.1.42",
      },
      {
        party: "freelancer",
        signerName: "Marcus Johnson",
        signerRole: "Senior Full-Stack Engineer",
        signerEmail: "marcus.johnson@talentforge.io",
        signedAt: "2025-01-10T14:30:00Z",
        signatureData: "Marcus Johnson",
        ipAddress: "10.0.0.88",
      },
    ],
    payments: [
      {
        id: "payment-1",
        invoiceNumber: "INV-2025-0142",
        milestoneTitle: "Architecture Design",
        amount: 20000,
        fee: 1000,
        netAmount: 19000,
        status: "completed",
        dueDate: "2025-06-01",
        paidAt: "2025-06-03T10:00:00Z",
        description: "Milestone 1: Architecture Design",
      },
      {
        id: "payment-2",
        invoiceNumber: "INV-2025-0156",
        milestoneTitle: "Core Migration — Phase 1",
        amount: 25000,
        fee: 1250,
        netAmount: 23750,
        status: "processing",
        dueDate: "2025-06-15",
        description: "Milestone 2: Core Migration (Partial)",
      },
      {
        id: "pay-pending-1",
        invoiceNumber: "INV-2025-0170",
        milestoneTitle: "Core Migration — Phase 1",
        amount: 20000,
        fee: 1000,
        netAmount: 19000,
        status: "pending",
        dueDate: "2025-07-01",
        description: "Milestone 2: Remaining balance upon approval",
      },
    ],
  },
  "contract-2": {
    progress: 62,
    amountPaid: 40000,
    amountPending: 25000,
    amountProcessing: 0,
    milestones: [
      {
        id: "cm-2-1",
        title: "Research & Discovery",
        description: "User interviews, competitive analysis, and journey mapping.",
        dueDate: "2025-03-31",
        amount: 15000,
        status: "paid",
        completedAt: "2025-03-28T12:00:00Z",
        paymentId: "payment-3",
      },
      {
        id: "cm-2-2",
        title: "Design System Updates",
        description: "Component library updates, tokens, and accessibility audit.",
        dueDate: "2025-05-15",
        amount: 25000,
        status: "paid",
        completedAt: "2025-05-12T16:00:00Z",
        paymentId: "payment-4",
      },
      {
        id: "cm-2-3",
        title: "Dashboard UI Design",
        description: "High-fidelity designs for all dashboard views and states.",
        dueDate: "2025-07-01",
        amount: 30000,
        status: "in_progress",
      },
      {
        id: "cm-2-4",
        title: "Handoff & Documentation",
        description: "Developer handoff, specs, and design QA support.",
        dueDate: "2025-08-31",
        amount: 15000,
        status: "pending",
      },
    ],
    deliverables: [
      {
        id: "cd-2-1",
        title: "User Research Report",
        description: "Findings from 24 merchant interviews and usability tests.",
        dueDate: "2025-03-25",
        status: "approved",
        milestoneId: "cm-2-1",
        submittedAt: "2025-03-20T10:00:00Z",
        approvedAt: "2025-03-22T14:00:00Z",
        attachments: [{ name: "research-report.pdf", url: "#", size: "4.8 MB" }],
      },
      {
        id: "cd-2-2",
        title: "Updated Design System (Figma)",
        description: "Component library v3 with dark mode and accessibility tokens.",
        dueDate: "2025-05-10",
        status: "approved",
        milestoneId: "cm-2-2",
        submittedAt: "2025-05-08T11:00:00Z",
        approvedAt: "2025-05-10T09:00:00Z",
        attachments: [{ name: "design-system-v3.fig", url: "#", size: "12.5 MB" }],
      },
      {
        id: "cd-2-3",
        title: "Dashboard Mockups v3",
        description: "Analytics drill-down views and mobile responsive layouts.",
        dueDate: "2025-06-30",
        status: "submitted",
        milestoneId: "cm-2-3",
        submittedAt: "2025-06-15T11:00:00Z",
        attachments: [{ name: "dashboard-v3.fig", url: "#", size: "8.2 MB" }],
      },
    ],
    timeline: [
      {
        id: "ct-2-1",
        type: "created",
        title: "Contract created",
        description: "Design contract for Payment Dashboard Redesign project.",
        timestamp: "2025-02-15T10:00:00Z",
        actor: "Sarah Chen",
      },
      {
        id: "ct-2-2",
        type: "signed",
        title: "Fully executed",
        description: "Contract signed by both parties.",
        timestamp: "2025-02-20T09:00:00Z",
      },
      {
        id: "ct-2-3",
        type: "milestone",
        title: "Research milestone complete",
        description: "Research & Discovery approved.",
        timestamp: "2025-03-28T12:00:00Z",
      },
      {
        id: "ct-2-4",
        type: "payment",
        title: "Payment completed",
        description: "INV-2025-0138 — $15,000 paid.",
        timestamp: "2025-04-02T10:00:00Z",
      },
      {
        id: "ct-2-5",
        type: "deliverable",
        title: "Dashboard mockups submitted",
        description: "Elena submitted v3 mockups with drill-down analytics.",
        timestamp: "2025-06-15T11:00:00Z",
        actor: "Elena Vasquez",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Sarah Chen",
        signerRole: "Engineering Manager",
        signerEmail: "sarah.chen@stripe.com",
        signedAt: "2025-02-20T08:55:00Z",
        signatureData: "Sarah Chen",
        ipAddress: "192.168.1.42",
      },
      {
        party: "freelancer",
        signerName: "Elena Vasquez",
        signerRole: "Principal Product Designer",
        signerEmail: "elena.v@talentforge.io",
        signedAt: "2025-02-20T09:00:00Z",
        signatureData: "Elena Vasquez",
        ipAddress: "172.16.0.12",
      },
    ],
    payments: [
      {
        id: "payment-3",
        invoiceNumber: "INV-2025-0138",
        milestoneTitle: "Research & Discovery",
        amount: 15000,
        fee: 750,
        netAmount: 14250,
        status: "completed",
        dueDate: "2025-04-01",
        paidAt: "2025-04-02T10:00:00Z",
        description: "Milestone 1: Research & Discovery",
      },
      {
        id: "payment-4",
        invoiceNumber: "INV-2025-0148",
        milestoneTitle: "Design System Updates",
        amount: 25000,
        fee: 1250,
        netAmount: 23750,
        status: "completed",
        dueDate: "2025-05-15",
        paidAt: "2025-05-16T10:00:00Z",
        description: "Milestone 2: Design System Updates",
      },
      {
        id: "pay-pending-2",
        invoiceNumber: "INV-2025-0165",
        milestoneTitle: "Dashboard UI Design",
        amount: 25000,
        fee: 1250,
        netAmount: 23750,
        status: "pending",
        dueDate: "2025-07-15",
        description: "Milestone 3: 50% upfront on approval",
      },
    ],
  },
  "contract-4": {
    progress: 0,
    amountPaid: 0,
    amountPending: 0,
    amountProcessing: 0,
    milestones: [
      {
        id: "cm-4-1",
        title: "Technical Specification",
        description: "Architecture doc and sprint plan for mobile v3.0.",
        dueDate: "2025-07-31",
        amount: 30000,
        status: "pending",
      },
      {
        id: "cm-4-2",
        title: "Core Features",
        description: "Offline sync, push notifications, and performance optimization.",
        dueDate: "2025-10-31",
        amount: 80000,
        status: "pending",
      },
      {
        id: "cm-4-3",
        title: "Launch & App Store",
        description: "Beta testing, App Store submission, and launch support.",
        dueDate: "2025-12-31",
        amount: 40000,
        status: "pending",
      },
    ],
    deliverables: [
      {
        id: "cd-4-1",
        title: "Technical Architecture Document",
        description: "System design for offline-first mobile architecture.",
        dueDate: "2025-07-25",
        status: "not_started",
        milestoneId: "cm-4-1",
      },
    ],
    timeline: [
      {
        id: "ct-4-1",
        type: "created",
        title: "Contract created",
        description: "Mobile Engineering Lead contract drafted.",
        timestamp: "2025-05-01T10:00:00Z",
        actor: "Notion HR",
      },
      {
        id: "ct-4-2",
        type: "signed",
        title: "Company signed",
        description: "Notion signed. Awaiting freelancer signature.",
        timestamp: "2025-05-15T14:00:00Z",
      },
      {
        id: "ct-4-3",
        type: "note",
        title: "Reminder sent",
        description: "Signature reminder sent to James Mitchell.",
        timestamp: "2025-06-05T10:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Alex Kim",
        signerRole: "VP Engineering",
        signerEmail: "alex.kim@notion.so",
        signedAt: "2025-05-15T14:00:00Z",
        signatureData: "Alex Kim",
        ipAddress: "10.1.0.55",
      },
      {
        party: "freelancer",
        signerName: "James Mitchell",
        signerRole: "Mobile Engineering Lead",
        signerEmail: "james.m@talentforge.io",
      },
    ],
    payments: [],
  },
  "contract-3": {
    progress: 55,
    amountPaid: 42000,
    amountPending: 18000,
    amountProcessing: 8500,
    milestones: [
      {
        id: "cm-3-1",
        title: "Cluster Audit & Planning",
        description:
          "Multi-region cluster assessment, capacity planning, and migration roadmap.",
        dueDate: "2025-03-15",
        amount: 18000,
        status: "paid",
        completedAt: "2025-03-10T16:00:00Z",
        paymentId: "payment-5",
      },
      {
        id: "cm-3-2",
        title: "Primary Region Migration",
        description:
          "Migrate production workloads to new EKS clusters with zero downtime.",
        dueDate: "2025-05-31",
        amount: 32000,
        status: "paid",
        completedAt: "2025-05-28T12:00:00Z",
        paymentId: "payment-6",
      },
      {
        id: "cm-3-3",
        title: "Secondary Region Failover",
        description:
          "Configure cross-region replication, failover automation, and DR runbooks.",
        dueDate: "2025-07-01",
        amount: 28000,
        status: "in_progress",
      },
      {
        id: "cm-3-4",
        title: "Observability & Handoff",
        description:
          "Prometheus/Grafana stack, alerting rules, and SRE handoff documentation.",
        dueDate: "2025-07-15",
        amount: 17000,
        status: "pending",
      },
    ],
    deliverables: [
      {
        id: "cd-3-1",
        title: "Infrastructure Assessment Report",
        description: "Current-state analysis with cost and reliability recommendations.",
        dueDate: "2025-03-01",
        status: "approved",
        milestoneId: "cm-3-1",
        submittedAt: "2025-02-28T09:00:00Z",
        approvedAt: "2025-03-02T11:00:00Z",
        attachments: [{ name: "infra-assessment.pdf", url: "#", size: "3.1 MB" }],
      },
      {
        id: "cd-3-2",
        title: "Terraform Module Library",
        description: "Reusable modules for EKS, VPC, and IAM with CI validation.",
        dueDate: "2025-05-20",
        status: "approved",
        milestoneId: "cm-3-2",
        submittedAt: "2025-05-18T14:00:00Z",
        approvedAt: "2025-05-22T10:00:00Z",
        attachments: [{ name: "terraform-modules.zip", url: "#", size: "890 KB" }],
      },
      {
        id: "cd-3-3",
        title: "Failover Playbook",
        description: "Step-by-step DR procedures with RTO/RPO targets.",
        dueDate: "2025-06-30",
        status: "in_progress",
        milestoneId: "cm-3-3",
      },
    ],
    timeline: [
      {
        id: "ct-3-1",
        type: "created",
        title: "Contract created",
        description: "Hourly DevOps contract for Kubernetes infrastructure overhaul.",
        timestamp: "2025-01-20T10:00:00Z",
        actor: "Linear Engineering",
      },
      {
        id: "ct-3-2",
        type: "signed",
        title: "Fully executed",
        description: "Both parties signed. Work commenced Feb 1.",
        timestamp: "2025-01-28T11:00:00Z",
      },
      {
        id: "ct-3-3",
        type: "milestone",
        title: "Primary region migration complete",
        description: "Zero-downtime cutover verified in production.",
        timestamp: "2025-05-28T12:00:00Z",
        actor: "David Okonkwo",
      },
      {
        id: "ct-3-4",
        type: "payment",
        title: "Bi-weekly invoice paid",
        description: "INV-LIN-2025-042 — $8,500 for 49 billable hours.",
        timestamp: "2025-06-14T10:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Karri Saarinen",
        signerRole: "CTO",
        signerEmail: "karri@linear.app",
        signedAt: "2025-01-28T10:45:00Z",
        signatureData: "Karri Saarinen",
        ipAddress: "10.2.0.18",
      },
      {
        party: "freelancer",
        signerName: "David Okonkwo",
        signerRole: "DevOps Architect",
        signerEmail: "david.o@talentforge.io",
        signedAt: "2025-01-28T11:00:00Z",
        signatureData: "David Okonkwo",
        ipAddress: "198.51.100.22",
      },
    ],
    payments: [
      {
        id: "payment-5",
        invoiceNumber: "INV-LIN-2025-018",
        milestoneTitle: "Cluster Audit & Planning",
        amount: 18000,
        fee: 900,
        netAmount: 17100,
        status: "completed",
        dueDate: "2025-03-20",
        paidAt: "2025-03-22T10:00:00Z",
        description: "103 billable hours @ $175/hr",
      },
      {
        id: "payment-6",
        invoiceNumber: "INV-LIN-2025-031",
        milestoneTitle: "Primary Region Migration",
        amount: 24000,
        fee: 1200,
        netAmount: 22800,
        status: "completed",
        dueDate: "2025-06-01",
        paidAt: "2025-06-03T10:00:00Z",
        description: "137 billable hours @ $175/hr",
      },
      {
        id: "payment-7",
        invoiceNumber: "INV-LIN-2025-042",
        milestoneTitle: "Secondary Region Failover",
        amount: 8500,
        fee: 425,
        netAmount: 8075,
        status: "processing",
        dueDate: "2025-06-20",
        description: "Bi-weekly invoice — 49 hours",
      },
      {
        id: "pay-pending-3",
        invoiceNumber: "INV-LIN-2025-048",
        milestoneTitle: "Secondary Region Failover",
        amount: 18000,
        fee: 900,
        netAmount: 17100,
        status: "pending",
        dueDate: "2025-07-05",
        description: "Estimated remaining hours for failover milestone",
      },
    ],
  },
  "contract-5": {
    progress: 100,
    amountPaid: 80000,
    amountPending: 0,
    amountProcessing: 0,
    milestones: [
      {
        id: "cm-5-1",
        title: "Pipeline Assessment",
        description: "Audit existing ETL jobs, data lineage, and failure modes.",
        dueDate: "2024-11-15",
        amount: 15000,
        status: "paid",
        completedAt: "2024-11-10T14:00:00Z",
        paymentId: "payment-8",
      },
      {
        id: "cm-5-2",
        title: "Modern Stack Migration",
        description: "Migrate pipelines to Airflow + dbt with incremental backfill.",
        dueDate: "2025-02-28",
        amount: 45000,
        status: "paid",
        completedAt: "2025-02-25T17:00:00Z",
        paymentId: "payment-9",
      },
      {
        id: "cm-5-3",
        title: "Validation & Bonus",
        description: "Data reconciliation, SLA monitoring, and completion bonus.",
        dueDate: "2025-03-31",
        amount: 20000,
        status: "paid",
        completedAt: "2025-03-28T10:00:00Z",
        paymentId: "payment-10",
      },
    ],
    deliverables: [
      {
        id: "cd-5-1",
        title: "Migration Architecture Doc",
        description: "Target architecture with rollback and backfill strategy.",
        dueDate: "2024-11-01",
        status: "approved",
        milestoneId: "cm-5-1",
        submittedAt: "2024-10-28T09:00:00Z",
        approvedAt: "2024-10-30T15:00:00Z",
        attachments: [{ name: "pipeline-architecture.pdf", url: "#", size: "2.4 MB" }],
      },
      {
        id: "cd-5-2",
        title: "dbt Model Library",
        description: "120+ dbt models with documentation and data tests.",
        dueDate: "2025-02-15",
        status: "approved",
        milestoneId: "cm-5-2",
        submittedAt: "2025-02-12T11:00:00Z",
        approvedAt: "2025-02-18T09:00:00Z",
        attachments: [{ name: "dbt-models-repo.zip", url: "#", size: "4.2 MB" }],
      },
      {
        id: "cd-5-3",
        title: "Reconciliation Report",
        description: "Zero data loss verification across all migrated tables.",
        dueDate: "2025-03-25",
        status: "approved",
        milestoneId: "cm-5-3",
        submittedAt: "2025-03-22T10:00:00Z",
        approvedAt: "2025-03-28T10:00:00Z",
        attachments: [{ name: "reconciliation-report.pdf", url: "#", size: "1.8 MB" }],
      },
    ],
    timeline: [
      {
        id: "ct-5-1",
        type: "created",
        title: "Contract created",
        description: "Fixed-price data pipeline modernization engagement.",
        timestamp: "2024-09-15T10:00:00Z",
        actor: "Notion Data Team",
      },
      {
        id: "ct-5-2",
        type: "signed",
        title: "Fully executed",
        description: "Contract signed. Kickoff scheduled Oct 1.",
        timestamp: "2024-09-25T14:00:00Z",
      },
      {
        id: "ct-5-3",
        type: "milestone",
        title: "Migration complete",
        description: "All pipelines migrated with 99.99% data integrity.",
        timestamp: "2025-02-25T17:00:00Z",
        actor: "Priya Sharma",
      },
      {
        id: "ct-5-4",
        type: "payment",
        title: "Completion bonus paid",
        description: "INV-NOT-2024-089 — $5,000 bonus issued.",
        timestamp: "2025-03-31T10:00:00Z",
      },
      {
        id: "ct-5-5",
        type: "completed",
        title: "Contract completed",
        description: "All deliverables accepted. Final payment processed.",
        timestamp: "2025-03-31T10:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Alex Kim",
        signerRole: "VP Engineering",
        signerEmail: "alex.kim@notion.so",
        signedAt: "2024-09-25T13:50:00Z",
        signatureData: "Alex Kim",
        ipAddress: "10.1.0.55",
      },
      {
        party: "freelancer",
        signerName: "Priya Sharma",
        signerRole: "Senior Data Engineer",
        signerEmail: "priya.s@talentforge.io",
        signedAt: "2024-09-25T14:00:00Z",
        signatureData: "Priya Sharma",
        ipAddress: "203.0.113.44",
      },
    ],
    payments: [
      {
        id: "payment-8",
        invoiceNumber: "INV-NOT-2024-061",
        milestoneTitle: "Pipeline Assessment",
        amount: 15000,
        fee: 750,
        netAmount: 14250,
        status: "completed",
        dueDate: "2024-11-20",
        paidAt: "2024-11-22T10:00:00Z",
        description: "Milestone 1: Pipeline Assessment",
      },
      {
        id: "payment-9",
        invoiceNumber: "INV-NOT-2024-078",
        milestoneTitle: "Modern Stack Migration",
        amount: 45000,
        fee: 2250,
        netAmount: 42750,
        status: "completed",
        dueDate: "2025-03-01",
        paidAt: "2025-03-03T10:00:00Z",
        description: "Milestone 2: Modern Stack Migration",
      },
      {
        id: "payment-10",
        invoiceNumber: "INV-NOT-2024-089",
        milestoneTitle: "Validation & Bonus",
        amount: 20000,
        fee: 1000,
        netAmount: 19000,
        status: "completed",
        dueDate: "2025-04-01",
        paidAt: "2025-03-31T10:00:00Z",
        description: "Milestone 3 + $5,000 completion bonus",
      },
    ],
  },
  "contract-6": {
    progress: 40,
    amountPaid: 26000,
    amountPending: 13000,
    amountProcessing: 0,
    milestones: [
      {
        id: "cm-6-1",
        title: "April — Security Audit",
        description: "Penetration test, OWASP review, and remediation plan.",
        dueDate: "2025-04-30",
        amount: 13000,
        status: "paid",
        completedAt: "2025-04-28T16:00:00Z",
        paymentId: "payment-11",
      },
      {
        id: "cm-6-2",
        title: "May — Compliance Review",
        description: "SOC 2 gap analysis and policy documentation updates.",
        dueDate: "2025-05-31",
        amount: 13000,
        status: "paid",
        completedAt: "2025-05-29T12:00:00Z",
        paymentId: "payment-12",
      },
      {
        id: "cm-6-3",
        title: "June — Remediation Sprint",
        description: "Fix critical findings and validate control effectiveness.",
        dueDate: "2025-06-30",
        amount: 13000,
        status: "in_progress",
      },
      {
        id: "cm-6-4",
        title: "July–September Retainer",
        description: "Ongoing advisory, incident response, and quarterly reviews.",
        dueDate: "2025-09-30",
        amount: 26000,
        status: "pending",
      },
    ],
    deliverables: [
      {
        id: "cd-6-1",
        title: "Penetration Test Report",
        description: "Full pentest findings with severity ratings and PoCs.",
        dueDate: "2025-04-25",
        status: "approved",
        milestoneId: "cm-6-1",
        submittedAt: "2025-04-22T10:00:00Z",
        approvedAt: "2025-04-26T09:00:00Z",
        attachments: [{ name: "pentest-report.pdf", url: "#", size: "6.7 MB" }],
      },
      {
        id: "cd-6-2",
        title: "SOC 2 Gap Analysis",
        description: "Control mapping with remediation timeline.",
        dueDate: "2025-05-25",
        status: "approved",
        milestoneId: "cm-6-2",
        submittedAt: "2025-05-22T14:00:00Z",
        approvedAt: "2025-05-27T11:00:00Z",
        attachments: [{ name: "soc2-gap-analysis.pdf", url: "#", size: "1.9 MB" }],
      },
      {
        id: "cd-6-3",
        title: "Remediation Tracker",
        description: "Live tracker for 23 open security findings.",
        dueDate: "2025-06-30",
        status: "in_progress",
        milestoneId: "cm-6-3",
      },
    ],
    timeline: [
      {
        id: "ct-6-1",
        type: "created",
        title: "Retainer contract created",
        description: "6-month security consulting retainer with Vercel.",
        timestamp: "2025-03-15T10:00:00Z",
        actor: "Vercel Security",
      },
      {
        id: "ct-6-2",
        type: "signed",
        title: "Fully executed",
        description: "Retainer begins April 1.",
        timestamp: "2025-03-25T09:00:00Z",
      },
      {
        id: "ct-6-3",
        type: "deliverable",
        title: "Pentest report delivered",
        description: "12 findings: 2 critical, 4 high, 6 medium.",
        timestamp: "2025-04-22T10:00:00Z",
        actor: "Yuki Tanaka",
      },
      {
        id: "ct-6-4",
        type: "payment",
        title: "May retainer paid",
        description: "INV-VER-2025-012 — $13,000 monthly retainer.",
        timestamp: "2025-06-01T10:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Malte Ubl",
        signerRole: "CTO",
        signerEmail: "malte@vercel.com",
        signedAt: "2025-03-25T08:55:00Z",
        signatureData: "Malte Ubl",
        ipAddress: "10.3.0.7",
      },
      {
        party: "freelancer",
        signerName: "Yuki Tanaka",
        signerRole: "Security Consultant",
        signerEmail: "yuki.t@talentforge.io",
        signedAt: "2025-03-25T09:00:00Z",
        signatureData: "Yuki Tanaka",
        ipAddress: "172.20.10.5",
      },
    ],
    payments: [
      {
        id: "payment-11",
        invoiceNumber: "INV-VER-2025-008",
        milestoneTitle: "April Retainer",
        amount: 13000,
        fee: 650,
        netAmount: 12350,
        status: "completed",
        dueDate: "2025-05-05",
        paidAt: "2025-05-06T10:00:00Z",
        description: "April 2025 — 40 hours @ retainer rate",
      },
      {
        id: "payment-12",
        invoiceNumber: "INV-VER-2025-012",
        milestoneTitle: "May Retainer",
        amount: 13000,
        fee: 650,
        netAmount: 12350,
        status: "completed",
        dueDate: "2025-06-05",
        paidAt: "2025-06-06T10:00:00Z",
        description: "May 2025 — 40 hours @ retainer rate",
      },
      {
        id: "pay-pending-4",
        invoiceNumber: "INV-VER-2025-016",
        milestoneTitle: "June Retainer",
        amount: 13000,
        fee: 650,
        netAmount: 12350,
        status: "pending",
        dueDate: "2025-07-05",
        description: "June 2025 retainer — due upon milestone completion",
      },
    ],
  },
  "contract-7": {
    progress: 0,
    amountPaid: 0,
    amountPending: 0,
    amountProcessing: 0,
    milestones: [
      {
        id: "cm-7-1",
        title: "Design System Audit",
        description: "Component inventory, accessibility audit, and gap analysis.",
        dueDate: "2025-09-15",
        amount: 18000,
        status: "pending",
      },
      {
        id: "cm-7-2",
        title: "Component Rebuild",
        description: "Rebuild core components with tokens, variants, and docs.",
        dueDate: "2025-11-30",
        amount: 36000,
        status: "pending",
      },
      {
        id: "cm-7-3",
        title: "Rollout & Training",
        description: "Migration guide, workshops, and adoption metrics dashboard.",
        dueDate: "2025-12-31",
        amount: 18000,
        status: "pending",
      },
    ],
    deliverables: [
      {
        id: "cd-7-1",
        title: "Audit Report",
        description: "Findings from 340+ component review.",
        dueDate: "2025-09-10",
        status: "not_started",
        milestoneId: "cm-7-1",
      },
    ],
    timeline: [
      {
        id: "ct-7-1",
        type: "created",
        title: "Draft contract created",
        description: "Design system overhaul proposal for Figma internal tools.",
        timestamp: "2025-06-10T10:00:00Z",
        actor: "Figma Design Ops",
      },
      {
        id: "ct-7-2",
        type: "note",
        title: "Internal review",
        description: "Legal reviewing IP and scope terms before sending for signature.",
        timestamp: "2025-06-12T14:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Dylan Field",
        signerRole: "CEO",
        signerEmail: "dylan@figma.com",
      },
      {
        party: "freelancer",
        signerName: "Elena Vasquez",
        signerRole: "Principal Product Designer",
        signerEmail: "elena.v@talentforge.io",
      },
    ],
    payments: [],
  },
  "contract-8": {
    progress: 100,
    amountPaid: 42000,
    amountPending: 0,
    amountProcessing: 0,
    milestones: [
      {
        id: "cm-8-1",
        title: "Performance Baseline",
        description: "Lighthouse audits, bundle analysis, and optimization roadmap.",
        dueDate: "2025-01-31",
        amount: 9500,
        status: "paid",
        completedAt: "2025-01-28T12:00:00Z",
        paymentId: "payment-13",
      },
      {
        id: "cm-8-2",
        title: "Bundle Optimization",
        description: "Code splitting, tree shaking, and lazy loading implementation.",
        dueDate: "2025-03-15",
        amount: 14000,
        status: "paid",
        completedAt: "2025-03-12T16:00:00Z",
        paymentId: "payment-14",
      },
      {
        id: "cm-8-3",
        title: "Core Web Vitals",
        description: "LCP, FID, CLS improvements across merchant dashboard flows.",
        dueDate: "2025-04-30",
        amount: 18500,
        status: "paid",
        completedAt: "2025-04-28T10:00:00Z",
        paymentId: "payment-15",
      },
    ],
    deliverables: [
      {
        id: "cd-8-1",
        title: "Performance Audit Report",
        description: "Baseline metrics with prioritized optimization targets.",
        dueDate: "2025-01-25",
        status: "approved",
        milestoneId: "cm-8-1",
        submittedAt: "2025-01-22T09:00:00Z",
        approvedAt: "2025-01-24T15:00:00Z",
        attachments: [{ name: "perf-audit-q1.pdf", url: "#", size: "2.1 MB" }],
      },
      {
        id: "cd-8-2",
        title: "Webpack Bundle Report",
        description: "Before/after bundle size comparison (-42% main chunk).",
        dueDate: "2025-03-10",
        status: "approved",
        milestoneId: "cm-8-2",
        submittedAt: "2025-03-08T11:00:00Z",
        approvedAt: "2025-03-11T09:00:00Z",
        attachments: [{ name: "bundle-analysis.html", url: "#", size: "340 KB" }],
      },
      {
        id: "cd-8-3",
        title: "Final Performance Scorecard",
        description: "Lighthouse 97, TTI 1.8s on 3G, CLS 0.04.",
        dueDate: "2025-04-25",
        status: "approved",
        milestoneId: "cm-8-3",
        submittedAt: "2025-04-22T10:00:00Z",
        approvedAt: "2025-04-28T10:00:00Z",
        attachments: [{ name: "scorecard-final.pdf", url: "#", size: "890 KB" }],
      },
    ],
    timeline: [
      {
        id: "ct-8-1",
        type: "created",
        title: "Contract created",
        description: "Hourly engagement for merchant dashboard performance.",
        timestamp: "2024-12-15T10:00:00Z",
        actor: "Sarah Chen",
      },
      {
        id: "ct-8-2",
        type: "signed",
        title: "Fully executed",
        description: "Contract active Jan 1 – Apr 30.",
        timestamp: "2024-12-20T11:00:00Z",
      },
      {
        id: "ct-8-3",
        type: "milestone",
        title: "Bundle size reduced 42%",
        description: "Main chunk from 890KB to 516KB gzip.",
        timestamp: "2025-03-12T16:00:00Z",
        actor: "Nina Kowalski",
      },
      {
        id: "ct-8-4",
        type: "completed",
        title: "Contract completed",
        description: "All performance targets met. Final invoice paid.",
        timestamp: "2025-04-30T17:00:00Z",
      },
    ],
    signatures: [
      {
        party: "company",
        signerName: "Sarah Chen",
        signerRole: "Engineering Manager",
        signerEmail: "sarah.chen@stripe.com",
        signedAt: "2024-12-20T10:50:00Z",
        signatureData: "Sarah Chen",
        ipAddress: "192.168.1.42",
      },
      {
        party: "freelancer",
        signerName: "Nina Kowalski",
        signerRole: "Frontend Performance Engineer",
        signerEmail: "nina.k@talentforge.io",
        signedAt: "2024-12-20T11:00:00Z",
        signatureData: "Nina Kowalski",
        ipAddress: "10.0.0.102",
      },
    ],
    payments: [
      {
        id: "payment-13",
        invoiceNumber: "INV-2024-0198",
        milestoneTitle: "Performance Baseline",
        amount: 9500,
        fee: 475,
        netAmount: 9025,
        status: "completed",
        dueDate: "2025-02-05",
        paidAt: "2025-02-06T10:00:00Z",
        description: "50 billable hours @ $190/hr",
      },
      {
        id: "payment-14",
        invoiceNumber: "INV-2025-0024",
        milestoneTitle: "Bundle Optimization",
        amount: 14000,
        fee: 700,
        netAmount: 13300,
        status: "completed",
        dueDate: "2025-03-20",
        paidAt: "2025-03-21T10:00:00Z",
        description: "74 billable hours @ $190/hr",
      },
      {
        id: "payment-15",
        invoiceNumber: "INV-2025-0067",
        milestoneTitle: "Core Web Vitals",
        amount: 18500,
        fee: 925,
        netAmount: 17575,
        status: "completed",
        dueDate: "2025-05-05",
        paidAt: "2025-05-06T10:00:00Z",
        description: "97 billable hours @ $190/hr — final invoice",
      },
    ],
  },
};

/** Runtime signature/timeline updates from signContract (persists across refetches) */
const signatureUpdates: Record<
  string,
  Partial<
    Record<
      "company" | "freelancer",
      Pick<ContractSignature, "signedAt" | "signatureData" | "ipAddress">
    >
  >
> = {};

const timelineAdditions: Record<string, ContractTimelineEvent[]> = {};

export function applySignatureUpdate(
  contractId: string,
  party: "company" | "freelancer",
  update: Pick<ContractSignature, "signedAt" | "signatureData" | "ipAddress">,
  timelineEvent: ContractTimelineEvent
) {
  if (!signatureUpdates[contractId]) signatureUpdates[contractId] = {};
  signatureUpdates[contractId][party] = update;
  if (!timelineAdditions[contractId]) timelineAdditions[contractId] = [];
  timelineAdditions[contractId].unshift(timelineEvent);
}

function mergeSignatureUpdates(
  contractId: string,
  signatures: ContractSignature[]
): ContractSignature[] {
  const updates = signatureUpdates[contractId];
  if (!updates) return signatures;

  return signatures.map((sig) => {
    const update = updates[sig.party];
    if (!update) return sig;
    return { ...sig, ...update };
  });
}

function mergeTimelineAdditions(
  contractId: string,
  timeline: ContractTimelineEvent[]
): ContractTimelineEvent[] {
  const additions = timelineAdditions[contractId];
  if (!additions?.length) return timeline;
  return [...additions, ...timeline];
}

function buildDefaultExtras(contractId: string): DetailExtras {
  return {
    progress: 30,
    amountPaid: 0,
    amountPending: 0,
    amountProcessing: 0,
    milestones: [],
    deliverables: [],
    timeline: [
      {
        id: `ct-${contractId}-1`,
        type: "created",
        title: "Contract created",
        description: "Contract record created in TalentForge.",
        timestamp: new Date().toISOString(),
      },
    ],
    signatures: [],
    payments: [],
  };
}

export function hasRichContractDetail(contractId: string): boolean {
  return contractId in contractDetailExtras;
}

export function getContractDetailExtras(contractId: string): DetailExtras {
  return contractDetailExtras[contractId] ?? buildDefaultExtras(contractId);
}

export function buildContractDetail(
  contract: import("@/types").Contract
): ContractDetail {
  const extras = getContractDetailExtras(contract.id);
  return {
    ...contract,
    ...extras,
    signatures: mergeSignatureUpdates(contract.id, extras.signatures),
    timeline: mergeTimelineAdditions(contract.id, extras.timeline),
  };
}

/** Generate default extras for contracts without explicit detail data */
export function enrichContractWithDefaults(
  contract: import("@/types").Contract
): ContractDetail {
  if (contractDetailExtras[contract.id]) {
    return buildContractDetail(contract);
  }

  const progress =
    contract.status === "completed"
      ? 100
      : contract.status === "draft"
        ? 0
        : contract.status === "pending"
          ? 5
          : 35;

  const milestones: ContractMilestone[] = contract.terms.slice(0, 2).map(
    (term, i) => ({
      id: `cm-${contract.id}-${i}`,
      title: term.title,
      description: term.description,
      dueDate: contract.endDate,
      amount: Math.round(contract.amount / 2),
      status: contract.status === "completed" ? "paid" : i === 0 ? "approved" : "pending",
      completedAt:
        contract.status === "completed" || i === 0
          ? contract.updatedAt
          : undefined,
    })
  );

  const signatures: ContractSignature[] = [
    {
      party: "company",
      signerName: contract.companyName + " Rep",
      signerRole: "Authorized Signatory",
      signerEmail: `contracts@${contract.companyName.toLowerCase().replace(/\s/g, "")}.com`,
      signedAt: contract.signedByCompany ? contract.createdAt : undefined,
      signatureData: contract.signedByCompany ? "Authorized Signatory" : undefined,
    },
    {
      party: "freelancer",
      signerName: contract.freelancerName,
      signerRole: "Contractor",
      signerEmail: `${contract.freelancerName.toLowerCase().replace(/\s/g, ".")}@talentforge.io`,
      signedAt: contract.signedByFreelancer ? contract.updatedAt : undefined,
      signatureData: contract.signedByFreelancer ? contract.freelancerName : undefined,
    },
  ];

  const timeline: ContractTimelineEvent[] = [
    {
      id: `ct-${contract.id}-created`,
      type: "created",
      title: "Contract created",
      description: contract.description.slice(0, 80) + "...",
      timestamp: contract.createdAt,
    },
  ];

  if (contract.signedByCompany || contract.signedByFreelancer) {
    timeline.push({
      id: `ct-${contract.id}-signed`,
      type: "signed",
      title: contract.signedByCompany && contract.signedByFreelancer
        ? "Fully executed"
        : "Partially signed",
      description: "Contract signature progress updated.",
      timestamp: contract.updatedAt,
    });
  }

  if (contract.status === "completed") {
    timeline.push({
      id: `ct-${contract.id}-done`,
      type: "completed",
      title: "Contract completed",
      description: "All milestones delivered and final payment issued.",
      timestamp: contract.updatedAt,
    });
  }

  return {
    ...contract,
    progress,
    amountPaid: contract.status === "completed" ? contract.amount : Math.round(contract.amount * 0.4),
    amountPending: contract.status === "active" ? Math.round(contract.amount * 0.3) : 0,
    amountProcessing: 0,
    milestones,
    deliverables: [],
    timeline: mergeTimelineAdditions(contract.id, timeline),
    signatures: mergeSignatureUpdates(contract.id, signatures),
    payments: [],
  };
}
