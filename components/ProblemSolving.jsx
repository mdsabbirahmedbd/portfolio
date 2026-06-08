"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const platforms = [
  {
    name: "CodeForces",
    solved: 300,
    label: "300+ solved",
    icon: "CF",
    href: "https://codeforces.com/profile/sabbirahmed.info33",
    color: "#7DF9FF",
    bg: "rgba(125,249,255,0.05)",
    border: "rgba(125,249,255,0.15)",
    desc: "Competitive programming with algorithmic challenges",
  },
  {
    name: "LeetCode",
    solved: 70,
    label: "70+ solved",
    icon: "LC",
    href: "https://leetcode.com/u/sabbirBD/",
    color: "#FFD166",
    bg: "rgba(255,209,102,0.05)",
    border: "rgba(255,209,102,0.15)",
    desc: "Data structures, algorithms & interview prep",
  },
  {
    name: "CodeChef",
    solved: 100,
    label: "100+ solved",
    icon: "CC",
    href: "https://www.codechef.com/users/sabbirahmed420",
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.05)",
    border: "rgba(167,139,250,0.15)",
    desc: "Long contests & DSA problem solving",
  },
  {
    name: "Others",
    solved: 200,
    label: "200+ solved",
    icon: "OJ",
    href: "#",
    color: "#4ade80",
    bg: "rgba(74,222,128,0.05)",
    border: "rgba(74,222,128,0.15)",
    desc: "Multiple online judge platforms combined",
  },
];

export default function ProblemSolving() {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headRef = useRef(null);
  const totalRef = useRef(null);

useEffect(() => {
  const ctx = gsap.context(() => {
    // Tag + Heading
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

    // Total Counter
    const totalCounter = { val: 0 };

    gsap.fromTo(
      totalCounter,
      { val: 0 },
      {
        val: 670,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          if (totalRef.current) {
            totalRef.current.textContent =
              Math.floor(totalCounter.val) + "+";
          }
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      }
    );

    // Platform Cards
    const cards = sectionRef.current?.querySelectorAll(".platform-card");

    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      }
    );

    // Individual Counters
    platforms.forEach((p) => {
      const el = document.getElementById(`counter-${p.name}`);

      if (!el) return;

      const counter = { val: 0 };

      gsap.fromTo(
        counter,
        { val: 0 },
        {
          val: p.solved,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.floor(counter.val) + "+";
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            once: true,
          },
        }
      );
    });
  }, sectionRef);

  return () => ctx.revert();
}, []);

  return (
    <section ref={sectionRef} id="cp" className="py-28 relative">
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div ref={tagRef} className="section-tag mb-4" style={{ opacity: 0 }}>
            04 — competitive programming
          </div>
          <h2
            ref={headRef}
            className="font-syne font-bold text-4xl md:text-5xl text-text mb-4"
            style={{ opacity: 0 }}
          >
            Problem <span className="gradient-text">Solving</span>
          </h2>

          {/* Big total */}
          <div className="mt-8 inline-flex items-end gap-3">
            <span
              ref={totalRef}
              className="font-syne font-extrabold text-6xl md:text-8xl glow-text"
              style={{ color: "#7DF9FF" }}
            >
              0+
            </span>
            <span className="font-outfit text-muted text-lg mb-4">
              problems solved total
            </span>
          </div>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {platforms.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="platform-card group relative rounded-2xl p-6 transition-all duration-400 hover:-translate-y-2 hover:shadow-xl"
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
                opacity: 0,
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-syne font-bold text-sm mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${p.color}15`, color: p.color }}
              >
                {p.icon}
              </div>

              {/* Counter */}
              <div
                className="font-syne font-extrabold text-3xl mb-1"
                style={{ color: p.color }}
                id={`counter-${p.name}`}
              >
                0+
              </div>

              {/* Name */}
              <h3 className="font-syne font-semibold text-text text-sm mb-2">
                {p.name}
              </h3>

              {/* Desc */}
              <p className="font-outfit text-xs text-muted leading-relaxed">
                {p.desc}
              </p>

              {/* Hover arrow */}
              <div
                className="absolute top-5 right-5 text-xs opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                style={{ color: p.color }}
              >
                ↗
              </div>
            </a>
          ))}
        </div>

        {/* DSA Focus Banner */}
        <div className="mt-10 bg-card glow-border rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div>
            <h4 className="font-syne font-bold text-lg text-text mb-1">
              Strong DSA Foundation
            </h4>
            <p className="text-muted text-sm leading-relaxed max-w-xl">
              Focused on Data Structures, Algorithms, Graph Theory, Dynamic
              Programming, and Greedy algorithms. Consistent problem solver
              across multiple competitive programming platforms.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {[
              "Arrays",
              "Graphs",
              "DP",
              "Trees",
              "Greedy",
              "Math",
              "Strings",
              "BFS/DFS",
            ].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-3 py-1.5 rounded-lg bg-accent/5 border border-accent/15 text-accent/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
