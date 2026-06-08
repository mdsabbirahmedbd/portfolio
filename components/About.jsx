"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "500+", label: "Problems Solved", color: "text-accent" },
  { value: "2+", label: "Full-Stack Projects", color: "text-purple-400" },
  { value: "1yr+", label: "Dev Experience", color: "text-gold" },
  { value: "6+", label: "Tech Stacks", color: "text-green-400" },
];

export default function About() {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Tag + heading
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
            toggleActions: "play none none none",
          },
        }
      );

      // Text
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none none",
          },
        }
      );

      // Stats
      const statCards = statsRef.current?.querySelectorAll(".stat-card");
      gsap.fromTo(
        statCards,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Image side
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div ref={tagRef} className="section-tag mb-4" style={{ opacity: 0 }}>
              01 — about me
            </div>

            <h2
              ref={headRef}
              className="font-syne font-bold text-4xl md:text-5xl text-text mb-6 leading-tight"
              style={{ opacity: 0 }}
            >
              Crafting{" "}
              <span className="gradient-text">Digital Experiences</span>
              <br />
              with Purpose
            </h2>

            <div ref={textRef} className="space-y-4" style={{ opacity: 0 }}>
              <p className="text-muted leading-relaxed">
                I&apos;m a motivated{" "}
                <span className="text-text font-medium">
                  Full-Stack Developer
                </span>{" "}
                from Dhaka, Bangladesh, specializing in building scalable web
                applications with the{" "}
                <span className="text-accent font-medium">MERN stack</span>.
              </p>
              <p className="text-muted leading-relaxed">
                My expertise spans REST API development, OAuth authentication
                (Firebase, Supabase, JWT), cloud storage integration, and CLI
                tool development. I thrive at the intersection of clean
                architecture and meaningful user experiences.
              </p>
              <p className="text-muted leading-relaxed">
                Beyond coding, I&apos;m a passionate competitive programmer
                with{" "}
                <span className="text-gold font-medium">500+ problems</span>{" "}
                solved across CodeForces, LeetCode, and CodeChef — constantly
                sharpening my DSA and problem-solving skills.
              </p>
            </div>

            {/* Contact info */}
            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent">✉</span>
                sabbirahmed.info33@gmail.com
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent">📍</span>
                Dhaka, Bangladesh
              </div>
            </div>
          </div>

          {/* Right */}
          <div ref={imageRef} style={{ opacity: 0 }}>
            {/* Stats Grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="stat-card glow-border bg-card rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`font-syne font-extrabold text-4xl ${s.color} mb-2`}
                  >
                    {s.value}
                  </div>
                  <div className="font-outfit text-sm text-muted">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Code card */}
            <div className="bg-card glow-border rounded-2xl p-5 font-mono text-sm">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="space-y-1">
                <p className="text-muted">
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-accent">sabbir</span> = {"{"}
                </p>
                <p className="text-muted pl-4">
                  role:{" "}
                  <span className="text-gold">
                    &quot;Full-Stack Developer&quot;
                  </span>
                  ,
                </p>
                <p className="text-muted pl-4">
                  stack:{" "}
                  <span className="text-gold">
                    &quot;MERN + Supabase&quot;
                  </span>
                  ,
                </p>
                <p className="text-muted pl-4">
                  problemsSolved:{" "}
                  <span className="text-green-400">500</span>,
                </p>
                <p className="text-muted pl-4">
                  location:{" "}
                  <span className="text-gold">&quot;Dhaka, BD&quot;</span>,
                </p>
                <p className="text-muted pl-4">
                  openToWork: <span className="text-green-400">true</span>
                </p>
                <p className="text-muted">{"}"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
