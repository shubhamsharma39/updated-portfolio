"use client";
import { useState } from "react";
import Image from "next/image";
import { Github, Layers, ChevronDown } from "lucide-react";
import { projects, profile } from "@/lib/portfolio";
import SectionHeading from "./SectionHeading";
const filters = ["All projects", "CI/CD", "Infrastructure", "Applications"];
export default function Projects() {
  const [filter, setFilter] = useState("All projects");
  const visible = projects.filter(
    (project) => filter === "All projects" || project.category === filter,
  );
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-top">
          <SectionHeading
            eyebrow="LEARN. BUILD. DEPLOY."
            title="Less theory. More building."
            description="Six personal projects. Real tools, hands-on implementation, and the code behind every build."
          />
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={18} /> Explore GitHub
          </a>
        </div>
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
              {item === "All projects" && <span>06</span>}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          Showing {visible.length} projects
        </p>
        <div className="project-grid">
          {visible.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={`${project.title} illustration`}
                  fill
                  sizes="(max-width: 650px) 92vw, (max-width: 1000px) 45vw, 380px"
                />
                <span className="project-category">
                  <Layers size={13} />
                  {project.category}
                </span>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tech.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <details className="project-details">
                  <summary>
                    Behind the build <ChevronDown size={16} />
                  </summary>
                  <p>{project.details}</p>
                </details>
                <a
                  className="project-code"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github size={17} /> View source code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
