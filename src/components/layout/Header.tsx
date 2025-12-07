import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-serif font-bold tracking-tighter hover:text-accent transition-colors">
          MARIN
        </Link>
        <nav className="flex gap-6 text-sm font-mono">
          <Link href="#projects" className="hover:text-accent transition-colors">PROJECTS</Link>
          <Link href="#about" className="hover:text-accent transition-colors">ABOUT</Link>
        </nav>
      </div>
    </header>
  );
}
