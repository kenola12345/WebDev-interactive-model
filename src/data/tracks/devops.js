import { c } from '../helpers'

export default {
  id: 'devops',
  stage: 5,
  title: 'Cloud & DevOps',
  icon: '☁️',
  color: '#60a5fa',
  blurb: 'Docker, Kubernetes, CI/CD, infrastructure as code, AWS building blocks and deployment strategies.',
  sources: [
    ['Docker docs', 'https://docs.docker.com/get-started/'],
    ['Kubernetes concepts', 'https://kubernetes.io/docs/concepts/'],
    ['AWS Documentation', 'https://docs.aws.amazon.com/'],
    ['The Twelve-Factor App', 'https://12factor.net/'],
    ['Vercel docs', 'https://vercel.com/docs'],
  ],
  concepts: [
    c('docker', 'Docker and containers', 'intermediate',
      'Containers package an app with its dependencies, sharing the host kernel. Images are immutable layered templates.',
      [
        'Container ≠ VM: no guest OS; isolation by namespaces and cgroups.',
        'Write small images: multi-stage builds, slim bases, order layers for caching.',
        'Run as non-root; keep config in env vars; persist data with volumes.',
        'docker compose runs multi-container local environments.',
      ],
      [['Container vs VM?', 'VMs virtualise hardware and run a full guest OS. Containers isolate processes on the host kernel, so they are lighter and start faster but share kernel-level risk.']],
      `FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html`,
      { tool: true, mcq: ['Containers share the host…', ['Kernel', 'Disk image', 'Browser', 'Compiler'], 0] }),

    c('cicd', 'CI/CD pipelines', 'intermediate',
      'Automate build, test and deploy so changes ship safely and often.',
      [
        'CI: on every push run lint, type-check, tests, build. CD: deploy automatically (or one click).',
        'Keep pipelines fast; cache dependencies; fail early.',
        'Preview environments per PR; protect main with required checks.',
      ],
      [['What makes a good CI pipeline?', 'Fast feedback (minutes), deterministic, runs the same checks as local, caches dependencies, blocks merges on failure, and produces an artifact that is promoted unchanged across environments.']],
      `# .github/workflows/ci.yml
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci && npm test && npm run build`,
      { tool: true, mcq: ['CI primarily provides…', ['Fast automated feedback on changes', 'Faster CPUs', 'Better CSS', 'DNS'], 0] }),

    c('deploy-strategies', 'Deployment strategies and feature flags', 'advanced',
      'Reduce release risk: rolling, blue/green, canary, plus flags to decouple deploy from release.',
      [
        'Blue/green: two environments, switch traffic instantly, easy rollback.',
        'Canary: send a small percentage of traffic first, watch metrics, then ramp.',
        'Database migrations must be backward compatible (expand → migrate → contract).',
      ],
      [['How do you roll out a risky change safely?', 'Feature flag it, canary to 1–5% with automatic rollback on SLO breach, ensure DB changes are backward compatible, and monitor before ramping to 100%.']],
      null,
      { mcq: ['Canary releases send…', ['A small share of traffic first', 'All traffic at once', 'No traffic', 'Only bots'], 0] }),

    c('kubernetes', 'Kubernetes essentials', 'advanced',
      'An orchestrator that schedules containers, heals failures, scales and rolls out updates declaratively.',
      [
        'Pod (smallest unit), Deployment (replicas + rollout), Service (stable networking), Ingress (HTTP routing).',
        'ConfigMaps/Secrets for config; probes (liveness/readiness) for health.',
        'Declarative desired state: controllers reconcile reality towards it.',
        'Do you need it? Small apps are often better on PaaS or serverless.',
      ],
      [['What happens when a pod crashes?', 'The ReplicaSet/Deployment controller notices the actual state differs from desired and creates a replacement. Readiness probes keep traffic away until it is healthy.']],
      null,
      { tool: true, mcq: ['Which object keeps N replicas running?', ['Deployment', 'ConfigMap', 'Ingress only', 'Namespace'], 0] }),

    c('iac-cloud', 'Infrastructure as code and AWS building blocks', 'advanced',
      'Define infrastructure in versioned code (Terraform, CDK, Pulumi) instead of clicking in consoles.',
      [
        'Core AWS: IAM, VPC, EC2/ECS/Lambda (compute), S3, RDS/DynamoDB, CloudFront, SQS/SNS, CloudWatch.',
        'Least-privilege IAM and multi-AZ for availability. Understand cost drivers (egress, NAT, idle).',
        'Serverless trades control for no-ops scaling; watch cold starts and limits.',
      ],
      [['Why use infrastructure as code?', 'Repeatable, reviewable, version-controlled environments; easy disaster recovery and drift detection; and consistent staging and production.']],
      null,
      { tool: true, mcq: ['Which AWS service stores objects like images?', ['S3', 'IAM', 'SQS', 'Route 53'], 0] }),

    c('sre-incidents', 'SRE: SLOs, incidents and post-mortems', 'professional',
      'Define reliability targets, budget for failure, and learn from incidents without blame.',
      [
        'SLI measures, SLO is the target, error budget is the allowed unreliability.',
        'During incidents: mitigate first, diagnose later; keep a timeline and clear roles.',
        'Blameless post-mortems produce action items fixing systems, not people.',
      ],
      [['Production is down. What do you do first?', 'Acknowledge and communicate, assess impact, mitigate (rollback, flag off, failover) before root-causing, then run a blameless post-mortem with follow-up actions.']],
      null,
      { tool: false, mcq: ['During an incident, prioritise…', ['Mitigation', 'Perfect root cause', 'Blame', 'Refactoring'], 0] }),
  ],
}
