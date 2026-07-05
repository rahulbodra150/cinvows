import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

function getToken() {
  if (typeof window !== "undefined") return localStorage.getItem("admin_token");
  return null;
}

const api = axios.create({ baseURL: API_BASE_URL, headers: { "Content-Type": "application/json" } });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("admin_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export interface DashboardStats { totalProjects: number; totalQuotes: number; totalTestimonials: number; newQuotes: number; recentQuotes: QuoteRequest[]; }
export interface ClientProject { _id: string; clientNames: string; category: string; location: string; coverImage: string; highlights: string[]; weddingTeaserUrl: string | null; weddingFilmUrl: string | null; hasWeddingFilm: boolean; order: number; isPublished: boolean; }
export interface PricingPlan { _id: string; name: string; price: string; description: string; features: string[]; popular: boolean; order: number; isActive: boolean; }
export interface Testimonial { _id: string; name: string; role: string; image: string; rating: number; text: string; isPublished: boolean; }
export interface QuoteRequest { _id: string; name: string; phone: string; email: string; weddingDate: string; location: string; eventType: string; budget: string; message: string; status: string; createdAt: string; }

export const apiClient = {
  admin: {
    getDashboard: async (): Promise<DashboardStats> => { const { data } = await api.get("/admin/dashboard"); return data.data; },
    getProjects: async (params?: Record<string, unknown>) => { const { data } = await api.get("/admin/projects", { params }); return data; },
    createProject: async (p: Partial<ClientProject>) => { const { data } = await api.post("/admin/projects", p); return data.data; },
    updateProject: async (id: string, p: Partial<ClientProject>) => { const { data } = await api.put(`/admin/projects/${id}`, p); return data.data; },
    deleteProject: async (id: string) => { await api.delete(`/admin/projects/${id}`); },
    getServices: async (params?: Record<string, unknown>) => { const { data } = await api.get("/admin/services", { params }); return data; },
    createService: async (s: Record<string, unknown>) => { const { data } = await api.post("/admin/services", s); return data.data; },
    updateService: async (id: string, s: Record<string, unknown>) => { const { data } = await api.put(`/admin/services/${id}`, s); return data.data; },
    deleteService: async (id: string) => { await api.delete(`/admin/services/${id}`); },
    getPricing: async (params?: Record<string, unknown>) => { const { data } = await api.get("/admin/pricing", { params }); return data; },
    createPricing: async (p: Partial<PricingPlan>) => { const { data } = await api.post("/admin/pricing", p); return data.data; },
    updatePricing: async (id: string, p: Partial<PricingPlan>) => { const { data } = await api.put(`/admin/pricing/${id}`, p); return data.data; },
    deletePricing: async (id: string) => { await api.delete(`/admin/pricing/${id}`); },
    getTestimonials: async (params?: Record<string, unknown>) => { const { data } = await api.get("/admin/testimonials", { params }); return data; },
    createTestimonial: async (t: Partial<Testimonial>) => { const { data } = await api.post("/admin/testimonials", t); return data.data; },
    updateTestimonial: async (id: string, t: Partial<Testimonial>) => { const { data } = await api.put(`/admin/testimonials/${id}`, t); return data.data; },
    deleteTestimonial: async (id: string) => { await api.delete(`/admin/testimonials/${id}`); },
    getQuotes: async (params?: Record<string, unknown>) => { const { data } = await api.get("/admin/quotes", { params }); return data; },
    updateQuoteStatus: async (id: string, status: string) => { const { data } = await api.put(`/admin/quotes/${id}`, { status }); return data.data; },
    getUsers: async (params?: Record<string, unknown>) => { const { data } = await api.get("/admin/users", { params }); return data; },
    updateUserRole: async (id: string, role: string) => { const { data } = await api.put(`/admin/users/${id}/role`, { role }); return data.data; },
    getConfig: async () => { const { data } = await api.get("/admin/config"); return data.data; },
    updateConfig: async (key: string, value: unknown) => { const { data } = await api.put("/admin/config", { key, value }); return data.data; },
    uploadImage: async (file: File): Promise<{ url: string; filename: string }> => {
      const formData = new FormData();
      formData.append("image", file);
      const { data } = await api.post("/admin/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data.data;
    },
    uploadMultipleImages: async (files: File[]): Promise<{ url: string; filename: string }[]> => {
      const formData = new FormData();
      files.forEach((file) => formData.append("images", file));
      const { data } = await api.post("/admin/upload/multiple", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data.data;
    },
  },
};

export default api;
