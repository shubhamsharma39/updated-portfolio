import { GraduationCap } from "lucide-react";
export default function Qualification() {
  return (
    <section id="qualification" className="education-section">
      <div className="container education-inner">
        <div className="education-title">
          <GraduationCap size={28} />
          <div>
            <p className="eyebrow">EDUCATION</p>
            <h2>A foundation in computer science.</h2>
          </div>
        </div>
        <div className="education-detail">
          <h3>B.Tech · Computer Science & Engineering</h3>
          <p>
            Kashi Institute of Technology, Varanasi <span>2021 — 2025</span>
          </p>
          <details>
            <summary>Earlier education</summary>
            <p>Class 12 · St. Thomas International School · CBSE · 2021</p>
            <p>Class 10 · Sant Keenaram Public School · CBSE · 2019</p>
          </details>
        </div>
      </div>
    </section>
  );
}
