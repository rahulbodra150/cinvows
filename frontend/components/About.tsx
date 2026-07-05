"use client";

import { motion } from "motion/react";
import { Camera, Film, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const stats = [
    { icon: Camera, label: "Years Experience", value: "8+" },
    { icon: Film, label: "Weddings Covered", value: "200+" },
    { icon: Award, label: "Awards Won", value: "15+" },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-16 text-white">
            About CineVows
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-sm">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1636293875439-b3125c0f1fc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjB3b3Jrc3BhY2UlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM2NjMyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Wedding Photographer"
                  className="w-full h-[500px] object-cover"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <p className="text-lg text-white/80 leading-relaxed">
                We are a team of professional wedding photographers and videographers
                specializing in cinematic storytelling. Our goal is to capture
                emotions, real moments, and unforgettable memories through
                beautiful photography and films.
              </p>
              <p className="text-lg text-white/80 leading-relaxed">
                Every wedding is unique, and we believe in crafting visual
                narratives that reflect your personality and the essence of your
                special day. From intimate ceremonies to grand celebrations, we&apos;re
                dedicated to preserving your precious moments in timeless imagery.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="flex justify-center mb-2">
                      <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm">
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="text-2xl text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
