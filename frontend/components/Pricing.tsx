"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { apiClient, type PricingPlan as PricingPlanType } from "@/lib/api";

interface PricingProps {
  onScrollTo?: (section: string) => void;
}

const fallbackPlans = [
  {
    name: "Basic Wedding Package",
    price: "₹25,000",
    description: "Perfect for intimate weddings",
    features: [
      "1 Day Coverage",
      "200 Edited Photos",
      "Highlight Video (3-5 mins)",
      "Online Gallery",
      "Digital Downloads",
    ],
    popular: false,
  },
  {
    name: "Premium Wedding Package",
    price: "₹60,000",
    description: "Most popular choice for weddings",
    features: [
      "2 Day Coverage",
      "500 Edited Photos",
      "Cinematic Wedding Film (15-20 mins)",
      "Drone Shots",
      "Online Gallery",
      "Digital Downloads",
      "Photo Album (30 pages)",
    ],
    popular: true,
  },
  {
    name: "Luxury Wedding Package",
    price: "₹1,20,000",
    description: "Complete coverage for grand weddings",
    features: [
      "Full Wedding Coverage (3-4 Days)",
      "1000+ Edited Photos",
      "Cinematic Wedding Film (30+ mins)",
      "Pre Wedding Shoot Included",
      "Drone Shots",
      "Online Gallery",
      "Digital Downloads",
      "Premium Photo Album (50 pages)",
      "Video Album",
      "Same Day Edit",
    ],
    popular: false,
  },
];

export function Pricing({ onScrollTo }: PricingProps) {
  const [pricingPlans, setPricingPlans] = useState(fallbackPlans);

  useEffect(() => {
    apiClient
      .getPricing()
      .then((data) => {
        if (data && data.length > 0) {
          setPricingPlans(data.map((p: PricingPlanType) => ({ name: p.name, price: p.price, description: p.description, features: p.features, popular: p.popular })));
        }
      })
      .catch(() => { /* keep fallback */ });
  }, []);
  return (
    <section id="pricing" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            Pricing Packages
          </h2>
          <p className="text-center text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed">
            Choose the perfect package for your special day
          </p>

          <div className={`grid gap-8 ${pricingPlans.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-3'}`}>
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-sm z-10">
                    Most Popular
                  </div>
                )}
                <Card
                  className={`h-full ${
                    plan.popular
                      ? "bg-[#1A1A1A] border-white border-2 shadow-lg"
                      : "bg-[#1A1A1A] border-white/10"
                  } hover:shadow-xl transition-all duration-300`}
                >
                  <CardHeader>
                    <CardTitle className="text-white text-2xl">{plan.name}</CardTitle>
                    <CardDescription className="text-white/60">
                      {plan.description}
                    </CardDescription>
                    <div className="pt-4">
                      <span className="text-4xl text-white">{plan.price}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-white flex-shrink-0 mt-0.5" />
                          <span className="text-white/70">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-white text-black hover:bg-white/90"
                          : "bg-transparent text-white border-2 border-white hover:bg-white hover:text-black"
                      }`}
                      onClick={() => onScrollTo && onScrollTo("quote")}
                    >
                      Get Quote
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <p className="text-white/60 mb-4">
              Need a custom package? Let&apos;s discuss your requirements
            </p>
            <Button
              size="lg"
              onClick={() => onScrollTo && onScrollTo("quote")}
              className="bg-white text-black hover:bg-white/90"
            >
              Request Custom Quote
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
