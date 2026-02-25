export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted">
          Built with <span className="text-accent">React</span>, <span className="text-accent2">Tailwind</span> & <span className="text-pink-400">Framer Motion</span>.
        </span>
        <span className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Sahil Karanje
        </span>
      </div>
    </footer>
  )
}
