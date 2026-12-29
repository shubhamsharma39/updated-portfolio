"use client";
import { useState, type FormEvent } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import { profile } from "@/lib/portfolio";
export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "fallback" | "error"
  >("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (response.status === 503) {
        const values = data as Record<string, FormDataEntryValue>;
        const recipient = profile.email;
        const subject = String(values.subject || "Portfolio contact");
        const body = [
          `Name: ${String(values.name || "")}`,
          `Email: ${String(values.email || "")}`,
          "",
          String(values.message || ""),
        ].join("\n");
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus("fallback");
        setError("");
        return;
      }
      if (!response.ok)
        throw new Error(
          result.error ||
            "Your message couldn’t be sent. Please email me directly.",
        );
      setStatus("success");
      form.reset();
    } catch (err: unknown) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Please try again or email me directly.",
      );
    }
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">LET’S BUILD SOMETHING THAT LASTS</p>
          <h2>
            Great systems start
            <br />
            with a conversation<span className="accent">.</span>
          </h2>
          <p>
            Have a DevOps opportunity, a challenging infrastructure problem, or
            a project in mind? I’d love to hear about it.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            <Mail size={21} />
            <span>{profile.email}</span>
          </a>
          <span className="contact-location">
            <MapPin size={16} /> {profile.location}
          </span>
          <div className="contact-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github size={19} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={19} /> LinkedIn
            </a>
          </div>
        </div>
        <form onSubmit={submit} className="contact-form">
          <h3>Drop me a message</h3>
          <p>I’ll get back to you by email.</p>
          <div className="form-row">
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                placeholder="Alex Morgan"
                required
                maxLength={100}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@company.com"
                required
                maxLength={254}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="contact-subject">What’s it about?</label>
            <input
              id="contact-subject"
              name="subject"
              placeholder="An opportunity to work together"
              required
              maxLength={160}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="A little about what you have in mind…"
              required
              maxLength={5000}
            />
          </div>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          {status === "error" && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {status === "success" && (
            <p className="form-success" role="status">
              <CheckCircle2 size={19} /> Message sent. Thanks for reaching out!
            </p>
          )}
          {status === "fallback" && (
            <p className="form-fallback" role="status">
              Your email draft is ready. Send it from your mail app to reach me.
            </p>
          )}
          <button
            className="button button-primary"
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? (
              <>
                <LoaderCircle className="spinner" size={18} /> Sending…
              </>
            ) : (
              <>
                <Send size={17} /> Send message
              </>
            )}
          </button>
          <p className="form-note">Prefer email? The direct link works too.</p>
        </form>
      </div>
    </section>
  );
}
