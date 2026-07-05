"use client";

import { use, useEffect, useState } from "react";
import { motion } from "motion/react";
import { Copy, Instagram } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { apiClient, type ClientProject } from "@/lib/api";
import { clientProjects } from "@/data/clientProjects";

export default function ClientProjectPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const [project, setProject] = useState<ClientProject | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    // Try fetching from API first (MongoDB ObjectID)
    apiClient
      .getProject(clientId)
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback to hardcoded data by numeric ID
        const numericId = parseInt(clientId);
        const fallback = clientProjects.find((p) => p.id === numericId);
        if (fallback) {
          setProject(fallback as unknown as ClientProject);
        } else {
          setNotFound(true);
        }
        setLoading(false);
      });
  }, [clientId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/60">Loading project...</p>
        </div>
      </div>
    );
  }

  if (notFound || !project) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl text-white mb-4">Project Not Found</h1>
          <a href="/" className="text-white/60 hover:text-white">Return Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Navigation */}
      <Navigation />

      {/* Client Names Header */}
      <div className="pt-32 pb-16 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl text-center text-white font-serif"
        >
          {project.clientNames}
        </motion.h1>
      </div>

      {/* Videos Section - Side by Side */}
      {project.hasWeddingFilm && (
        <div className="px-4 pb-16">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Wedding Teaser */}
              {project.weddingTeaserUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative group"
                >
                  <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-xl">
                    <iframe
                      src={project.weddingTeaserUrl}
                      title={`${project.clientNames} | Wedding Teaser`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {/* Video Label */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-md shadow-lg flex items-center gap-2">
                    <span className="text-[#0A0A0A] text-sm font-medium">
                      {project.clientNames} | Wedding Teaser
                    </span>
                    <button
                      className="text-[#666] hover:text-black transition-colors"
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                      }}
                      title="Copy link"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  {/* Watch on YouTube badge */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded text-[#0A0A0A] text-xs flex items-center gap-2">
                    Watch on
                    <svg className="h-4 w-auto" viewBox="0 0 90 20" fill="currentColor">
                      <path d="M27.9727 3.12324C27.6435 1.89323 26.6768 0.926623 25.4468 0.597366C23.2197 2.24288e-07 14.285 0 14.285 0C14.285 0 5.35042 2.24288e-07 3.12323 0.597366C1.89323 0.926623 0.926623 1.89323 0.597366 3.12324C2.24288e-07 5.35042 0 10 0 10C0 10 2.24288e-07 14.6496 0.597366 16.8768C0.926623 18.1068 1.89323 19.0734 3.12323 19.4026C5.35042 20 14.285 20 14.285 20C14.285 20 23.2197 20 25.4468 19.4026C26.6768 19.0734 27.6435 18.1068 27.9727 16.8768C28.5701 14.6496 28.5701 10 28.5701 10C28.5701 10 28.5677 5.35042 27.9727 3.12324Z" />
                      <path d="M11.4253 14.2854L18.8477 10.0004L11.4253 5.71533V14.2854Z" fill="#0A0A0A" />
                    </svg>
                  </div>
                </motion.div>
              )}

              {/* Wedding Film */}
              {project.weddingFilmUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative group"
                >
                  <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-xl">
                    <iframe
                      src={project.weddingFilmUrl}
                      title={`${project.clientNames} | Wedding Film`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {/* Video Label */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-md shadow-lg flex items-center gap-2">
                    <span className="text-[#0A0A0A] text-sm font-medium">
                      {project.clientNames} | Wedding Film
                    </span>
                    <button
                      className="text-[#666] hover:text-black transition-colors"
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                      }}
                      title="Copy link"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  {/* Watch on YouTube badge */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded text-[#0A0A0A] text-xs flex items-center gap-2">
                    Watch on
                    <svg className="h-4 w-auto" viewBox="0 0 90 20" fill="currentColor">
                      <path d="M27.9727 3.12324C27.6435 1.89323 26.6768 0.926623 25.4468 0.597366C23.2197 2.24288e-07 14.285 0 14.285 0C14.285 0 5.35042 2.24288e-07 3.12323 0.597366C1.89323 0.926623 0.926623 1.89323 0.597366 3.12324C2.24288e-07 5.35042 0 10 0 10C0 10 2.24288e-07 14.6496 0.597366 16.8768C0.926623 18.1068 1.89323 19.0734 3.12323 19.4026C5.35042 20 14.285 20 14.285 20C14.285 20 23.2197 20 25.4468 19.4026C26.6768 19.0734 27.6435 18.1068 27.9727 16.8768C28.5701 14.6496 28.5701 10 28.5701 10C28.5701 10 28.5677 5.35042 27.9727 3.12324Z" />
                      <path d="M11.4253 14.2854L18.8477 10.0004L11.4253 5.71533V14.2854Z" fill="#0A0A0A" />
                    </svg>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Photo Gallery Grid */}
      <div className="px-4 pb-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {project.highlights.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.05 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -8 }}
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#1A1A1A]">
                  <ImageWithFallback
                    src={image}
                    alt={`${project.clientNames} - Photo ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t border-white/10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="text-3xl font-serif italic mb-2 text-white">tlt</div>
              <p className="text-sm text-white/50">© 2026 The Timeless Tale. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
