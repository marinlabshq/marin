"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function SeionPage() {
  return (
    <div className="min-h-screen px-8 pb-8 pt-2 md:px-16 md:pb-16 md:pt-4 lg:px-32 lg:pb-32 lg:pt-8 flex justify-center bg-background">
      <motion.main 
        className="w-full max-w-[720px] space-y-12"
        layoutId="card-seion"
      >
        
        {/* Navigation */}
        <nav className="pt-2">
          <Link href="/" className="text-sm font-sans text-gray-400 hover:text-black transition-colors uppercase tracking-widest">
            &larr; Back to Lab
          </Link>
        </nav>

        {/* Header */}
        <header className="space-y-6">
          <motion.h1 
            className="text-5xl md:text-7xl font-serif font-medium tracking-tighter text-black leading-none"
            layoutId="title-seion"
          >
            Seion（声音）
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl font-serif italic text-gray-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            “voice + tone/sound” — A controlled voice-tone entity.
          </motion.p>
        </header>

        {/* Content Placeholder */}
        <motion.section 
          className="space-y-8 text-lg leading-relaxed text-gray-800 border-t border-gray-200 pt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="p-8 bg-white border border-gray-100 rounded-lg text-center space-y-4">
            <p className="font-mono text-sm text-gray-400">
              [ Project Status: In Development ]
            </p>
            <p>
              Documentation, model weights, and demos will be released here soon.
            </p>
          </div>
        </motion.section>

      </motion.main>
    </div>
  );
}
