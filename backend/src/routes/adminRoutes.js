import { Router } from "express";
import * as admin from "../controllers/adminController.js";

const router = Router();

// Dashboard
router.get("/dashboard", admin.getDashboard);

// Projects
router.get("/projects", admin.getProjects);
router.post("/projects", admin.createProject);
router.put("/projects/:id", admin.updateProject);
router.delete("/projects/:id", admin.deleteProject);

// Services
router.get("/services", admin.getServices);
router.post("/services", admin.createService);
router.put("/services/:id", admin.updateService);
router.delete("/services/:id", admin.deleteService);

// Pricing
router.get("/pricing", admin.getPricing);
router.post("/pricing", admin.createPricing);
router.put("/pricing/:id", admin.updatePricing);
router.delete("/pricing/:id", admin.deletePricing);

// Testimonials
router.get("/testimonials", admin.getTestimonials);
router.post("/testimonials", admin.createTestimonial);
router.put("/testimonials/:id", admin.updateTestimonial);
router.delete("/testimonials/:id", admin.deleteTestimonial);

// Quotes
router.get("/quotes", admin.getQuotes);
router.put("/quotes/:id", admin.updateQuoteStatus);

// Users
router.get("/users", admin.getUsers);
router.put("/users/:id/role", admin.updateUserRole);

// Config
router.get("/config", admin.getConfigs);
router.put("/config", admin.updateConfig);

export default router;
