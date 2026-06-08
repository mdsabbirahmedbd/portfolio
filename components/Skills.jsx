"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    category: "Languages",
    icon: "⌨",
    color: "text-accent",
    borderColor: "border-accent/20",
    skills: ["JavaScript", "C", "C++", "Python"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    color: "text-purple-400",
    borderColor: "border-purple-400/20",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Backend",
    icon: "⚙",
    color: "text-green-400",
    borderColor: "border-green-400/20",
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    category: "Auth & Cloud",
    icon: "☁",
    color: "text-gold",
    borderColor: "border-yellow-400/20",
    skills: ["Firebase", "Supabase", "JWT", "OAuth 2.0"],
  },
  {
    category: "Database",
    icon: "🗄",
    color: "text-orange-400",
    borderColor: "border-orange-400/20",
    skills: ["MongoDB", "MySQL"],
  },
  {
    category: "Tools & Libraries",
    icon: "🛠",
    color: "text-pink-400",
    borderColor: "border-pink-400/20",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Stripe",
      "TanStack Query",
      "Axios",
      "Recharts",
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headRef = useRef(null);
  const cardsRef = useRef(null);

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

      const cards = cardsRef.current?.querySelectorAll(".skill-group-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-28 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            ref={tagRef}
            className="section-tag mb-4"
            style={{ opacity: 0 }}
          >
            02 — technical skills
          </div>
          <h2
            ref={headRef}
            className="font-syne font-bold text-4xl md:text-5xl text-text"
            style={{ opacity: 0 }}
          >
            My <span className="gradient-text">Arsenal</span>
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="skill-group-card bg-card glow-border rounded-2xl p-6 transition-all duration-400 hover:-translate-y-1 group"
              style={{ opacity: 0 }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h3
                  className={`font-syne font-semibold text-sm tracking-wide ${group.color}`}
                >
                  {group.category}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
