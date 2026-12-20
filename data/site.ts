export const profile = {
  name: 'Anubhav Gupta',
  role: 'Software Development Engineer | Backend Engineer',
  email: 'agwss382512@gmail.com',
  github: 'https://github.com/sleektown',
  linkedin: 'https://www.linkedin.com/in/anubhav-gupta-ag/',
  summary: 'I design and build scalable APIs, event-driven microservices, distributed systems, and cloud-native applications.',
};

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  overview: string;
  problem: string;
  approach: string;
  contributions: string[];
  outcome: string;
  stack: string[];
  flow: string[];
  sections?: { id: string; title: string; summary: string; challenge: string; workflow: string; ownership: string; impact: string }[];
};

export const projects: Project[] = [
  {
    slug: 'one-click-migration-tool', title: 'One-Click Migration Tool', eyebrow: 'Enterprise migration',
    summary: 'Automated environment provisioning and migration workflows for enterprise onboarding.',
    overview: 'An enterprise migration and environment-provisioning solution spanning onboarding, configuration orchestration, database setup, data migration, and post-deployment verification.',
    problem: 'Enterprise onboarding requires coordinated setup and migration across multiple steps and systems.',
    approach: 'Bring the provisioning and migration steps into one coordinated workflow. The diagram below illustrates the workflow conceptually; it does not describe private infrastructure.',
    contributions: ['Developed backend functionality for the migration solution.', 'Worked on configuration, database setup, migration, and verification workflows.'],
    outcome: 'Streamlined the onboarding and migration workflow. No unpublished performance figures are shown.',
    stack: ['Python', '.NET Core', 'PostgreSQL', 'SQL Server', 'Docker', 'Kafka', 'HashiCorp Vault'],
    flow: ['Source environment', 'Orchestration', 'Data migration', 'Verification'],
  },
  {
    slug: 'iot-telemetry-command-platform', title: 'IoT Telemetry and Command Platform', eyebrow: 'Event-driven systems',
    summary: 'Distributed backend services for telemetry ingestion and remote device commands.',
    overview: 'A distributed backend platform supporting telemetry ingestion, remote device command execution, asynchronous processing, and operational workflows.',
    problem: 'Device telemetry and command requests need reliable backend processing across asynchronous workflows.',
    approach: 'Use backend services and messaging to connect ingestion, processing, and command handling. The diagram is illustrative.',
    contributions: ['Developed telemetry and command-processing services.', 'Implemented event-driven backend workflows.'],
    outcome: 'Supported operational telemetry and remote-command workflows. Private operational metrics are omitted.',
    stack: ['C#', '.NET Core', 'PostgreSQL', 'SQL Server', 'Kafka', 'RabbitMQ', 'Redis'],
    flow: ['Devices', 'Telemetry service', 'Messaging', 'Command service'],
  },
  {
    slug: 'event-driven-integration-workflows', title: 'Event-Driven Integration Workflows', eyebrow: 'Production backend systems',
    summary: 'Owning connected workflows for meter commands, data processing, status delivery, and SLA recovery.',
    overview: 'I own key backend workflows across command intake, bulk operations, meter-data processing, status delivery, and data-gap recovery. My work spans feature design and delivery, reliability improvements, and resolving production issues across these connected workflows.',
    problem: 'Meter operations cross API, messaging, device, validation, and persistence boundaries. Requests need to be accepted reliably, data needs to be validated before storage, and clients need timely status updates. Missing readings and repetitive command entry add operational work.',
    approach: 'Keep request intake, asynchronous processing, validation, status delivery, and recovery as clear responsibilities. The sections below explain each workflow and the engineering work behind it. The diagram is conceptual and does not describe private infrastructure.',
    contributions: ['Own backend workflows and deliver features across command requests, bulk operations, meter-data processing, status delivery, and data-gap recovery.', 'Resolve production issues across API, messaging, processing, and persistence boundaries.', 'Improve automation and reliability to reduce manual intervention and support SLA outcomes.'],
    outcome: 'These workflow improvements contributed to up to 99.9% meter-data SLA compliance and reduced manual meter-data validation by up to 98%. These are service outcomes, not claims of sole authorship.',
    stack: ['C#', '.NET Core', 'PostgreSQL', 'Kafka', 'RabbitMQ', 'Redis', 'REST APIs'],
    flow: ['Request intake', 'Asynchronous work', 'Data validation', 'Status & recovery'],
    sections: [
      { id: 'command-request-intake', title: 'Command Request Intake', summary: 'A clear API entry point for meter commands.', challenge: 'Command requests need a consistent way into the platform before they can be validated, queued, and processed.', workflow: 'API endpoints accept requests to add commands to meters and pass them into backend processing. This keeps the client-facing request path separate from device execution and its asynchronous result.', ownership: 'I own feature work and issue resolution around command request workflows, including changes that keep the API path aligned with downstream processing.', impact: 'Clients can initiate meter commands through defined endpoints while the rest of the platform handles execution and status asynchronously.' },
      { id: 'commands-at-scale', title: 'Commands at Scale', summary: 'One operation for commands across multiple meters.', challenge: 'Adding requests meter by meter creates repetitive manual work, especially when a job contains many meters or different command types.', workflow: 'Bulk processing accepts a group of meters and supports adding the same or different command requests in one operation. Work is divided into manageable batches for asynchronous processing.', ownership: 'I deliver and maintain features in the bulk-command workflow, including fixes that make large command operations easier to run reliably.', impact: 'Operators avoid adding each command to each meter individually, reducing repetitive intervention.' },
      { id: 'meter-data-processing', title: 'Meter Data Processing', summary: 'Ingest, validate, and persist incoming readings.', challenge: 'Meter data arrives through gateways and, for TCP meters, directly. Incoming payloads need processing and proper validation before they are saved.', workflow: 'The ingestion path consumes incoming meter data, processes the payload, checks it against the required context, and stores valid data in the database.', ownership: 'I own features and production fixes in the data-processing workflow, with a focus on making validation dependable and reducing manual follow-up.', impact: 'Automated processing and validation reduced manual meter-data validation by up to 98%.' },
      { id: 'request-status-delivery', title: 'Request Status Delivery', summary: 'Keep clients informed after a command request.', challenge: 'An accepted command request does not immediately reveal its final outcome. Clients need status updates within the relevant SLA period.', workflow: 'As command states change, the platform prepares response information and sends status updates to client callback URLs.', ownership: 'I maintain and extend status-delivery workflows and resolve issues that affect timely, accurate feedback to clients.', impact: 'Clients can track the status of their requests through callbacks rather than relying on manual status checks.' },
      { id: 'data-gap-recovery', title: 'Data Gap Recovery', summary: 'Identify missing readings and initiate follow-up work.', challenge: 'Missing meter readings can affect data completeness and SLA performance when they are not detected and addressed in time.', workflow: 'The recovery path evaluates expected reading periods, identifies gaps, and schedules follow-up requests with retry rules where needed.', ownership: 'I own improvements and production fixes in the gap-recovery workflow that help close missing-data cases and reduce manual intervention.', impact: 'This workflow helped the team achieve up to 99.9% meter-data SLA compliance.' },
    ],
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['C#', 'Python', 'SQL', 'C++'] },
  { title: 'Backend development', items: ['.NET Core', 'ASP.NET Core', 'Entity Framework Core', 'FastAPI', 'REST APIs', 'OpenAPI'] },
  { title: 'Messaging & systems', items: ['Apache Kafka', 'RabbitMQ', 'MQTT', 'Microservices', 'Event-driven architecture', 'Distributed systems'] },
  { title: 'Data & caching', items: ['PostgreSQL', 'Microsoft SQL Server', 'Cassandra', 'Redis'] },
  { title: 'Cloud & infrastructure', items: ['AWS', 'Amazon S3', 'Docker', 'Kubernetes', 'Argo CD', 'GitHub Actions', 'HashiCorp Vault'] },
  { title: 'Engineering practices', items: ['Git', 'CI/CD', 'Observability', 'SigNoz', 'System design', 'Scalability', 'Production reliability'] },
];

export const learningInterests = ['Generative AI', 'Large language models', 'Embeddings', 'Vector databases', 'Retrieval-augmented generation', 'AI agents', 'Python-based AI development'];
