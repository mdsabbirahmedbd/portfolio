"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiGithub } from "react-icons/si";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { FaLinkedin } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const contacts = [
  {
    icon: <HiOutlineMail className="text-xl" />,
    label: "Email",
    value: "sabbirahmed.info33@gmail.com",
    href: "mailto:sabbirahmed.info33@gmail.com",
    color: "#7DF9FF",
  },
  {
    icon: <HiOutlinePhone className="text-xl" />,
    label: "Whatsapp",
    value: "+8801609718859",
    href: "tel:+8801344630060",
    color: "#a78bfa",
  },
  {
    icon: <SiGithub className="text-xl" />,
    label: "GitHub",
    value: "sabbircse / mdsabbirahmedbd",
    href: "https://github.com/mdsabbirahmedbd",
    color: "#FFD166",
  },
  {
    icon: <FaLinkedin className="text-xl" />,
    label: "LinkedIn",
    value: "mdsabbirahmedbd",
    href: "https://www.linkedin.com/in/sabbirahmed-dev/",
    color: "#4ade80",
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headRef = useRef(null);
  const subRef = useRef(null);
  const cardsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [tagRef.current, headRef.current, subRef.current],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      const cards = cardsRef.current?.querySelectorAll(".contact-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-28 relative">
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Glow blobs */}
      <div className="blob absolute w-96 h-96 bg-accent/4 bottom-0 left-1/2 -translate-x-1/2 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div ref={tagRef} className="section-tag mb-4" style={{ opacity: 0 }}>
            06 — contact
          </div>
          <h2
            ref={headRef}
            className="font-syne font-bold text-4xl md:text-6xl text-text mb-5"
            style={{ opacity: 0 }}
          >
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p
            ref={subRef}
            className="text-muted max-w-xl mx-auto leading-relaxed"
            style={{ opacity: 0 }}
          >
            I&apos;m currently open to new opportunities. Whether you have a
            project in mind or just want to say hi — my inbox is always open!
          </p>
        </div>

        {/* Contact Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="contact-card group bg-card glow-border rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2"
              style={{ opacity: 0 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${c.color}12`, color: c.color }}
              >
                {c.icon}
              </div>
              <p className="font-mono text-xs text-muted mb-1 tracking-wider uppercase">
                {c.label}
              </p>
              <p
                className="font-outfit text-xs text-muted/70 break-all group-hover:text-text transition-colors duration-300"
              >
                {c.value}
              </p>
            </a>
          ))}
        </div>

        {/* Big CTA */}
        <div ref={ctaRef} className="text-center" style={{ opacity: 0 }}>
          <a
            href="mailto:sabbirahmed.info33@gmail.com"
            className="relative inline-flex items-center gap-3 font-syne font-bold text-lg px-10 py-4 rounded-full bg-accent text-bg overflow-hidden group transition-all duration-300 hover:shadow-[0_0_60px_rgba(125,249,255,0.35)]"
          >
            <HiOutlineMail className="text-xl" />
            <span>Say Hello</span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
