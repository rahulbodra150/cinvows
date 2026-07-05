"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";
import { apiClient } from "@/lib/api";

type FormData = {
  name: string;
  phone: string;
  email: string;
  weddingDate: string;
  location: string;
  eventType: string;
  budget: string;
  message: string;
};

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    if (!data.eventType) {
      toast.error("Please select an event type.");
      return;
    }
    if (!data.budget) {
      toast.error("Please select a budget range.");
      return;
    }
    setIsSubmitting(true);
    try {
      await apiClient.submitQuote(data);
      toast.success("Quote request sent successfully! We'll get back to you soon.");
      reset();
    } catch {
      toast.error("Failed to send quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quote" className="py-24 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            Request a Quote
          </h2>
          <p className="text-center text-white/60 mb-12 leading-relaxed">
            Fill out the form below and we&apos;ll get back to you within 24 hours
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#1A1A1A] border border-white/10 rounded-lg p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">Name *</Label>
                <Input id="name" {...register("name", { required: "Name is required" })} className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40" placeholder="Your full name" />
                {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">Phone Number *</Label>
                  <Input id="phone" {...register("phone", { required: "Phone number is required" })} className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40" placeholder="+91 98765 43210" />
                  {errors.phone && <p className="text-red-400 text-sm">{errors.phone.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email *</Label>
                  <Input id="email" type="email" {...register("email", { required: "Email is required", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email" } })} className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40" placeholder="your@email.com" />
                  {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="weddingDate" className="text-white">Wedding Date *</Label>
                  <Input id="weddingDate" type="date" {...register("weddingDate", { required: "Wedding date is required" })} className="bg-[#0A0A0A] border-white/10 text-white" />
                  {errors.weddingDate && <p className="text-red-400 text-sm">{errors.weddingDate.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-white">Location *</Label>
                  <Input id="location" {...register("location", { required: "Location is required" })} className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40" placeholder="City, State" />
                  {errors.location && <p className="text-red-400 text-sm">{errors.location.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="eventType" className="text-white">Event Type *</Label>
                  <Select onValueChange={(value) => setValue("eventType", value)}>
                    <SelectTrigger className="bg-[#0A0A0A] border-white/10 text-white"><SelectValue placeholder="Select event type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wedding">Wedding</SelectItem>
                      <SelectItem value="pre-wedding">Pre-Wedding Shoot</SelectItem>
                      <SelectItem value="engagement">Engagement</SelectItem>
                      <SelectItem value="reception">Reception</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="other">Other Event</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.eventType && <p className="text-red-400 text-sm">{errors.eventType.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget" className="text-white">Budget Range *</Label>
                  <Select onValueChange={(value) => setValue("budget", value)}>
                    <SelectTrigger className="bg-[#0A0A0A] border-white/10 text-white"><SelectValue placeholder="Select budget" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-25k">Under ₹25,000</SelectItem>
                      <SelectItem value="25k-50k">₹25,000 - ₹50,000</SelectItem>
                      <SelectItem value="50k-100k">₹50,000 - ₹1,00,000</SelectItem>
                      <SelectItem value="over-100k">Over ₹1,00,000</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.budget && <p className="text-red-400 text-sm">{errors.budget.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white">Message</Label>
                <Textarea id="message" {...register("message")} className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40 min-h-[120px]" placeholder="Tell us more about your event..." />
              </div>

              <Button type="submit" size="lg" className="w-full bg-white text-black hover:bg-white/90" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Request Quote"}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
