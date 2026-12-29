import { Briefcase, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
const experiences = [
  {
    company: "RipenApps",
    initial: "R",
    role: "Associate DevOps Engineer",
    period: "Feb 2026 — Present",
    location: "Noida, India",
    current: true,
    intro:
      "Supporting production systems across AWS, Azure, and on-premises environments.",
    points: [
      "Reduced cloud costs by 35% through resource right-sizing across AWS and Azure.",
      "Built GitLab CI/CD pipelines for Dockerized services and integrated SAST checks before release.",
      "Improved backend response times by 40% with Nginx reverse proxies and Redis caching.",
      "Managed IAM and Azure RBAC, Prometheus monitoring, databases, and SSL/TLS renewals.",
    ],
    tags: ["AWS", "Azure", "GitLab CI/CD", "Docker", "Nginx", "Redis"],
  },
  {
    company: "Cycrew",
    initial: "C",
    role: "Platform Engineer",
    period: "Sep 2025 — Jan 2026",
    location: "Remote",
    current: false,
    intro:
      "Cloud infrastructure, repeatable delivery, and observability for containerized applications.",
    points: [
      "Provisioned Azure VMs, ACR, Blob Storage, networks, and managed disks; used Terraform for consistent infrastructure.",
      "Automated build, test, image publishing, and deployment through GitHub Actions.",
      "Managed Microsoft Entra ID and RBAC, and built Prometheus/Grafana dashboards with proactive alerts and backup procedures.",
    ],
    tags: ["Azure", "Terraform", "GitHub Actions", "Prometheus", "Grafana"],
  },
  {
    company: "BLW",
    initial: "B",
    role: "Network Engineering Intern",
    period: "Jul 2024 — Aug 2024",
    location: "India",
    current: false,
    intro:
      "Hands-on network engineering work focused on reliable connectivity, performance, and secure access controls.",
    points: [
      "Configured and optimized network infrastructure using routing and subnetting techniques.",
      "Reduced network latency by 25%, improving performance for cloud-based deployments.",
      "Implemented firewall policies and access controls, enhancing system security and compliance by 30%.",
    ],
    tags: ["Networking", "Routing", "Subnetting", "Firewalls", "Security"],
  },
];
export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-top">
          <SectionHeading
            eyebrow="WHERE I’VE MADE AN IMPACT"
            title="Experience that ships."
            description="Working where infrastructure, automation, and real production challenges meet."
          />
          <span className="section-aside">
            <Briefcase size={17} /> My professional journey
          </span>
        </div>
        <div className="experience-list">
          {experiences.map((exp) => (
            <article className="experience-card" key={exp.company}>
              <div className="experience-summary">
                <div className="company-mark">{exp.initial}</div>
                <p className="company-name">{exp.company}</p>
                <span
                  className={exp.current ? "date-badge current" : "date-badge"}
                >
                  {exp.period}
                </span>
                <span className="location">
                  <MapPin size={14} /> {exp.location}
                </span>
              </div>
              <div className="experience-content">
                <h3>{exp.role}</h3>
                <p className="experience-intro">{exp.intro}</p>
                <ul>
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="tags">
                  {exp.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
