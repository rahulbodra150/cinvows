"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { apiClient, type Testimonial as TestimonialType } from "@/lib/api";

const fallbackTestimonials = [
  {
    name: "Priya & Rahul",
    role: "Wedding Couple",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "Rahul captured our wedding beautifully. Every moment feels alive in the photos. His cinematic approach made our wedding film look like a movie. Highly recommended!",
  },
  {
    name: "Anjali Sharma",
    role: "Bride",
    image: "https://i.pravatar.cc/150?img=9",
    rating: 5,
    text: "The pre-wedding shoot was amazing! He made us feel so comfortable and the locations he chose were stunning. The photos turned out better than we could have imagined.",
  },
  {
    name: "Vikram & Neha",
    role: "Wedding Couple",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    text: "Professional, creative, and attentive to detail. Our wedding album is a treasure we'll cherish forever. The drone shots were absolutely breathtaking!",
  },
  {
    name: "Kavita Patel",
    role: "Mother of Bride",
    image: "https://i.pravatar.cc/150?img=20",
    rating: 5,
    text: "He captured all the emotions and candid moments perfectly. Even the smallest details were photographed beautifully. Worth every penny!",
  },
  {
    name: "Arjun & Meera",
    role: "Wedding Couple",
    image: "https://i.pravatar.cc/150?img=15",
    rating: 5,
    text: "The cinematic wedding film brought tears to our eyes. It's like reliving our special day. His storytelling through visuals is exceptional.",
  },
  {
    name: "Sandeep Kumar",
    role: "Groom",
    image: "https://i.pravatar.cc/150?img=33",
    rating: 5,
    text: "From the engagement to the reception, every event was captured perfectly. The team was professional, punctual, and delivered beyond expectations.",
  },
];

export function Testimonials() {
  const [testimonials, setTestimonials] = useState(fallbackTestimonials);

  useEffect(() => {
    apiClient
      .getTestimonials()
      .then((data) => {
        if (data && data.length > 0) {
          setTestimonials(data.map((t: TestimonialType) => ({ name: t.name, role: t.role, image: t.image, rating: t.rating, text: t.text })));
        }
      })
      .catch(() => { /* keep fallback */ });
  }, []);
  return (
    <section id="testimonials" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            Client Testimonials
          </h2>
          <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed">
            Hear what our happy couples have to say about their experience
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full bg-[#1A1A1A] border-white/10 hover:border-white/30 hover:shadow-lg transition-all duration-300">
                  <CardContent className="pt-6">
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-white text-white"
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-white/70 mb-6 italic">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={testimonial.image} alt={testimonial.name} />
                        <AvatarFallback className="bg-white/20 text-white">
                          {testimonial.name.split(" ")[0][0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-white">{testimonial.name}</p>
                        <p className="text-sm text-white/60">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
