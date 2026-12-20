import { Activity, Braces, Cloud, Code2, Database, GitBranch, LockKeyhole, Network, Workflow } from 'lucide-react';
import {
  siApachecassandra, siApachekafka, siArgo, siCplusplus, siDocker,
  siDotnet, siFastapi, siGit, siGithubactions, siKubernetes,
  siMqtt, siOpenapiinitiative, siPostgresql, siPython, siRabbitmq, siRedis,
} from 'simple-icons';

type BrandIcon = { path: string };
const brands: Record<string, BrandIcon> = {
  Python: siPython, 'C++': siCplusplus, '.NET Core': siDotnet,
  'ASP.NET Core': siDotnet, 'Entity Framework Core': siDotnet,
  FastAPI: siFastapi, OpenAPI: siOpenapiinitiative,
  'Apache Kafka': siApachekafka, RabbitMQ: siRabbitmq, MQTT: siMqtt,
  PostgreSQL: siPostgresql, Cassandra: siApachecassandra, Redis: siRedis,
  Docker: siDocker, Kubernetes: siKubernetes, 'Argo CD': siArgo,
  'GitHub Actions': siGithubactions, Git: siGit,
};

export function TechnologyIcon({ name }: { name: string }) {
  const brand = brands[name];
  if (brand) return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d={brand.path} /></svg>;
  const Fallback = name.includes('SQL') || name === 'SQL' ? Database
    : name.includes('AWS') || name === 'Amazon S3' ? Cloud
    : name === 'HashiCorp Vault' ? LockKeyhole
    : name === 'Observability' || name === 'SigNoz' || name === 'Production reliability' ? Activity
    : name === 'REST APIs' || name === 'C#' ? Braces
    : name.includes('Architecture') || name === 'Distributed systems' || name === 'Microservices' ? Network
    : name === 'CI/CD' || name === 'Scalability' ? GitBranch
    : name === 'System design' ? Workflow : Code2;
  return <Fallback aria-hidden="true" size={18} strokeWidth={1.8} />;
}
