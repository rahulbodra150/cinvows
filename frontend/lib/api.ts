import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Types
export interface ClientProject {
  _id: string;
  id: number;
  clientNames: string;
  category: "Weddings" | "Pre Wedding" | "Cinematic Films";
  location: string;
  coverImage: string;
  highlights: string[];
  weddingTeaserUrl: string | null;
  weddingFilmUrl: string | null;
  hasWeddingFilm: boolean;
  order: number;
  isPublished: boolean;
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  isActive: boolean;
}

export interface PricingPlan {
  _id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
  order: number;
  isActive: boolean;
}

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
  isPublished: boolean;
}

export interface QuoteRequest {
  _id: string;
  name: string;
  phone: string;
  email: string;
  weddingDate: string;
  location: string;
  eventType: string;
  budget: string;
  message: string;
  status: "new" | "contacted" | "completed";
  createdAt: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalQuotes: number;
  totalTestimonials: number;
  newQuotes: number;
  recentQuotes: QuoteRequest[];
}

// API Client
export const apiClient = {
  // Public APIs
  getProjects: async (category?: string): Promise<ClientProject[]> => {
    const params = category && category !== "All" ? { category } : {};
    const { data } = await api.get("/projects", { params });
    return data.data;
  },

  getProject: async (id: string): Promise<ClientProject> => {
    const { data } = await api.get(`/projects/${id}`);
    return data.data;
  },

  getServices: async (): Promise<Service[]> => {
    const { data } = await api.get("/services");
    return data.data;
  },

  getPricing: async (): Promise<PricingPlan[]> => {
    const { data } = await api.get("/pricing");
    return data.data;
  },

  getTestimonials: async (): Promise<Testimonial[]> => {
    const { data } = await api.get("/testimonials");
    return data.data;
  },

  submitQuote: async (quoteData: Omit<QuoteRequest, "_id" | "status" | "createdAt">): Promise<QuoteRequest> => {
    const { data } = await api.post("/quotes", quoteData);
    return data.data;
  },

  getAllConfig: async () => {
    const { data } = await api.get(`/config`);
    return data.data;
  },

  getConfig: async (key: string) => {
    const { data } = await api.get(`/config/${key}`);
    return data.data;
  },

  // Admin APIs
  admin: {
    getDashboard: async (): Promise<DashboardStats> => {
      const { data } = await api.get("/admin/dashboard");
      return data.data;
    },

    // Projects CRUD
    getProjects: async (params?: { page?: number; limit?: number; q?: string }) => {
      const { data } = await api.get("/admin/projects", { params });
      return data;
    },
    createProject: async (project: Partial<ClientProject>) => {
      const { data } = await api.post("/admin/projects", project);
      return data.data;
    },
    updateProject: async (id: string, project: Partial<ClientProject>) => {
      const { data } = await api.put(`/admin/projects/${id}`, project);
      return data.data;
    },
    deleteProject: async (id: string) => {
      const { data } = await api.delete(`/admin/projects/${id}`);
      return data;
    },

    // Services CRUD
    getServices: async (params?: { page?: number; limit?: number }) => {
      const { data } = await api.get("/admin/services", { params });
      return data;
    },
    createService: async (service: Partial<Service>) => {
      const { data } = await api.post("/admin/services", service);
      return data.data;
    },
    updateService: async (id: string, service: Partial<Service>) => {
      const { data } = await api.put(`/admin/services/${id}`, service);
      return data.data;
    },
    deleteService: async (id: string) => {
      const { data } = await api.delete(`/admin/services/${id}`);
      return data;
    },

    // Pricing CRUD
    getPricing: async (params?: { page?: number; limit?: number }) => {
      const { data } = await api.get("/admin/pricing", { params });
      return data;
    },
    createPricing: async (plan: Partial<PricingPlan>) => {
      const { data } = await api.post("/admin/pricing", plan);
      return data.data;
    },
    updatePricing: async (id: string, plan: Partial<PricingPlan>) => {
      const { data } = await api.put(`/admin/pricing/${id}`, plan);
      return data.data;
    },
    deletePricing: async (id: string) => {
      const { data } = await api.delete(`/admin/pricing/${id}`);
      return data;
    },

    // Testimonials CRUD
    getTestimonials: async (params?: { page?: number; limit?: number }) => {
      const { data } = await api.get("/admin/testimonials", { params });
      return data;
    },
    createTestimonial: async (testimonial: Partial<Testimonial>) => {
      const { data } = await api.post("/admin/testimonials", testimonial);
      return data.data;
    },
    updateTestimonial: async (id: string, testimonial: Partial<Testimonial>) => {
      const { data } = await api.put(`/admin/testimonials/${id}`, testimonial);
      return data.data;
    },
    deleteTestimonial: async (id: string) => {
      const { data } = await api.delete(`/admin/testimonials/${id}`);
      return data;
    },

    // Quotes
    getQuotes: async (params?: { page?: number; limit?: number; status?: string }) => {
      const { data } = await api.get("/admin/quotes", { params });
      return data;
    },
    updateQuoteStatus: async (id: string, status: string) => {
      const { data } = await api.put(`/admin/quotes/${id}`, { status });
      return data.data;
    },

    // Users
    getUsers: async (params?: { page?: number; limit?: number }) => {
      const { data } = await api.get("/admin/users", { params });
      return data;
    },
    updateUserRole: async (id: string, role: string) => {
      const { data } = await api.put(`/admin/users/${id}/role`, { role });
      return data.data;
    },

    // Config
    getConfig: async () => {
      const { data } = await api.get("/admin/config");
      return data.data;
    },
    updateConfig: async (key: string, value: unknown) => {
      const { data } = await api.put("/admin/config", { key, value });
      return data.data;
    },
  },
};

export default api;
