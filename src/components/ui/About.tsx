import { CloudCog, Terminal } from "lucide-react";

const stats = [
  { value: "10K+", label: "LinkedIn followers" },
  { value: "500+", label: "Professional connections" },
  { value: "2+", label: "Years learning cloud & DevOps" },
];

export default function About() {
  return (
    <section id="about" className="about-section section">
      <div className="container about-layout">
        <div className="about-title-column">
          <p className="eyebrow">ABOUT ME</p>
          <h2>
            Building
            <br />
            systems
            <br />
            people can
            <br />
            <span>trust.</span>
          </h2>
        </div>
        <div className="about-content">
          <p className="about-lead">
            I&apos;m <strong>Shubham Sharma</strong>, an Associate DevOps Engineer
            who turns complex infrastructure into secure, repeatable systems
            that teams can depend on. My work connects thoughtful automation
            with practical business outcomes.
          </p>
          <p>
            I work across AWS, Azure, Docker, Kubernetes, Terraform, Ansible,
            GitHub, GitLab, and CI/CD to build scalable cloud infrastructure and
            reliable deployments. I enjoy learning in public, sharing practical
            guides, and turning hands-on engineering into systems that are easy
            to operate.
          </p>
          <div className="about-stats" aria-label="Professional highlights">
            {stats.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="about-signals">
            <span><CloudCog size={18} /> AWS · Azure · Kubernetes</span>
            <span><Terminal size={18} /> Automation · CI/CD · IaC</span>
          </div>
        </div>
      </div>
    </section>
  );
}
