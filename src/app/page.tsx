import Link from "next/link";

const projects = [
  {
    id: "01",
    title: "whisper-marin",
    description: "fine-tuned whisper large-v3. optimized for anime/jp-pop-culture terminology. 4.2% WER.",
    tags: ["transcription", "pytorch", "hf"],
    link: "#",
  },
  {
    id: "02",
    title: "sakura-tts",
    description: "e2e emotional speech synthesis. zero-shot cloning. high fidelity.",
    tags: ["generation", "tts", "diffusion"],
    link: "#",
  },
  {
    id: "03",
    title: "audio-latent",
    description: "latent diffusion for sfx/ambience generation from text.",
    tags: ["audio-ldm", "generation"],
    link: "#",
  },
  {
    id: "04",
    title: "marin-eval",
    description: "eval pipeline for jp audio generation. prosody & emotion focus.",
    tags: ["eval", "pipeline"],
    link: "#",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen p-8 md:p-16 lg:p-32 flex justify-center bg-background">
      <main className="w-full max-w-[720px] space-y-20">
        
        {/* Header */}
        <header className="text-center pt-16 pb-12">
          <div className="relative inline-block">
            <h1 className="text-6xl md:text-8xl font-serif font-medium tracking-tighter text-black leading-none">
              Marin
            </h1>
            <span className="absolute -right-6 -bottom-3 md:-right-10 md:-bottom-5 text-2xl md:text-3xl font-serif italic text-accent rotate-[-5deg]">
              Research
            </span>
          </div>
          <div className="mt-6 flex justify-center gap-6 text-sm font-sans font-medium tracking-[0.2em] text-gray-400 uppercase">
            <span>Audio</span>
            <span>•</span>
            <span>Intelligence</span>
            <span>•</span>
            <span>Lab</span>
          </div>
        </header>

        {/* Intro */}
        <section className="space-y-6 text-lg leading-relaxed text-gray-800">
          <p>
            Marin Research Lab is an independent audio intelligence research unit. 
            We are building a future where high-fidelity audio generation and transcription 
            are accessible, efficient, and open to everyone.
          </p>
          <p>
            While large-scale models have advanced dramatically, they often remain closed 
            or computationally prohibitive. We bridge this gap by training and fine-tuning 
            specialized models that run on consumer hardware without compromising on quality.
          </p>
          <p>
            We are a team of two, dedicated to the craft of code and weights. 
            Named after Marin Kitagawa, our lab embodies the spirit of passion and 
            uncompromising dedication to one&apos;s interests.
          </p>
        </section>

        {/* Projects Section */}
        <section className="space-y-10">
          <h2 className="text-3xl font-bold text-gray-900">Selected Works</h2>
          
          <div className="space-y-14">
            {projects.map((p) => (
              <div key={p.id} className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-bold text-gray-900 italic">
                    {p.title}
                  </h3>
                  <span className="text-xs font-sans text-gray-400 tracking-widest uppercase">{p.tags[0]}</span>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {p.description}
                </p>
                <div className="pt-2">
                  <Link href={p.link} className="text-base font-sans text-gray-500 hover:text-accent transition-colors border-b border-gray-200 hover:border-accent pb-0.5">
                    View Project &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Philosophy / Mission */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900">Science is better when shared</h2>
          <div className="space-y-6 text-lg leading-relaxed text-gray-800">
            <p>
              <em className="text-gray-600">Scientific progress is a collective effort.</em> We believe that we&apos;ll most effectively advance 
              the field of audio AI by collaborating with the wider community. We think sharing our work 
              will not only benefit the public, but also improve our own research culture.
            </p>
            <p>
              We release our models, datasets, and training code under permissive open-source licenses. 
              No corporate gatekeeping. Just pure research.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 pb-10 border-t border-gray-100 mt-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-base font-sans text-gray-500">
            <div className="flex gap-8">
              <a href="#" className="hover:text-gray-900 transition-colors">Twitter</a>
              <a href="#" className="hover:text-gray-900 transition-colors">GitHub</a>
              <a href="#" className="hover:text-gray-900 transition-colors">HuggingFace</a>
            </div>
            <div>
              &copy; 2025 Marin Research
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
