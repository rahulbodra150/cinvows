"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Camera, Heart, Film, Building2, Calendar, Plane, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { apiClient, type Service as ServiceType } from "@/lib/api";

const iconMap: Record<string, LucideIcon> = {
  Camera, Heart, Film, Building2, Calendar, Plane,
};

const fallbackServices = [
  { icon: "Camera", title: "Wedding Photography", description: "Capture every beautiful moment of your special day with stunning, high-quality photography.", price: "Starting at ₹20,000" },
  { icon: "Heart", title: "Pre Wedding Shoot", description: "Romantic and creative pre-wedding photoshoots at stunning locations to tell your love story.", price: "Starting at ₹15,000" },
  { icon: "Film", title: "Wedding Cinematic Film", description: "Professional cinematic films that bring your wedding memories to life with emotion and artistry.", price: "Starting at ₹35,000" },
  { icon: "Building2", title: "Commercial Shoot", description: "High-end commercial photography for brands, products, and corporate events.", price: "Starting at ₹25,000" },
  { icon: "Calendar", title: "Event Coverage", description: "Complete coverage of any event, from birthdays to corporate gatherings.", price: "Starting at ₹12,000" },
  { icon: "Plane", title: "Drone Videography", description: "Stunning aerial shots and perspectives with professional drone cinematography.", price: "Starting at ₹18,000" },
];

export function Services() {
  const [services, setServices] = useState(fallbackServices);

  useEffect(() => {
    apiClient
      .getServices()
      .then((data) => {
        if (data && data.length > 0) {
          setServices(data.map((s: ServiceType) => ({ icon: s.icon, title: s.title, description: s.description, price: s.price })));
        }
      })
      .catch(() => { /* keep fallback */ });
  }, []);
  return (
    <section id="services" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            Our Services
          </h2>
          <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed">
            Professional photography and videography services tailored to your needs
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Camera;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full bg-[#1A1A1A] border-white/10 hover:border-white/30 hover:shadow-lg transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-2">
                        <div className="p-3 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-white">{service.title}</CardTitle>
                      <CardDescription className="text-white/60">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white/80">{service.price}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
