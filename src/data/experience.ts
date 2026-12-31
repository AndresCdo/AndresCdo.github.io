import { starexec } from './evidence';

export interface Role {
  title:      string;
  org:        string;
  place:      string;
  period:     string;
  highlights: string[];
  link?:      { href: string; label: string };
}

export const experience: Role[] = [
  {
    title:  'Software Engineer (contract, remote)',
    org:    'StarExec, open-source research platform',
    place:  'Colombia',
    period: 'Feb 2025 – Present',
    highlights: [
      `Main contributor to the containerised branch: ${starexec.commits.value} commits and ${starexec.mergedPullRequests.value} merged pull requests, all public.`,
      'Maintain the Docker, Podman and Helm packaging of a legacy Java/Tomcat application.',
      'Built the GitHub Actions path from tested image to staging, smoke test, manual approval and production.',
      'Modernized the web stack (Java 17, Tomcat 9, DataTables 2, Sass modules) and hardened uploads, CSRF checks and output encoding.',
      'Wrote a streaming MariaDB-to-PostgreSQL staging ETL that covers 61 legacy tables.',
    ],
    link: { href: '/projects/starexec/', label: 'Read the case study' },
  },
  {
    title:  'Self-directed DevOps and automation projects',
    org:    'Personal projects',
    place:  'Colombia',
    period: 'Nov 2022 – Dec 2024',
    highlights: [
      'Practice projects, not client work: Ansible, Docker, Python scripts, GitHub Actions, GitLab CI, and Kubernetes with Terraform on GCP.',
    ],
  },
  {
    title:  'Deployment Analyst',
    org:    'TIVIT LATAM',
    place:  'Bogotá, Colombia',
    period: 'Aug 2022 – Nov 2022',
    highlights: [
      'Coordinated production deployments and release procedures with development teams.',
      'Used branching strategies and automated test gates in release workflows.',
      'Documented end-to-end release runbooks for the team.',
    ],
  },
  {
    title:  'DevOps Analyst (previously DevOps Trainee)',
    org:    'Urchin Systems',
    place:  'Bogotá, Colombia',
    period: 'Nov 2021 – Jul 2022',
    highlights: [
      'Created and managed CI/CD pipelines with GitLab CI and Jenkins for builds, tests and deployments.',
      'Built and maintained Docker containers, deployed with Docker Compose and Kubernetes.',
      'Automated administrative tasks and data handling with Python and Ansible.',
      'As a trainee, supported Terraform and Ansible work, managed AWS EC2 instances, and monitored systems with Nagios and Grafana.',
    ],
  },
];

export const education = [
  { title: 'B.S. Computer Science (in progress)', org: 'Universidad Nacional de Colombia, Manizales', period: 'Mar 2025 – expected Jun 2028' },
  { title: 'Physics and Electrical Engineering (not completed)', org: 'Universidad del Valle, Cali', period: '2016 – 2020' },
  { title: 'Technical Certificate, Computer Systems', org: 'SENA', period: '2015' },
];

export const certifications = [
  'Docker Foundations Professional Certificate (2024)',
  'Linux System Administrator path (2022)',
  'Platzi: Docker, Linux',
];

export const languages = ['Spanish (native)', 'English (C1, EF SET 66/100)', 'Dutch (A1)'];

export const publication = {
  title: 'Papersmith: Agent Tutors and Workspace Orchestration for Researcher-Led Scientific Paper Production',
  venue: 'arXiv preprint, December 2026',
  note:  'Co-author, with the LabIA group at Universidad Nacional de Colombia.',
  url:   'https://arxiv.org/abs/2612.04686',
};
