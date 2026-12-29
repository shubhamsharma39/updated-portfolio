import { BookOpen, CheckCircle2 } from "lucide-react";

const outcomes = [
  "Provisioned and managed AWS cloud infrastructure including EC2, S3, IAM, ECR, and VPC configurations.",
  "Built automated CI/CD pipelines using GitHub Actions and GitLab CI/CD for efficient application delivery.",
  "Mastered containerization with Docker and container orchestration using Kubernetes.",
  "Implemented Infrastructure as Code principles using Terraform for reproducible environments.",
  "Configured system monitoring, alerting, and observability dashboards using Prometheus and Grafana.",
];

const tools = [
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "CI/CD Pipelines",
  "Linux & Shell Scripting",
  "Prometheus & Grafana",
];

export default function Training() {
  return (
    <section id="training" className="section training-section">
      <div className="container">
        <article className="training-card">
          <div className="training-card-heading">
            <div className="training-title">
              <BookOpen size={27} aria-hidden="true" />
              <div>
                <p className="eyebrow">PROFESSIONAL TRAINING</p>
                <h2>DevOps &amp; Cloud Computing Certification</h2>
                <p className="training-provider">PW Skills (Physics Wallah)</p>
              </div>
            </div>
            <span className="training-date">Aug 2024 — June 2025</span>
          </div>
          <p className="training-summary">
            Comprehensive industrial training focused on modern DevOps
            practices, cloud infrastructure provisioning, container
            orchestration, and automated CI/CD workflows.
          </p>
          <div className="training-tools tags" aria-label="Training topics">
            {tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
          <ul className="training-outcomes">
            {outcomes.map((outcome) => (
              <li key={outcome}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
