import { Badge, Button, StatusCard } from '@template/ui';
import { getPublicEnv } from '../lib/env';

const checks = [
  {
    title: 'Product Memory',
    value: 'Ready',
    description: 'Ideas, PRDs, ADRs, sessions, and handoff templates are in docs/.',
  },
  {
    title: 'Quality Gates',
    value: 'Enforced',
    description: 'Lint, typecheck, tests, build, and audit are wired through Turbo.',
  },
  {
    title: 'Runtime Boundaries',
    value: 'Typed',
    description: 'Web and API configuration fail closed before serving traffic.',
  },
  {
    title: 'Delivery Flow',
    value: 'Traceable',
    description: 'Issues, PRs, labels, and session notes keep implementation auditable.',
  },
];

export default function HomePage() {
  const env = getPublicEnv();

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Production baseline</p>
          <h1>{env.NEXT_PUBLIC_APP_NAME}</h1>
        </div>
        <Badge tone="success">Agent-ready</Badge>
      </header>

      <section className="overview-band" aria-labelledby="overview-title">
        <div className="overview-copy">
          <p className="eyebrow">Operational cockpit</p>
          <h2 id="overview-title">A clean starting point for serious product work.</h2>
          <p>
            The repo ships with a runnable web app, NestJS API boundary, typed
            configuration, local infrastructure, GitHub workflow automation, and skill
            gates for spec, build, review, and launch.
          </p>
          <div className="actions" aria-label="Primary actions">
            <Button>Open backlog</Button>
            <Button variant="secondary">Review docs</Button>
          </div>
        </div>
        <dl className="stack-panel" aria-label="Runtime endpoints">
          <div>
            <dt>Web</dt>
            <dd>http://localhost:3000</dd>
          </div>
          <div>
            <dt>API</dt>
            <dd>{env.NEXT_PUBLIC_API_URL}</dd>
          </div>
          <div>
            <dt>Docs</dt>
            <dd>/docs and /api/docs</dd>
          </div>
        </dl>
      </section>

      <section className="status-grid" aria-label="Baseline checks">
        {checks.map((check) => (
          <StatusCard
            description={check.description}
            key={check.title}
            title={check.title}
            value={check.value}
          />
        ))}
      </section>
    </main>
  );
}
