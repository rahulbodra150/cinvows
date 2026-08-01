"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { apiClient, type ClientProject } from "@/lib/api";
import { clientProjects as fallbackProjects } from "@/data/clientProjects";
import { Play } from "lucide-react";

export function Portfolio() {
  const [projects, setProjects] = useState<ClientProject[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    apiClient
      .getProjects()
      .then((data) => setProjects(data))
      .catch(() => {
        // Fallback to hardcoded data if API is unavailable
        setProjects(fallbackProjects as unknown as ClientProject[]);
      })
      .finally(() => setLoading(false));
  }, []);

  const openProject = (projectId: string | number) => {
    router.push(`/project/${projectId}`);
  };

  return (
    <section id="portfolio" className="py-24 bg-[#0A0A0A] px-4">
      <div className="container mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl text-center mb-6 text-white px-4">
          Our Work
        </h2>
        <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed px-4">
          Explore our curated collection of love stories, featuring photo highlights and cinematic wedding films
        </p>

        {/* Client Projects Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1">
            {projects.map((project, index) => (
              <motion.div
                key={(project as any)._id || (project as any).id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative group cursor-pointer overflow-hidden"
                onClick={() => openProject((project as any)._id || (project as any).id)}
              >
                <div className="w-full h-full bg-[#1A1A1A]">
                  <ImageWithFallback
                    src={project.coverImage}
                    alt={project.clientNames}
                    className="w-full h-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-110 block"
                  />
                </div>

                {/* Video Badge */}
                {project.hasWeddingFilm && (
                  <div className="absolute top-4 right-4 bg-white/90 text-black p-2 rounded-full shadow-lg z-10">
                    <Play className="h-5 w-5" fill="black" />
                  </div>
                )}

                {/* Hover overlay with client info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                  <div className="text-center px-4">
                    <p className="text-white text-xl md:text-2xl mb-1 font-serif">{project.clientNames}</p>
                    <p className="text-white/90 text-sm mb-1">{project.location}</p>
                    <p className="text-white/80 text-xs uppercase tracking-wider">{project.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  );
}
