"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import Masonry from "react-responsive-masonry";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { apiClient, type ClientProject } from "@/lib/api";
import { clientProjects as fallbackProjects } from "@/data/clientProjects";
import { Play } from "lucide-react";

const categories = ["All", "Weddings", "Pre Wedding", "Cinematic Films"];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<ClientProject[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    apiClient
      .getProjects(activeCategory !== "All" ? activeCategory : undefined)
      .then((data) => setProjects(data))
      .catch(() => {
        // Fallback to hardcoded data if API is unavailable
        const filtered =
          activeCategory === "All"
            ? fallbackProjects
            : fallbackProjects.filter((p) => p.category === activeCategory);
        setProjects(filtered as unknown as ClientProject[]);
      })
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const filteredProjects = projects;

  const openProject = (projectId: string | number) => {
    router.push(`/project/${projectId}`);
  };

  return (
    <section id="portfolio" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            Our Work
          </h2>
          <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed">
            Explore our curated collection of love stories, featuring photo highlights and cinematic wedding films
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full transition-all border ${
                  activeCategory === category
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-white border-white/30 hover:border-white hover:bg-white/10"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Client Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Masonry 
                columnsCount={3} 
                gutter="16px"
                className="masonry-grid"
              >
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={(project as any)._id || (project as any).id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="relative group cursor-pointer overflow-hidden rounded-sm"
                    onClick={() => openProject((project as any)._id || (project as any).id)}
                  >
                    <ImageWithFallback
                      src={project.coverImage}
                      alt={project.clientNames}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Video Badge */}
                    {project.hasWeddingFilm && (
                      <div className="absolute top-4 right-4 bg-white text-black p-2 rounded-full shadow-lg z-10">
                        <Play className="h-5 w-5" fill="black" />
                      </div>
                    )}

                    {/* Hover overlay with client info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                      <div className="text-center px-4">
                        <p className="text-white text-xl md:text-2xl mb-1 font-serif">{project.clientNames}</p>
                        <p className="text-white/90 text-sm mb-1">{project.location}</p>
                        <p className="text-white/80 text-xs uppercase tracking-wider">{project.category}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </Masonry>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
