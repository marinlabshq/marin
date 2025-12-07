"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const projects = [
  {
    id: "01",
    title: "Seion（声音）",
    description: "“voice + tone/sound” — A controlled voice-tone entity.",
    tags: ["voice", "tone", "entity"],
    link: "/seion",
    layoutId: "seion",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen px-8 pb-8 pt-2 md:px-16 md:pb-16 md:pt-4 lg:px-32 lg:pb-32 lg:pt-8 flex justify-center bg-background">
      <main className="w-full max-w-[720px] space-y-20">
        
        {/* Header */}
        <header className="text-center pt-2 pb-12">
          <div className="relative inline-block">
            <h1 className="text-6xl md:text-8xl font-serif font-medium tracking-tighter text-black leading-none">
              Marin
            </h1>
            <span className="absolute -right-6 -bottom-3 md:-right-10 md:-bottom-5 text-2xl md:text-3xl font-serif italic text-accent rotate-[-5deg]">
              Research
            </span>
          </div>
          <div className="mt-6 flex justify-center gap-6 text-sm font-sans font-medium tracking-[0.2em] text-gray-400 uppercase">
            <span>Artificial</span>
            <span>•</span>
            <span>Intelligence</span>
            <span>•</span>
            <span>Lab</span>
          </div>
        </header>

        {/* Thesis / Mission */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900">Science is better when shared</h2>
          <div className="space-y-6 text-lg leading-relaxed text-gray-800">
            <p>
              Marin Research is an open collective dedicated to accessible AI research. We are a small team, 
              but we welcome anyone who wants to contribute to the open-source ecosystem to join us.
            </p>
            <p>
              Our thesis is that meaningful research doesn&apos;t require a supercomputer. We focus on building 
              small, competitive models that aim to match the utility of frontier systems at a fraction of the cost. 
              We believe that efficiency is just as important as scale.
            </p>
            <p>
              We currently operate on personal funds and limited compute. This constraint forces us to be creative 
              and resourceful. We share our work openly—not because we have all the answers, but because we believe 
              in the value of community and the joy of building together.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section className="space-y-10">
          <h2 className="text-3xl font-bold text-gray-900">Selected Works</h2>
          
          <div className="space-y-14">
            {projects.map((p) => (
              <motion.div 
                key={p.id} 
                className="space-y-3 group cursor-pointer"
                layoutId={p.layoutId ? `card-${p.layoutId}` : undefined}
              >
                <Link href={p.link} className="block">
                  <div className="flex items-baseline justify-between">
                    <motion.h3 
                      className="text-xl font-bold text-gray-900 italic group-hover:text-accent transition-colors"
                      layoutId={p.layoutId ? `title-${p.layoutId}` : undefined}
                    >
                      {p.title}
                    </motion.h3>
                    <span className="text-xs font-sans text-gray-400 tracking-widest uppercase">{p.tags[0]}</span>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mt-3">
                    {p.description}
                  </p>
                  <div className="pt-2">
                    <span className="text-base font-sans text-gray-500 group-hover:text-accent transition-colors border-b border-gray-200 group-hover:border-accent pb-0.5">
                      View Project &rarr;
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 pb-10 border-t border-gray-100 mt-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-base font-sans text-gray-500">
            <div className="flex gap-8">
              <a href="https://x.com/marinlabshq" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">Twitter</a>
              <a href="https://github.com/marinlabshq" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">GitHub</a>
              <a href="https://huggingface.co/marinlabs" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">HuggingFace</a>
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
