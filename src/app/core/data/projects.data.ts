export interface Project {
  id: string;
  title: string;
  role: string;
  status: 'Live' | 'Private' | 'Case Study';
  shortProblem: string;
  problem: string[];
  solution: string[];
  frontendIntegration?: string[];
  adminPanel?: string[];
  impact: string[];
  lessons?: string[];
  techStack: string[];
  visualType?: 'architecture' | 'ui' | 'code';
  visualCaption?: string;
  link?: { text: string; url: string };
  isCaseStudy?: boolean;
}

export const PROJECTS: Project[] = [
  
  // 1. Rogers Telecom
  {
    id: 'rogers-telecom-platform',
    title: 'Rogers Telecom Platform (Iron Logic)',
    role: 'Senior Frontend Engineer (Team Contributor, 1 year ongoing)',
    status: 'Live',
    shortProblem: 'Build and maintain scalable, production-grade UI for major Canadian telecom\'s subscriber portal.',
    problem: [
      'The telecom client required a scalable and reliable consumer platform capable of supporting frequent feature releases while maintaining a consistent user experience across multiple applications.'
    ],
    solution: [
      'Developed Angular components from Figma designs for an enterprise telecom consumer platform.',
      'Integrated REST APIs and CMS systems across multiple frontend applications within an Nx monorepo architecture.',
      'Supported production deployments by validating UI changes with QA and resolving frontend issues during release cycles.',
      'Investigated and resolved Akamai CDN delivery issues while improving frontend reliability and supporting troubleshooting efforts.',
      'Collaborated with backend developers and cross-functional teams on API integrations, requirements, and code quality improvements.'
    ],
    impact: [
      'Helped deliver enterprise-scale Angular applications with reliable production releases and consistent user experiences.',
      'Improved development efficiency through reusable frontend components and monorepo-based project organization.',
      'Supported smooth collaboration between frontend, backend, QA, and product teams throughout the development lifecycle.'
    ],
    techStack: ['Angular', 'TypeScript', 'Nx monorepo', 'Tailwind CSS', 'REST APIs'],
    // //visualType: 'ui',
    visualCaption: 'Subscriber Portal Component Architecture'
  },

// 2. HIPAA Platform
  {
    id: 'hipaa-compliant-platform',
    title: 'HIPAA-Compliant Healthcare Platform (canairy.co)',
    role: 'Backend Engineer (3-month contract)',
    status: 'Private',
    shortProblem: 'Build a secure, HIPAA-compliant medical data processing system with encrypted-at-rest storage and AI insights.',
    problem: [
      'The client needed a highly secure, HIPAA-compliant medical data processing system capable of handling sensitive patient telemetry and extracting AI-powered insights.',
      'Data needed to be encrypted at rest and in transit, with strict audit logging for all access.'
    ],
    solution: [
      'Architected a serverless microservices ecosystem on AWS Lambda to ensure scalability and isolation.',
      'Implemented PostgreSQL (RDS) with KMS-managed encryption-at-rest and strict IAM policies.',
      'Developed a robust JWT-based authentication layer combined with immutable audit logging for all API interactions.',
      'Integrated AWS Bedrock to generate HIPAA-compliant AI insights without exposing PII to public LLM models.'
    ],
    impact: [
      'Successfully enabled healthcare clients to process and analyze patient data completely compliantly.',
      'Passed rigorous third-party security audits prior to launch.'
    ],
    techStack: ['Java Spring Boot', 'AWS', 'AWS Bedrock', 'PostgreSQL', 'Docker', 'REST APIs'],
    //visualType: 'architecture',
    visualCaption: 'Lambda -> RDS -> Bedrock Integration (Abstracted)'
  },
  
  // 3. Fazeal Monolith to Microservices
  {
    id: 'fazeal-social-media',
    title: 'Fazeal - Social Media Platform (Refactor)',
    role: 'Full-Stack Engineer (Backend-focused Architect)',
    status: 'Private',
    shortProblem: 'Monolithic architecture hit scalability limits with millions of daily interactions; API over-fetching bogged down mobile clients.',
    problem: [
      'The monolithic architecture hit scalability limits with millions of daily social interactions.',
      'Tight coupling prevented independent team iteration.',
      'API over-fetching and under-fetching created massive inefficiencies for mobile clients.',
      'Social graph queries (followers, feed generation) were becoming a major database bottleneck.'
    ],
    solution: [
      'Phase 1 (Microservices): Decomposed the monolith into domain-driven services (User, Post, Feed, Notification).',
      'Implemented service-to-service communication via REST and async messaging (RabbitMQ/Kafka).',
      'Phase 2 (GraphQL): Deployed a federated GraphQL schema across microservices using Apollo Federation.',
      'Mobile clients could now query only required fields, eliminating N+1 requests and over-fetching.'
    ],
    frontendIntegration: [
      'Angular SPA consuming GraphQL API via Apollo Client.',
      'Reactive forms for real-time user interactions.',
      'Apollo Client caching layer reduced redundant network queries.'
    ],
    impact: [
      'API response times improved by 60% after breaking up the monolith.',
      'Mobile data usage reduced by 40% due to GraphQL optimizations.',
      'Enabled parallel team iteration and scaled to support complex social graph queries efficiently.'
    ],
    lessons: [
      'Monolith-to-microservices migration introduces complexity (distributed tracing, service discovery).',
      'GraphQL shines for mobile platforms (bandwidth optimization).',
      'Domain-driven design is critical to identify correct service boundaries.'
    ],
    techStack: ['Java Spring Boot', 'GraphQL', 'Microservices', 'REST APIs', 'RabbitMQ', 'Angular', 'Docker', 'PostgreSQL'],
    //visualType: 'architecture',
    visualCaption: 'Federated GraphQL Architecture across Microservices'
  },

  // 4. business.fazeal.com
  {
    id: 'business-fazeal',
    title: 'business.fazeal.com - Creator Portal',
    role: 'Full-Stack Engineer (Backend + Frontend)',
    status: 'Private',
    shortProblem: 'Consumer platform needed business/monetization features with complex financial logic separated from the consumer app.',
    problem: [
      'The consumer Fazeal platform needed distinct business/monetization features.',
      'Creators required an earnings dashboard, payment management, and granular analytics.',
      'Complex business logic (revenue sharing, payout rules, tax handling) needed strict separation from the consumer platform.'
    ],
    solution: [
      'Backend: Developed a dedicated Java Spring Boot microservice for business operations.',
      'Integrated payment processing (Stripe, PayPal, local gateways) with PCI compliance considerations.',
      'Built a monetization rules engine for variable revenue share percentages and payout thresholds.',
      'Frontend: Built a custom Angular admin dashboard for creators featuring a real-time earnings dashboard with daily/weekly/monthly breakdowns.',
      'Implemented a real-time data sync of creator metrics from the consumer platform via Webhooks.'
    ],
    impact: [
      'Enabled creators to monetize on the platform, acting as the primary business model enabler.',
      'Reduced manual payment processing and accounting overhead significantly.',
      'Provided creators with transparent, self-service analytics which improved trust and platform retention.'
    ],
    techStack: ['Java Spring Boot', 'Angular', 'PostgreSQL', 'REST APIs', 'Payment Integration', 'Stripe/PayPal', 'CMS / Admin Panels'],
    //visualType: 'ui',
    visualCaption: 'Creator Earnings & Analytics Dashboard Architecture'
  },

  // 5. Kraft Construction
  {
    id: 'kraft-construction',
    title: 'Kraft Construction Co. - Website & CMS',
    role: 'Full-Stack Developer',
    status: 'Live',
    shortProblem: 'Construction company needed a professional, easily updatable online presence to attract leads.',
    problem: [
      'A local construction company needed a professional online presence to attract leads.',
      'The owner (non-technical) needed the ability to update site content, project galleries, and pricing without developer involvement.',
      'Dynamic portfolio showcase for past projects with before/after galleries was required.'
    ],
    solution: [
      'Frontend: Built a responsive Angular website optimized for construction clientele with image galleries, service pages, and real-time contact form validation. Designed mobile-first, as construction clients often browse on job sites.',
      'Backend: Developed a Java Spring Boot REST API serving frontend content.',
      'Custom CMS: Created a robust backend for page content creation, media asset management, and contact form submission handling.'
    ],
    adminPanel: [
      'Custom Angular dashboard for the business owner.',
      'Drag-and-drop image gallery management (no code needed).',
      'Rich text editor for page content.',
      'Project creation, editing, and scheduling.',
      'Contact form submissions dashboard with filtering.',
      'Media asset library with upload, resize, and tagging.'
    ],
    impact: [
      'Owner can independently update website content with zero developer dependency.',
      'Professional online presence increased lead generation significantly.',
      'Saved owner time and maintenance costs long-term.'
    ],
    techStack: ['Java Spring Boot', 'Angular', 'PostgreSQL', 'Image Optimization', 'REST APIs', 'CMS / Admin Panels'],
    //visualType: 'ui',
    visualCaption: 'Kraft Construction Public Site & Admin Dashboard',
    link: { text: 'View Live Site', url: 'https://www.kraftconstructionco.com/home' }
  },

  // 6. ZATCA Inventory
  {
    id: 'zatca-inventory-system',
    title: 'ZATCA-Integrated Inventory System',
    role: 'Full-Stack Architect (Backend-led)',
    status: 'Private',
    shortProblem: 'Build a ZATCA-compliant e-invoicing system for enterprise clients in Saudi Arabia and Qatar.',
    problem: [
      'Enterprise clients in the Gulf region needed a robust inventory and e-invoicing system that fully complied with Saudi Arabia\'s rigorous ZATCA Phase 2 regulations, including cryptographic signing and real-time clearance.'
    ],
    solution: [
      'Architected a Node.js backend for ZATCA certificate handling and invoice submission workflows.',
      'Designed a MySQL relational database for the invoice ledger, audit trails, and compliance history.',
      'Integrated the official ZATCA SDK for PKI signing and regulatory certificate management.',
      'Designed RESTful APIs enabling enterprise client integration and third-party adoption.',
      'Utilized Docker containerization for consistent deployment across various client environments.'
    ],
    impact: [
      'Enabled immediate regulatory compliance for several enterprise clients in the Gulf region.',
      'Simplified complex certificate and signing workflows, supporting multi-client invoice processing at massive scale.'
    ],
    lessons: [
      'Deepened expertise in strict regulatory API integrations and cryptographic compliance requirements.',
      'Database design for audit requirements and multi-tenancy patterns.'
    ],
    techStack: ['Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Docker', 'ZATCA SDK'],
    //visualType: 'architecture',
    visualCaption: 'E-Invoicing Data Flow and PKI Signing Process'
  },

  // 7. Idempotency Case Study
  {
    id: 'idempotency-distributed-systems',
    title: 'Implementing Idempotency in High-Throughput Inventory System',
    role: 'Backend Engineer',
    status: 'Case Study',
    shortProblem: 'Duplicate API requests (network retries) were creating duplicate orders; standard REST endpoints were not idempotent.',
    problem: [
      'In a high-transaction inventory system, duplicate API requests (from network retries, mobile connectivity issues) were creating duplicate orders and causing customer confusion.',
      'Standard REST endpoints were not idempotent—the same request could produce different results.'
    ],
    solution: [
      'Implemented the Idempotency Key pattern: Clients send a unique idempotency-key header (UUID) on POST requests.',
      'Backend checks the Redis cache: if the key exists, it returns the cached response immediately.',
      'If the key is new: it processes the order, stores the result in cache with a 24-hour TTL, and executes the database transaction.',
      'The database enforces a uniqueness constraint on the idempotency_id column as defense-in-depth against race conditions.'
    ],
    impact: [
      'Eliminated duplicate order issues from network retries and mobile disconnections.',
      'Improved reliability for low-bandwidth mobile clients with intermittent connectivity.',
      'Reduced customer support tickets related to "ghost orders".',
      'The Idempotency pattern was subsequently adopted across the team for all financial transactions.'
    ],
    lessons: [
      'In distributed systems, idempotency is not optional—it is a reliability requirement.',
      'Shared state (cache + database) is essential for preventing duplicate processing.'
    ],
    techStack: ['Java Spring Boot', 'Redis', 'PostgreSQL', 'Distributed Systems Patterns', 'REST APIs'],
    //visualType: 'architecture',
    visualCaption: 'Request Flow: Redis Caching Layer and Database Constraints',
    isCaseStudy: true
  },

  // 8. OOM Debugging
  {
    id: 'java-oom-debugging',
    title: 'Production Debugging: Java OutOfMemoryError',
    role: 'Backend Engineer',
    status: 'Case Study',
    shortProblem: 'A mission-critical production Tomcat server crashed unexpectedly with a severe OutOfMemoryError.',
    problem: [
      'A mission-critical production Tomcat server crashed unexpectedly with a severe java.lang.OutOfMemoryError, causing temporary service outages.'
    ],
    solution: [
      'Initiated immediate investigation by pulling a heap dump and analyzing it using Eclipse Memory Analyzer (MAT).',
      'Identified a massive memory leak located within the caching layer, specifically caused by an unbounded HashMap holding onto stale object references.',
      'Cross-referenced GC (Garbage Collection) logs which confirmed the Old Generation space was filling up continuously.',
      'Traced the root cause to a third-party library that failed to release cached objects after session termination.',
      'Re-engineered the caching mechanism by replacing the unbounded map with Caffeine Cache, implementing strict size-based and time-based eviction policies.'
    ],
    impact: [
      'System stability fully restored. Zero production memory incidents for 6+ months following the patch.'
    ],
    lessons: [
      'Advanced JVM memory management, heap dump analysis, GC tuning, and proactive production monitoring.'
    ],
    techStack: ['Java Spring Boot', 'Eclipse MAT', 'JVM Tuning', 'Prometheus'],
    isCaseStudy: true
  }
];
