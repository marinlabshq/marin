"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center pt-20 relative overflow-hidden">
      {/* Subtle background element - abstract reference to Marin */}
      <div className="absolute -right-20 top-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl relative z-10"
      >
        <h1 className="text-7xl md:text-9xl font-serif font-medium leading-[0.85] mb-12 tracking-tight">
          Researching <br />
          <span className="text-accent italic">Audio</span> Intelligence.
        </h1>
        <div className="flex flex-col md:flex-row gap-8 md:items-end border-l-2 border-accent pl-6">
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-mono leading-relaxed">
            Marin is a non-profit research lab. We build open-source SOTA models for audio generation and transcription.
          </p>
          <div className="text-sm font-mono text-black">
            EST. 2025 <br />
            TOKYO / CYBERSPACE
          </div>
        </div>
      </motion.div>
    </section>
  );
}
