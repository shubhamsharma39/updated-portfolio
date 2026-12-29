"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Download, FileText, Menu, Github, X } from "lucide-react";

import { profile } from "@/lib/portfolio";

const links = [
  ["Home", "main-content"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    if (!resumeOpen) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [resumeOpen]);

  return (
    <>
      <header className="site-header">
        <Link
          className="header-name"
          href="/#main-content"
          aria-label="ShubhamOps home"
        >
          ShubhamOps<span>.</span>
        </Link>
        <nav className="nav-inner" aria-label="Main navigation">
          <Link
            className="mobile-home"
            href="/#main-content"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <div className="desktop-links">
            {links.map(([name, id]) => (
              <Link key={id} href={`/#${id}`}>
                {name}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <a
              className="nav-icon"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={20} strokeWidth={1.7} />
            </a>
            <button
              className="nav-icon resume-trigger"
              aria-label="View résumé"
              title="View résumé"
              onClick={() => setResumeOpen(true)}
            >
              <FileText size={20} strokeWidth={1.7} />
            </button>
            <button
              ref={toggle}
              className="icon-button mobile-toggle"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
        {open && (
          <div id="mobile-navigation" className="mobile-menu">
            {links.map(([name, id]) => (
              <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
                {name}
              </Link>
            ))}
            <button
              className="button button-outline"
              onClick={() => {
                setOpen(false);
                setResumeOpen(true);
              }}
            >
              View résumé
            </button>
          </div>
        )}
      </header>
      {resumeOpen && (
        <dialog
          ref={dialog}
          className="resume-dialog"
          aria-labelledby="resume-title"
          onClose={() => setResumeOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
        >
          <div className="resume-toolbar">
            <div>
              <p className="eyebrow">THE DETAILS</p>
              <h2 id="resume-title">Shubham Sharma · Résumé</h2>
            </div>
            <button
              autoFocus
              className="icon-button"
              aria-label="Close résumé"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="resume-links">
            <a
              href="/resume.pdf"
              className="button button-primary"
              download="Shubham_Sharma_DevOps_Engineer.pdf"
            >
              <Download size={17} /> Download PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Open in a new tab
            </a>
          </div>
          <object
            data="/resume.pdf"
            type="application/pdf"
            aria-label="Shubham Sharma résumé PDF"
          >
            <p>
              Your browser cannot preview this PDF. Use the download link above.
            </p>
          </object>
        </dialog>
      )}
    </>
  );
}
