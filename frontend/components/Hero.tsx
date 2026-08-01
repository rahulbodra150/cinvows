"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { apiClient } from "@/lib/api";

interface HeroProps {
  onScrollTo?: (section: string) => void;
}

const DEFAULT_HERO_IMAGE = "https://images.unsplash.com/photo-1652195720148-4f6d3d761aa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwY291cGxlJTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NzM2NjMxODV8MA&ixlib=rb-4.1.0&q=80&w=1080";

export function Hero({ onScrollTo }: HeroProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [heroImage, setHeroImage] = useState(DEFAULT_HERO_IMAGE);

  useEffect(() => {
    apiClient
      .getConfig("hero_banner")
      .then((value) => {
        if (value) setHeroImage(value);
      })
      .catch(() => { /* keep default */ });
  }, []);

  const handleScrollClick = () => {
    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => {
        const element = document.getElementById("portfolio");
        if (element) {
          const offsetTop = element.offsetTop;
          window.scrollTo({
            top: offsetTop - 80,
            behavior: "smooth",
          });
        }
      }, 100);
    } else if (onScrollTo) {
      onScrollTo("portfolio");
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#1a1a1a]">
      {/* Full-Width Hero Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={heroImage}
          alt="Luxury wedding couple"
          className="h-full w-full object-cover"
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-8 text-white tracking-wide">
            Welcome to CineVows
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-base md:text-lg leading-relaxed text-white/90 max-w-3xl mx-auto px-4"
          >
            Your love story is unique, and we believe it deserves to be told in the most timeless and elegant way. At CineVows, we specialize in capturing the magic of weddings—every stolen glance, every heartfelt vow, and every joyful celebration. Our fine art photography and cinematography ensure that your most precious moments are beautifully preserved, allowing you to relive them for a lifetime. With an eye for emotion and a passion for storytelling, we don&apos;t just document weddings—we craft visual poetry. Whether it&apos;s an intimate ceremony or a grand celebration, we create artistic, heartfelt, and luxurious imagery that reflects the essence of your love.
          </motion.p>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          onClick={handleScrollClick}
          className="absolute bottom-12 text-white hover:text-white/70 transition-colors cursor-pointer"
          aria-label="Scroll to portfolio"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-10 w-10" strokeWidth={1.5} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
