export const SERVICES = [
  {
    slug: "channel-engineering",
    title: "Channel Engineering",
    blurb: "Ship web/mobile features safely with CI/CD & experiments.",
    shortDescription: "Ship web/mobile features safely with CI/CD & experiments.",
    problem: "Development teams struggle with slow release cycles and risky deployments. Manual processes lead to bugs in production and fearful releases. Without proper CI/CD pipelines, teams waste time on repetitive tasks instead of building features.",
    approach: "We implement comprehensive CI/CD pipelines with automated testing, staged rollouts, and feature flags. Our approach includes setting up continuous integration with automated builds and tests, progressive deployment strategies, and real-time monitoring to catch issues early.",
    outcomes: "Teams ship features 5x faster with 90% fewer production incidents. Developers gain confidence with automated safety nets. Organizations see reduced downtime, faster time-to-market, and happier engineering teams who can focus on innovation rather than firefighting."
  },
  {
    slug: "integration-data",
    title: "Integration & Data Pipelines",
    blurb: "Consolidate data; automate reporting to BI.",
    shortDescription: "Consolidate data; automate reporting to BI.",
    problem: "Organizations struggle with data silos across multiple systems. Manual data processing creates delays and errors. Business intelligence tools lack real-time data, leading to decisions based on outdated information.",
    approach: "We design and build robust data pipelines that connect disparate systems. Our solutions include ETL/ELT processes, real-time streaming architectures, and automated data quality checks. We ensure data flows seamlessly from source systems to analytics platforms.",
    outcomes: "Decision makers get real-time insights instead of weekly reports. Data accuracy improves by 95% through automated validation. Teams save 20+ hours weekly on manual data processing, enabling focus on strategic analysis and business growth."
  },
  {
    slug: "modernization",
    title: "Legacy Modernization",
    blurb: "Refactor or rebuild for security, scale, cost control.",
    shortDescription: "Refactor or rebuild for security, scale, cost control.",
    problem: "Legacy systems become security vulnerabilities and maintenance nightmares. Outdated technology stacks limit business agility. High operational costs and inability to scale hamper growth while technical debt accumulates exponentially.",
    approach: "We assess legacy systems holistically and create phased modernization roadmaps. Our approach balances risk with business continuity through strangler fig patterns, API-first architectures, and gradual migration strategies that maintain system availability.",
    outcomes: "Infrastructure costs drop by 40-60% through cloud optimization. Security posture improves with modern authentication and encryption. Development velocity increases 3x as teams work with modern tooling and cleaner codebases."
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    blurb: "Elastic squads and tech leads to accelerate delivery.",
    shortDescription: "Elastic squads and tech leads to accelerate delivery.",
    problem: "Projects stall due to missing expertise or insufficient capacity. Hiring full-time specialists is expensive and time-consuming. Teams need temporary scaling for critical initiatives without long-term commitments.",
    approach: "We provide experienced engineers who integrate seamlessly with your teams. Our professionals bring deep expertise in specific technologies while adapting to your processes. We scale up or down based on project needs, ensuring optimal resource allocation.",
    outcomes: "Projects accelerate by 2-3x with expert reinforcement. Knowledge transfer upskills existing teams. Organizations maintain flexibility to scale resources based on demand while accessing specialized skills exactly when needed."
  },
  {
    slug: "techops-sre",
    title: "TechOps & SRE",
    blurb: "Observability, SLOs, MTTR reduction, sane on-call.",
    shortDescription: "Observability, SLOs, MTTR reduction, sane on-call.",
    problem: "Systems fail without warning, causing revenue loss and reputation damage. Teams fight fires reactively without understanding root causes. On-call rotations lead to burnout while incidents repeat due to lack of systematic improvement.",
    approach: "We implement comprehensive observability with metrics, logs, and traces. Our SRE practices include defining SLIs/SLOs, automating incident response, and creating blameless postmortem culture. We establish sustainable on-call processes that prevent burnout.",
    outcomes: "Mean time to recovery drops by 80% through better observability. Incident frequency reduces by 60% via proactive monitoring. Engineers sleep better with automated escalations and clear runbooks, improving retention and morale."
  },
  {
    slug: "customer-success",
    title: "Customer Success",
    blurb: "Runbooks, SLAs, proactive issue closure for uptime.",
    shortDescription: "Runbooks, SLAs, proactive issue closure for uptime.",
    problem: "Support teams struggle with inconsistent responses and slow resolution times. Customer satisfaction drops due to repeated issues. Without proper processes, valuable engineering time gets consumed by operational tasks.",
    approach: "We build comprehensive runbooks and automated workflows for common issues. Our approach includes establishing clear SLAs, implementing proactive monitoring, and creating self-service resources that empower customers while reducing support load.",
    outcomes: "Customer satisfaction scores increase by 35% through faster resolution. Support ticket volume drops by 50% via proactive issue prevention. Engineering teams reclaim 15+ hours weekly by eliminating repetitive support tasks."
  }
];

export type Service = typeof SERVICES[0];