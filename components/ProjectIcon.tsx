import { DatabaseZap, Radio, Workflow } from 'lucide-react';

export function ProjectIcon({ slug }: { slug: string }) {
  const Icon = slug === 'one-click-migration-tool' ? DatabaseZap
    : slug === 'iot-telemetry-command-platform' ? Radio : Workflow;
  return <span className="projectIcon" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>;
}
