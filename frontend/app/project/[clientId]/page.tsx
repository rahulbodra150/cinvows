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



      {/* Photo Gallery Grid */}
      <div className="w-full pt-20">
        <div className="columns-1 sm:columns-2 md:columns-3 gap-2 p-2">
          {project.highlights.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden break-inside-avoid mb-2"
            >
              <div className="w-full bg-[#1A1A1A] rounded-sm overflow-hidden">
                <ImageWithFallback
                  src={image}
                  alt={`${project.clientNames} - Photo ${index + 1}`}
                  className="w-full h-auto max-h-[70vh] object-cover block"
                />
              </div>
            </motion.div>
          ))}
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
