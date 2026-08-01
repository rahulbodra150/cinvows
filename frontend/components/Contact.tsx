"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api";

const fallbackContactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    link: "tel:+919876543210",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@cinevows.com",
    link: "mailto:hello@cinevows.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mumbai, Maharashtra, India",
    link: null,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@cinevows_photography",
    link: "https://instagram.com",
  },
];

const socialLinks = [
  { icon: Instagram, link: "https://instagram.com", label: "Instagram" },
  { icon: Facebook, link: "https://facebook.com", label: "Facebook" },
  { icon: Twitter, link: "https://twitter.com", label: "Twitter" },
];

export function Contact() {
  const [contactInfo, setContactInfo] = useState(fallbackContactInfo);
  const [whatsappPhone, setWhatsappPhone] = useState("918709466437");

  useEffect(() => {
    apiClient.getAllConfig().then((data) => {
      if (data) {
        const phone = data.contact_phone || "+91 98765 43210";
        setContactInfo([
          {
            icon: Phone,
            label: "Phone",
            value: phone,
            link: `tel:${phone.replace(/\s/g, "")}`,
          },
          {
            icon: Mail,
            label: "Email",
            value: data.contact_email || "hello@cinevows.com",
            link: `mailto:${data.contact_email || "hello@cinevows.com"}`,
          },
          {
            icon: MapPin,
            label: "Location",
            value: data.contact_location || "Mumbai, Maharashtra, India",
            link: null,
          },
          {
            icon: Instagram,
            label: "Instagram",
            value: data.contact_instagram || "@cinevows_photography",
            link: data.contact_instagram_url || "https://instagram.com",
          },
        ]);
        if (data.contact_whatsapp) {
          setWhatsappPhone(data.contact_whatsapp.replace(/\D/g, ""));
        } else if (data.contact_phone) {
          setWhatsappPhone(data.contact_phone.replace(/\D/g, ""));
        }
      }
    }).catch(() => {});
  }, []);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappPhone}?text=Hi, I would like to inquire about your photography services`, "_blank");
  };

  return (
    <section id="contact" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            Get in Touch
          </h2>
          <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed">
            Let's create something beautiful together. Reach out to discuss your project
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-[#1A1A1A] border border-white/10 rounded-lg hover:border-white/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="p-3 rounded-full bg-white/10">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60 mb-1">{item.label}</p>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-white hover:text-white/70 transition-colors"
                        target={item.link.startsWith("http") ? "_blank" : undefined}
                        rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA and Social Links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col justify-center space-y-8"
            >
              {/* WhatsApp Button */}
              <div className="p-8 bg-gradient-to-br from-green-900/50 to-green-800/50 border-2 border-green-700/50 rounded-lg text-center">
                <MessageCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl text-white mb-2">Quick Inquiry</h3>
                <p className="text-white/70 mb-6">
                  Message us on WhatsApp for instant response
                </p>
                <Button
                  size="lg"
                  onClick={handleWhatsApp}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  WhatsApp Us
                </Button>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xl text-white mb-4 text-center">Follow Us</h3>
                <div className="flex justify-center gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-4 bg-[#1A1A1A] border border-white/10 rounded-full hover:border-white/30 hover:bg-white/10 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="h-6 w-6 text-white" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}