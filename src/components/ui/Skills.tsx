import {
  Cloud,
  Container,
  GitBranch,
  ShieldCheck,
  Activity,
  Terminal,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
const groups = [
  {
    icon: Cloud,
    title: "Cloud & infrastructure",
    description: "Provision, configure, and operate.",
    skills: ["AWS", "Azure", "Terraform", "Linux", "On-premises"],
  },
  {
    icon: GitBranch,
    title: "Delivery & automation",
    description: "Make releases repeatable.",
    skills: ["GitLab CI/CD", "GitHub Actions", "Git", "Bash"],
  },
  {
    icon: Container,
    title: "Containers & web serving",
    description: "Package services. Route traffic.",
    skills: ["Docker", "Nginx", "Apache", "Redis"],
  },
  {
    icon: Activity,
    title: "Monitoring & recovery",
    description: "Understand what’s happening.",
    skills: ["Prometheus", "Grafana", "CloudWatch", "Snapshots & backups"],
  },
  {
    icon: ShieldCheck,
    title: "Security & networking",
    description: "Build access controls into the process.",
    skills: ["AWS IAM", "Azure RBAC", "Microsoft Entra ID", "SSL/TLS", "SAST"],
  },
  {
    icon: Terminal,
    title: "Project toolkit",
    description: "Explored through hands-on builds.",
    skills: [
      "Kubernetes",
      "Ansible",
      "Python",
      "Jenkins",
      "Argo CD",
      "CloudFormation",
    ],
  },
];
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="THE TOOLS BEHIND THE WORK"
          title="A practical engineering toolkit."
          description="Production experience across cloud operations and delivery, with a growing toolkit through personal projects."
        />
        <div className="skills-grid">
          {groups.map((group) => (
            <article key={group.title} className="skill-group">
              <span className="skill-icon">
                <group.icon size={24} strokeWidth={1.6} />
              </span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
