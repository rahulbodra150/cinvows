import Project from "../models/Project.js";
import Service from "../models/Service.js";
import PricingPlan from "../models/PricingPlan.js";
import Testimonial from "../models/Testimonial.js";
import QuoteRequest from "../models/QuoteRequest.js";
import SiteConfig from "../models/SiteConfig.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// ── Projects ──
export const getProjects = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = { isPublished: true };
  if (category && category !== "All") filter.category = category;

  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: projects });
});

import mongoose from "mongoose";

export const getProject = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ success: false, error: "Project not found" });
  }
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, error: "Project not found" });
  }
  res.json({ success: true, data: project });
});

// ── Services ──
export const getServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ isActive: true }).sort({ order: 1 });
  res.json({ success: true, data: services });
});

// ── Pricing ──
export const getPricing = asyncHandler(async (_req, res) => {
  const plans = await PricingPlan.find({ isActive: true }).sort({ order: 1 });
  res.json({ success: true, data: plans });
});

// ── Testimonials ──
export const getTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find({ isPublished: true }).sort({ createdAt: -1 });
  res.json({ success: true, data: testimonials });
});

// ── Quote Requests ──
export const submitQuote = asyncHandler(async (req, res) => {
  const quote = await QuoteRequest.create(req.body);
  res.status(201).json({ success: true, data: quote });
});

// ── Site Config ──
export const getAllConfigs = asyncHandler(async (req, res) => {
  const configs = await SiteConfig.find({});
  const configMap = {};
  configs.forEach((c) => {
    configMap[c.key] = c.value;
  });
  res.json({ success: true, data: configMap });
});

export const getConfig = asyncHandler(async (req, res) => {
  const config = await SiteConfig.findOne({ key: req.params.key });
  if (!config) {
    return res.status(404).json({ success: false, error: "Config not found" });
  }
  res.json({ success: true, data: config.value });
});
