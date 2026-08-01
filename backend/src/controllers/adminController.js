import Project from "../models/Project.js";
import Service from "../models/Service.js";
import PricingPlan from "../models/PricingPlan.js";
import Testimonial from "../models/Testimonial.js";
import QuoteRequest from "../models/QuoteRequest.js";
import User from "../models/User.js";
import SiteConfig from "../models/SiteConfig.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// Helper for pagination
const paginate = (query, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;
  return query.skip(skip).limit(limit);
};

// ── Dashboard ──
export const getDashboard = asyncHandler(async (_req, res) => {
  const [totalProjects, totalQuotes, totalTestimonials, newQuotes, recentQuotes] =
    await Promise.all([
      Project.countDocuments(),
      QuoteRequest.countDocuments(),
      Testimonial.countDocuments(),
      QuoteRequest.countDocuments({ status: "new" }),
      QuoteRequest.find().sort({ createdAt: -1 }).limit(5),
    ]);

  res.json({
    success: true,
    data: { totalProjects, totalQuotes, totalTestimonials, newQuotes, recentQuotes },
  });
});

// ── Projects CRUD ──
export const getProjects = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, q } = req.query;
  const filter = q ? { clientNames: { $regex: q, $options: "i" } } : {};
  const total = await Project.countDocuments(filter);
  const projects = await paginate(
    Project.find(filter).sort({ order: 1, createdAt: -1 }),
    { page: +page, limit: +limit }
  );
  res.json({ success: true, data: projects, total, page: +page, limit: +limit });
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json({ success: true, data: project });
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!project) return res.status(404).json({ success: false, error: "Project not found" });
  res.json({ success: true, data: project });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ success: false, error: "Project not found" });
  res.json({ success: true, message: "Project deleted" });
});

// ── Services CRUD ──
export const getServices = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const total = await Service.countDocuments();
  const services = await paginate(Service.find().sort({ order: 1 }), { page: +page, limit: +limit });
  res.json({ success: true, data: services, total, page: +page, limit: +limit });
});

export const createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json({ success: true, data: service });
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!service) return res.status(404).json({ success: false, error: "Service not found" });
  res.json({ success: true, data: service });
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) return res.status(404).json({ success: false, error: "Service not found" });
  res.json({ success: true, message: "Service deleted" });
});

// ── Pricing CRUD ──
export const getPricing = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const total = await PricingPlan.countDocuments();
  const plans = await paginate(PricingPlan.find().sort({ order: 1 }), { page: +page, limit: +limit });
  res.json({ success: true, data: plans, total, page: +page, limit: +limit });
});

export const createPricing = asyncHandler(async (req, res) => {
  const plan = await PricingPlan.create(req.body);
  res.status(201).json({ success: true, data: plan });
});

export const updatePricing = asyncHandler(async (req, res) => {
  const plan = await PricingPlan.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!plan) return res.status(404).json({ success: false, error: "Pricing plan not found" });
  res.json({ success: true, data: plan });
});

export const deletePricing = asyncHandler(async (req, res) => {
  const plan = await PricingPlan.findByIdAndDelete(req.params.id);
  if (!plan) return res.status(404).json({ success: false, error: "Pricing plan not found" });
  res.json({ success: true, message: "Pricing plan deleted" });
});

// ── Testimonials CRUD ──
export const getTestimonials = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const total = await Testimonial.countDocuments();
  const testimonials = await paginate(Testimonial.find().sort({ createdAt: -1 }), { page: +page, limit: +limit });
  res.json({ success: true, data: testimonials, total, page: +page, limit: +limit });
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create(req.body);
  res.status(201).json({ success: true, data: testimonial });
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!testimonial) return res.status(404).json({ success: false, error: "Testimonial not found" });
  res.json({ success: true, data: testimonial });
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) return res.status(404).json({ success: false, error: "Testimonial not found" });
  res.json({ success: true, message: "Testimonial deleted" });
});

// ── Quotes ──
export const getQuotes = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status } = req.query;
  const filter = status ? { status } : {};
  const total = await QuoteRequest.countDocuments(filter);
  const quotes = await paginate(QuoteRequest.find(filter).sort({ createdAt: -1 }), { page: +page, limit: +limit });
  res.json({ success: true, data: quotes, total, page: +page, limit: +limit });
});

export const updateQuoteStatus = asyncHandler(async (req, res) => {
  const quote = await QuoteRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!quote) return res.status(404).json({ success: false, error: "Quote not found" });
  res.json({ success: true, data: quote });
});

// ── Users ──
export const getUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const total = await User.countDocuments();
  const users = await paginate(User.find().sort({ createdAt: -1 }), { page: +page, limit: +limit });
  res.json({ success: true, data: users, total, page: +page, limit: +limit });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ success: false, error: "User not found" });
  res.json({ success: true, data: user });
});

// ── Config ──
export const getConfigs = asyncHandler(async (_req, res) => {
  const configs = await SiteConfig.find();
  console.log("Admin getConfigs returning:", configs);
  res.json({ success: true, data: configs });
});

export const updateConfig = asyncHandler(async (req, res) => {
  const { key, value } = req.body;
  const config = await SiteConfig.findOneAndUpdate(
    { key },
    { key, value },
    { new: true, upsert: true }
  );
  res.json({ success: true, data: config });
});
