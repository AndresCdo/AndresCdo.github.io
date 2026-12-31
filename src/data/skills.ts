export interface SkillGroup {
  category: string;
  items:    string[];
}

export const skills: SkillGroup[] = [
  { category: 'Containers & Orchestration', items: ['Docker', 'Podman', 'Kubernetes', 'Helm'] },
  { category: 'CI/CD',                      items: ['GitHub Actions', 'GitLab CI', 'Jenkins'] },
  { category: 'Cloud & IaC',                items: ['Terraform', 'Ansible', 'GCP', 'AWS (EC2)'] },
  { category: 'Development',                items: ['Java (Tomcat)', 'Python', 'JavaScript', 'Bash', 'Rust'] },
  { category: 'Databases',                  items: ['SQL', 'MariaDB', 'PostgreSQL'] },
  { category: 'Linux & Monitoring',         items: ['Linux administration', 'Nginx', 'Nagios', 'Grafana'] },
];
