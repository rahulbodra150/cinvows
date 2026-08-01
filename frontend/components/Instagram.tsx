"use client";
import { motion } from "motion/react";
import { Instagram as InstagramIcon } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

const instagramPhotos = [
  "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?w=400&h=600&fit=crop", // vertical
  "https://images.unsplash.com/photo-1680490958064-14ed3acf3498?w=600&h=400&fit=crop", // horizontal
  "https://images.unsplash.com/photo-1766113482635-832ecc8ce8fa?w=400&h=400&fit=crop", // square
  "https://images.unsplash.com/photo-1751615072331-7d6e8faa934d?w=400&h=550&fit=crop", // vertical
  "https://images.unsplash.com/photo-1584126467121-0db1e6bb47a7?w=600&h=350&fit=crop", // horizontal
  "https://images.unsplash.com/photo-1764380747302-db8de46be9b4?w=400&h=600&fit=crop", // vertical
  "https://images.unsplash.com/photo-1555475809-0cc59e0f1a6c?w=400&h=400&fit=crop", // square
  "https://images.unsplash.com/photo-1716285275216-0b87ae46c067?w=600&h=450&fit=crop", // horizontal
];

export function Instagram() {
  return (
    <section id="instagram" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <InstagramIcon className="h-8 w-8 text-white" />
              <h2 className="text-4xl md:text-5xl text-white">
                Follow on Instagram
              </h2>
            </div>
            <p className="text-white/60 mb-4">
              @cinevows_photography
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-white/70 transition-colors"
            >
              View Profile →
            </a>
          </div>

          <div className="columns-2 md:columns-4 gap-2">
            {instagramPhotos.map((post, index) => (
              <motion.a
                key={index}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative group overflow-hidden block mb-2 break-inside-avoid"
              >
                <ImageWithFallback
                  src={post}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <InstagramIcon className="h-8 w-8 text-white" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
