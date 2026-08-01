"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import Masonry from "react-responsive-masonry";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { apiClient, type ClientProject } from "@/lib/api";
import { clientProjects as fallbackProjects } from "@/data/clientProjects";
import { Play } from "lucide-react";

const categories = ["All", "Weddings", "Pre Wedding", "Cinematic Films"];

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<ClientProject[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setLoading(true);
    apiClient
      .getProjects(activeCategory !== "All" ? activeCategory : undefined)
      .then((data) => setProjects(data))
      .catch(() => {
        const filtered =
          activeCategory === "All"
            ? fallbackProjects
            : fallbackProjects.filter((p) => p.category === activeCategory);
        setProjects(filtered as unknown as ClientProject[]);
      })
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const openProject = (projectId: string | number) => {
    router.push(`/project/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navigation />

      <div className="pt-32 pb-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl text-center mb-6 text-white">
              Our Work
            </h1>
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
                  className={`px-6 py-2.5 rounded-full transition-all border ${activeCategory === category
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-white border-white/30 hover:border-white hover:bg-white/10"
                    }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>

            {/* Projects Grid */}
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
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
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
