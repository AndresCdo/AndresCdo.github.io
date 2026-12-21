export interface Project {
  title:       string;
  description: string;
  tech:        string[];
  /** Every project must point to something a visitor can open: code, a demo or a case study. */
  url:         string;
  cta:         string;
  links?:      { name: string; url: string }[];
  featured:    boolean;
  category:    string;
}

export const projects: Project[] = [
  {
    title:       'StarExec, containerised',
    description: 'Moving a long-lived Java research platform to containers. The work covers Docker, Podman and Helm packaging, a gated release pipeline, security hardening and a web stack upgrade.',
    tech:        ['Java 17', 'Tomcat 9', 'PostgreSQL', 'Kubernetes', 'Helm', 'GitHub Actions'],
    url:         '/projects/starexec/',
    cta:         'Read case study',
    links:       [{ name: 'StarExecMiami/StarExec', url: 'https://github.com/StarExecMiami/StarExec/tree/containerised' }],
    featured:    true,
    category:    'Platform engineering',
  },
  {
    title:       'Papersmith security fixes',
    description: 'Six merged fixes to an open-source research tool from LabIA: path traversal, script injection in a dashboard, a token sent to third-party hosts, unverified downloads and unsafe SSH arguments.',
    tech:        ['Python', 'Application security', 'SSH', 'Slurm'],
    url:         'https://github.com/LIAUNAL/papersmith-ai/pulls?q=is%3Apr+is%3Amerged+author%3AAndresCdo',
    cta:         'View pull requests',
    links:       [{ name: 'arXiv paper (co-author)', url: 'https://arxiv.org/abs/2612.04686' }],
    featured:    true,
    category:    'Security',
  },
  {
    title:       'Kolmogorov-Arnold Networks in Rust',
    description: 'A small, correctness-first KAN implementation with cubic B-spline edge activations, full reverse-mode gradients, deterministic seeding and versioned JSON persistence. Tested in CI.',
    tech:        ['Rust', 'Machine learning', 'GitHub Actions'],
    url:         'https://github.com/AndresCdo/kan-rust',
    cta:         'View code',
    featured:    true,
    category:    'Systems',
  },
  {
    title:       'Ansible Provisioning Kit',
    description: 'Roles that set up a Linux workstation or server with container runtimes, Jenkins behind Nginx, cloud CLIs and Terraform. Includes a hardening role and the decision record behind it.',
    tech:        ['Ansible', 'Linux', 'Nginx', 'Jenkins'],
    url:         'https://github.com/AndresCdo/ansible-provisioning-kit',
    cta:         'View code',
    featured:    true,
    category:    'Automation',
  },
  {
    title:       'Kubernetes on GCP with Terraform',
    description: 'A practice project that provisions the network and compute instances with Terraform, then configures Docker and a kubeadm cluster with Ansible.',
    tech:        ['Terraform', 'GCP', 'Kubernetes', 'Ansible'],
    url:         'https://github.com/AndresCdo/gcp-k8s-automation',
    cta:         'View code',
    featured:    false,
    category:    'Infrastructure as code',
  },
  {
    title:       'LaTeX-rs',
    description: 'A desktop LaTeX editor with live preview, a document outline and optional writing help from a model that runs locally through Ollama.',
    tech:        ['Rust', 'GTK 4', 'Ollama'],
    url:         'https://github.com/AndresCdo/latex-rs',
    cta:         'View code',
    featured:    false,
    category:    'Desktop',
  },
  {
    title:       'Color Predictor',
    description: 'Trains a small neural network in the browser to predict which colors you like. Ratings, training and predictions all stay on your device.',
    tech:        ['Next.js', 'React', 'TensorFlow.js'],
    url:         'https://andrescdo.github.io/color-predictor/',
    cta:         'Open demo',
    links:       [{ name: 'color-predictor', url: 'https://github.com/AndresCdo/color-predictor' }],
    featured:    false,
    category:    'Web',
  },
  {
    title:       'COBOL Crash Course',
    description: 'Ten lecture notes on COBOL fundamentals, from data types to file handling and debugging, with a runnable example and a GnuCOBOL build script.',
    tech:        ['COBOL', 'GnuCOBOL', 'Bash'],
    url:         'https://github.com/AndresCdo/cobol-crash-course',
    cta:         'View code',
    featured:    false,
    category:    'Education',
  },
];

export const featuredProjects = projects.filter(p => p.featured);
export const otherProjects    = projects.filter(p => !p.featured);
