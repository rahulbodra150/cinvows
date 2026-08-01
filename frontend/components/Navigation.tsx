"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X, Instagram } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

interface NavigationProps {
  onScrollTo?: (section: string) => void;
}

export function Navigation({ onScrollTo }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "hero", href: null },
    { label: "Work", id: "portfolio", href: "/work" },
    { label: "Contact Us", id: "contact", href: null },
  ];

  const handleClick = (item: { id: string; href: string | null }) => {
    // If item has a dedicated page, navigate there
    if (item.href) {
      router.push(item.href);
      setIsMobileMenuOpen(false);
      return;
    }

    const id = item.id;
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
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    router.push("/");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-lg shadow-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Left Navigation */}
            <div className="hidden md:flex items-center gap-8 flex-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item)}
                  className="text-white hover:text-white/70 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Center Logo */}
            <motion.div
              className="text-3xl font-serif italic text-white cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={handleLogoClick}
            >
              tlt
            </motion.div>

            {/* Right - Instagram */}
            <div className="hidden md:flex items-center justify-end gap-8 flex-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/70 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          className="fixed inset-0 z-40 bg-[#0A0A0A] md:hidden"
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item)}
                className="text-2xl text-white hover:text-white/70 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-white/70 transition-colors"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
