"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link: string;
  index: number;
}

export function ProjectCard({ title, description, tags, link, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative border border-black bg-white p-6 hover:border-accent transition-colors duration-300 h-full flex flex-col"
    >
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ArrowUpRight className="w-5 h-5 text-accent" />
      </div>
      <div className="mb-6">
        <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed font-mono">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] uppercase tracking-wider border border-border px-2 py-1 text-muted-foreground font-mono">
            {tag}
          </span>
        ))}
      </div>
      <Link href={link} className="absolute inset-0 z-10" aria-label={`View project ${title}`} />
    </motion.div>
  );
}
