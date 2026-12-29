import { GitBranch, Container, Cloud, Activity } from "lucide-react";
const steps = [
  {
    icon: GitBranch,
    title: "Commit & validate",
    description: "Version control, tests, and security checks.",
  },
  {
    icon: Container,
    title: "Build & package",
    description: "Consistent, containerized application images.",
  },
  {
    icon: Cloud,
    title: "Provision & deploy",
    description: "Infrastructure as code and automated releases.",
  },
  {
    icon: Activity,
    title: "Observe & improve",
    description: "Metrics, alerts, and performance feedback.",
  },
];
export default function PythonSection() {
  return (
    <section id="automation" className="section workflow-section">
      <div className="container workflow-panel">
        <div className="workflow-heading">
          <p className="eyebrow">CONNECTING THE DOTS</p>
          <h2>
            Good infrastructure
            <br />
            is a whole workflow.
          </h2>
          <p>
            My projects bring the delivery lifecycle together, from the first
            commit to understanding what happens after deployment.
          </p>
          <a className="text-link" href="#projects">
            Explore the implementations
          </a>
        </div>
        <div className="workflow-steps">
          {steps.map((step) => (
            <div className="workflow-step" key={step.title}>
              <span>
                <step.icon size={20} />
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
