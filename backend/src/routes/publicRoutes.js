import { Router } from "express";
import {
  getProjects, getProject, getServices, getPricing,
  getTestimonials, submitQuote, getConfig, getAllConfigs
} from "../controllers/publicController.js";

const router = Router();

router.get("/projects", getProjects);
router.get("/projects/:id", getProject);
router.get("/services", getServices);
router.get("/pricing", getPricing);
router.get("/testimonials", getTestimonials);
router.post("/quotes", submitQuote);
router.get("/config", getAllConfigs);
router.get("/config/:key", getConfig);

export default router;
