"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    year: "2023 – Present",
    institution: "Programming Hero",
    degree: "Web Development — Batch 9",
    detail:
      "Comprehensive full-stack web development program covering MERN stack, REST APIs, authentication, and modern development practices.",
    icon: "💻",
    color: "#7DF9FF",
    type: "Bootcamp",
  },
  {
    year: "2023 – Present",
    institution: "Phitron",
    degree: "Software Development Track (SDT)",
    detail:
      "CP Track → Software Development Track. Deep dive into Data Structures, Algorithms, and professional software engineering practices.",
    icon: "🧠",
    color: "#a78bfa",
    type: "CS Program",
  },
  {
    year: "Ongoing",
    institution: "Jamia Islamia Darul Uloom Madania Jathravari",
    degree: "Hadith & Fiqh — Islamic Studies",
    detail:
      "Academic study of Islamic jurisprudence and Hadith sciences, Dhaka, Bangladesh.",
    icon: "📚",
    color: "#FFD166",
    type: "Academic",
  },
];

export default function Education() {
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

      const items = sectionRef.current?.querySelectorAll(".edu-item");
      gsap.fromTo(
        items,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        }
      );

      // Line draw animation
      const line = sectionRef.current?.querySelector(".timeline-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0, transformOrigin: "top" },
          {
            scaleY: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="py-28 relative">
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div ref={tagRef} className="section-tag mb-4" style={{ opacity: 0 }}>
            05 — education
          </div>
          <h2
            ref={headRef}
            className="font-syne font-bold text-4xl md:text-5xl text-text"
            style={{ opacity: 0 }}
          >
            My <span className="gradient-text">Journey</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="timeline-line absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-purple-500/30 to-transparent" />

          <div className="space-y-10">
            {education.map((item, i) => (
              <div
                key={i}
                className="edu-item relative pl-16"
                style={{ opacity: 0 }}
              >
                {/* Dot */}
                <div
                  className="absolute left-[18px] top-6 w-3 h-3 rounded-full border-2 -translate-x-1/2 transition-transform duration-300"
                  style={{
                    background: item.color,
                    borderColor: item.color,
                    boxShadow: `0 0 12px ${item.color}60`,
                  }}
                />

                {/* Card */}
                <div className="bg-card glow-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:glow-border">
                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span
                      className="font-mono text-xs px-2.5 py-1 rounded-full"
                      style={{
                        background: `${item.color}12`,
                        color: item.color,
                        border: `1px solid ${item.color}25`,
                      }}
                    >
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {item.year}
                    </span>
                  </div>

                  {/* Icon + Institution */}
                  <div className="flex items-start gap-3">
                    <span className="text-2xl mt-0.5">{item.icon}</span>
                    <div>
                      <h3 className="font-syne font-bold text-text text-lg mb-0.5">
                        {item.institution}
                      </h3>
                      <p
                        className="font-outfit font-medium text-sm mb-3"
                        style={{ color: item.color }}
                      >
                        {item.degree}
                      </p>
                      <p className="text-muted text-sm leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
