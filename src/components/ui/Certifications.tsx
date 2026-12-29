import Link from "next/link";
import { Award, BookOpen, FileCheck } from "lucide-react";
import { certificates } from "@/lib/portfolio";
import SectionHeading from "./SectionHeading";
export default function Certifications() {
  return (
    <section id="certifications" className="section learning-section">
      <div className="container">
        <SectionHeading
          eyebrow="ALWAYS A WORK IN PROGRESS"
          title="Never stop learning."
          description="Structured training and continuous learning, put into practice through hands-on projects."
        />
        <div className="certification-grid">
          {certificates.map((cert) => (
            <article className="certification-card" key={cert.id}>
              <span className="certificate-icon">
                {cert.provider === "AWS Training" ? (
                  <BookOpen size={24} />
                ) : (
                  <Award size={24} />
                )}
              </span>
              <div className="certificate-body">
                <p className="certificate-provider">
                  {cert.provider}
                  {cert.date && <span> · {cert.date}</span>}
                </p>
                <h3>{cert.title}</h3>
                <p className="certificate-type">{cert.type}</p>
              </div>
              {cert.image && (
                <Link
                  className="certificate-link"
                  href={`/certificates/${cert.id}`}
                  aria-label={`View ${cert.provider} ${cert.title} certificate`}
                >
                  <FileCheck size={17} /> View certificate
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
