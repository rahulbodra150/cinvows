"use client";

import { Instagram, Facebook, Twitter, Mail, Phone } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

interface FooterProps {
  onScrollTo?: (section: string) => void;
}

export function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const pathname = usePathname();

  const navigationLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Services", id: "services" },
    { label: "Pricing", id: "pricing" },
    { label: "Contact", id: "contact" },
  ];

  const socialLinks = [
    { icon: Instagram, link: "https://instagram.com", label: "Instagram" },
    { icon: Facebook, link: "https://facebook.com", label: "Facebook" },
    { icon: Twitter, link: "https://twitter.com", label: "Twitter" },
  ];

  const handleNavClick = (id: string) => {
    // If we're not on the home page, navigate to home first
    if (pathname !== "/") {
      router.push("/");
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offset = id === "hero" ? 0 : 80;
          window.scrollTo({
            top: offsetTop - offset,
            behavior: "smooth",
          });
        }
      }, 100);
    } else if (onScrollTo) {
      // We're on the home page, use the scroll function
      onScrollTo(id);
    }
  };

  return (
    <footer className="bg-black border-t border-white/10 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl text-white mb-4 font-serif italic">CineVows</h3>
            <p className="text-white/60 mb-4">
              Professional wedding photographer and videographer specializing in
              cinematic storytelling. Capturing moments that last forever.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+919876543210"
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@cinevows.com"
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  hello@cinevows.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-white/60">
            © {currentYear} CineVows. All rights reserved. Crafted with love and passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
