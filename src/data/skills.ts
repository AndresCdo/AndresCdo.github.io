export interface SkillGroup {
  category: string;
  icon:     string;
  items:    string[];
}

export const skills: SkillGroup[] = [
  { category: 'Containers & Orchestration', icon: 'cluster',      items: ['Docker', 'Podman', 'Kubernetes', 'Helm'] },
  { category: 'CI/CD',                      icon: 'workflow',     items: ['GitHub Actions', 'GitLab CI', 'Jenkins'] },
  { category: 'Cloud & IaC',                icon: 'cloud-layers', items: ['Terraform', 'Ansible', 'GCP', 'AWS (EC2)'] },
  { category: 'Development',                icon: 'code',         items: ['Java (Tomcat)', 'Python', 'JavaScript', 'Bash', 'Rust'] },
  { category: 'Databases',                  icon: 'database',     items: ['SQL', 'MariaDB', 'PostgreSQL'] },
  { category: 'Linux & Monitoring',         icon: 'chart',        items: ['Linux administration', 'Nginx', 'Nagios', 'Grafana'] },
];
