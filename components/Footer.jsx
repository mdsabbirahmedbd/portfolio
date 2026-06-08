export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted/50">
          © {year}{" "}
          <span className="text-accent/70">Md. Sabbir Ahmed</span> — Built with
          Next.js & GSAP
        </p>
        <p className="font-mono text-xs text-muted/30">
          Dhaka, Bangladesh 🇧🇩
        </p>
      </div>
    </footer>
  );
}
