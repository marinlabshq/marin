export function Footer() {
  return (
    <footer className="py-8 border-t border-border mt-20">
      <div className="container mx-auto px-6 flex justify-between items-center text-xs text-muted-foreground font-mono">
        <p>© {new Date().getFullYear()} MARIN RESEARCH LAB</p>
        <p>AUDIO GENERATION & TRANSCRIPTION</p>
      </div>
    </footer>
  );
}
