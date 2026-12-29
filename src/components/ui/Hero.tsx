import Image from "next/image";
import MagneticLink from "@/components/ui/MagneticLink";
import { ArrowUpRight, ChevronRight, Cloud, Container, Hexagon, Layers3 } from "lucide-react";

const tools = [
  { name: "Docker", icon: Container },
  { name: "Kubernetes", icon: Hexagon },
  { name: "Terraform", icon: Layers3 },
  { name: "AWS", icon: Cloud },
];

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">CLOUD & DEVOPS ENGINEER</p>
            <h1>
              Infrastructure
              <br />
              <span>that ships.</span>
            </h1>
            <p className="hero-description">
              I build reliable cloud infrastructure with AWS, Azure, and
              Infrastructure as Code, helping teams move from manual operations
              to automated, repeatable releases.
            </p>
            <div className="hero-buttons">
              <MagneticLink className="button button-primary" href="#projects">
                <span>View Work</span>
                <ChevronRight className="hero-button-arrow" size={19} aria-hidden="true" />
              </MagneticLink>
              <MagneticLink className="button button-outline" href="#contact">
                <span>Get in Touch</span>
                <ArrowUpRight className="hero-button-arrow" size={19} aria-hidden="true" />
              </MagneticLink>
            </div>
            <div className="hero-tools" aria-label="Technologies I work with">
              <span className="hero-tools-label">WORKS WITH</span>
              <div className="hero-tools-list">
                {tools.map((tool) => (
                  <span className="hero-tool" key={tool.name} title={tool.name}>
                    <tool.icon size={23} strokeWidth={1.6} aria-hidden="true" />
                    <span>{tool.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <Image
                src="/portrait.png"
                alt="Shubham Sharma, Cloud and DevOps Engineer"
                fill
                // Keep the original pixels: a width-sized derivative is too
                // small when this landscape photo fills a tall portrait frame.
                unoptimized
                preload
                className="portrait"
              />
            </div>
            <div className="portrait-label">
              <span className="portrait-pulse" aria-hidden="true" />
              <div>
                <span>BASED IN</span>
                <strong>Noida, India</strong>
              </div>
            </div>
          </div>
        </div>
        <div className="impact-strip" aria-label="Career highlights">
          <div>
            <strong>
              1+ <span>years</span>
            </strong>
            <p>Building & supporting production</p>
          </div>
          <div>
            <strong>
              35<span>%</span>
            </strong>
            <p>Cloud cost reduction</p>
          </div>
          <div>
            <strong>
              40<span>%</span>
            </strong>
            <p>Faster backend response times</p>
          </div>
          <div className="impact-note">
            <Cloud size={24} />
            <p>
              Practical engineering.
              <br />
              <span>Measurable impact.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
