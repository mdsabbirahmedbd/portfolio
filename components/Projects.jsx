"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiExternalLink } from "react-icons/hi";
import { SiGithub } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "MyGit",
    subtitle: "Custom Version Control System",
    description:
      "A fully-featured CLI version control tool (mygit) inspired by Git — with init, add, commit, push commands. Features S3-compatible cloud storage via Supabase, Google OAuth + JWT auth, syntax-highlighted code viewer with commit history, and social features like posts, follow/unfollow, and public repo search.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Supabase",
      "TanStack Query",
      "JWT",
    ],
    github: "https://github.com/mdsabbirahmedbd/Github-Clone-",
    live: null,
    accent: "#7DF9FF",
    tag: "CLI Tool + Web App",
    features: [
      "Custom Git-like CLI commands",
      "S3-compatible cloud storage",
      "Google OAuth + JWT auth",
      "Commit history viewer",
      "Social follow system",
    ],
  },
  {
    number: "02",
    title: "ParcelPro",
    subtitle: "Parcel Delivery Management System",
    description:
      "A full-stack parcel delivery management platform with role-based dashboards for Users, Riders, and Admins. Features real-time parcel tracking, rider assignment workflow, Stripe payment integration, and rich analytics dashboards.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
      "JWT",
      "Stripe",
      "Tailwind CSS",
    ],
    github: "https://github.com/mdsabbirahmedbd/zap-seft",
    live: null,
    accent: "#a78bfa",
    tag: "Full-Stack Platform",
    features: [
      "Role-based dashboards",
      "Real-time tracking",
      "Stripe payment gateway",
      "Firebase authentication",
      "Recharts analytics",
    ],
  },
];

export default function Projects() {

  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [tagRef.current, headRef.current],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      const cards = sectionRef.current?.querySelectorAll(".project-card");
      cards?.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-28 relative">
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div ref={tagRef} className="section-tag mb-4" style={{ opacity: 0 }}>
            03 — projects
          </div>
          <h2
            ref={headRef}
            className="font-syne font-bold text-4xl md:text-5xl text-text"
            style={{ opacity: 0 }}
          >
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
        </div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="project-card group relative bg-card glow-border rounded-3xl p-8 md:p-10 overflow-hidden transition-all duration-500 hover:-translate-y-1"
              style={{ opacity: 0 }}
            >
              {/* Background accent */}
              <div
                className="absolute top-0 left-0 w-full h-1 opacity-60"
                style={{
                  background: `linear-gradient(90deg, ${project.accent}00, ${project.accent}, ${project.accent}00)`,
                }}
              />

              {/* Number */}
              <div
                className="absolute top-8 right-10 font-syne font-extrabold text-7xl md:text-8xl opacity-[0.04] select-none pointer-events-none"
                style={{ color: project.accent }}
              >
                {project.number}
              </div>

              <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
                {/* Left Content */}
                <div>
                  {/* Tag */}
                  <span
                    className="inline-block font-mono text-xs px-3 py-1 rounded-full mb-4 border"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}30`,
                      background: `${project.accent}08`,
                    }}
                  >
                    {project.tag}
                  </span>

                  {/* Title */}
                  <h3 className="font-syne font-bold text-2xl md:text-3xl text-text mb-1">
                    {project.title}
                  </h3>
                  <p className="font-outfit text-muted text-sm mb-4">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-muted leading-relaxed text-sm md:text-base mb-6 max-w-2xl">
                    {project.description}
                  </p>

                  {/* Features */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-7">
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 font-mono text-xs text-muted"
                      >
                        <span style={{ color: project.accent }}>▸</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="skill-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Links */}
                <div className="flex md:flex-col gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-xs text-muted border border-border rounded-xl px-4 py-3 hover:border-accent/40 hover:text-accent transition-all duration-300"
                  >
                    <SiGithub className="text-base" />
                    <span className="hidden md:inline">GitHub</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-xs text-muted border border-border rounded-xl px-4 py-3 hover:border-accent/40 hover:text-accent transition-all duration-300"
                    >
                      <HiExternalLink className="text-base" />
                      <span className="hidden md:inline">Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
