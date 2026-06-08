"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { HiOutlineMail, HiArrowNarrowDown } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
console.log({
  HiOutlineMail,
  HiArrowNarrowDown,
  SiGithub,
});

export default function Hero() {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const socialsRef = useRef(null);
  const badgeRef = useRef(null);
  const gridRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // Blobs floating
    gsap.to(blob1Ref.current, {
      x: 60,
      y: -40,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(blob2Ref.current, {
      x: -50,
      y: 60,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Grid fade in
    tl.fromTo(
      gridRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.out" }
    );

    // Badge
    tl.fromTo(
      badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=1"
    );

    // Name chars
    const nameEl = nameRef.current;
    const chars = nameEl.querySelectorAll(".char");
    tl.fromTo(
      chars,
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        stagger: 0.04,
        ease: "power4.out",
      },
      "-=0.2"
    );

    // Subtitle
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
      "-=0.3"
    );

    // Desc
    tl.fromTo(
      descRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.3"
    );

    // CTA
    tl.fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.2"
    );

    // Socials
    tl.fromTo(
      socialsRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
      "-=0.3"
    );
  }, []);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  // Split name into chars for animation
  const name = "Md. Sabbir Ahmed";

  return (
   <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
  <div className="grid lg:grid-cols-2 gap-12 items-center">
    
    {/* Left Content */}
    <div>
      {/* Badge */}
      <div
        ref={badgeRef}
        className="inline-flex items-center gap-2 mb-8 opacity-0"
      >
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse2" />
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          Available for hire
        </span>
        <span className="font-mono text-xs text-muted/50">•</span>
        <span className="font-mono text-xs text-muted">
          Dhaka, Bangladesh
        </span>
      </div>

      {/* Name */}
      <div className="overflow-clip mb-4" ref={nameRef}>
        <h1 className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-6xl text-text leading-none">
          {name.split("").map((char, i) => (
            <span
              key={i}
              className="char inline-block"
              style={{
                opacity: 0,
                display: char === " " ? "inline" : "inline-block",
              }}
            >
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </h1>
      </div>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="font-mono text-base sm:text-lg text-accent/80 mb-6 tracking-wide opacity-0"
      >
        &lt; Full-Stack Developer / MERN Stack / Problem Solver /&gt;
      </p>

      {/* Description */}
      <p
        ref={descRef}
        className="max-w-xl text-muted text-base sm:text-lg leading-relaxed mb-10 opacity-0"
      >
        Building scalable web applications with modern stacks. Passionate
        about clean code, REST APIs, and competitive programming with{" "}
        <span className="text-accent">500+ problems</span> solved.
      </p>

      {/* CTAs */}
      <div
        ref={ctaRef}
        className="flex flex-wrap gap-4 items-center opacity-0"
      >
        <button
          onClick={scrollToProjects}
          className="relative group font-syne font-semibold text-sm px-7 py-3.5 rounded-full bg-accent text-bg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(125,249,255,0.3)]"
        >
          <span className="relative z-10">View Projects</span>
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>

        <a
          href="mailto:sabbirahmed.info33@gmail.com"
          className="font-syne font-semibold text-sm px-7 py-3.5 rounded-full border border-accent/30 text-accent hover:bg-accent/8 transition-all duration-300 flex items-center gap-2"
        >
          <HiOutlineMail className="text-base" />
          Contact Me
        </a>
      </div>
    </div>

    {/* Right Side Photo */}
    <div className="hidden lg:flex justify-center">
      <div className="relative">
        <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full" />

        <Image
          src="/photo.png"
          alt="Sabbir Ahmed"
          width={420}
          height={420}
          priority
          className="relative z-10 w-[380px] h-[380px] object-cover rounded-full border-4 border-accent/20 shadow-[0_0_60px_rgba(125,249,255,0.15)]"
        />
      </div>
    </div>

  </div>

  {/* Socials */}
  <div
    ref={socialsRef}
    className="flex md:flex-col items-center gap-5 mt-12 md:mt-0 md:fixed md:left-6 md:bottom-12 opacity-0"
  >
    <a
      href="https://github.com/sabbircse"
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted hover:text-accent transition-colors duration-300 text-xl"
      aria-label="GitHub"
    >
      <SiGithub />
    </a>

    <a
      href="https://www.linkedin.com/in/sabbirahmed-dev/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted hover:text-accent transition-colors duration-300 text-xl"
      aria-label="LinkedIn"
    >
      <FaLinkedin />
    </a>

    <div className="hidden md:block w-px h-16 bg-muted/20 mx-auto" />
  </div>
</div>
  );
}
