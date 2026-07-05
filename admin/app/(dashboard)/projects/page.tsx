"use client";

import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Search, Upload, X, Image as ImageIcon } from "lucide-react";
import { apiClient, type ClientProject } from "@/lib/api";
import { toast } from "sonner";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ClientProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ClientProject | null>(null);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingHighlights, setUploadingHighlights] = useState(false);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const highlightsInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    clientNames: "", category: "Weddings" as "Weddings" | "Pre Wedding" | "Cinematic Films", location: "",
    coverImage: "", highlights: [] as string[], weddingTeaserUrl: "", weddingFilmUrl: "",
    hasWeddingFilm: false, isPublished: true, order: 0,
  });

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await apiClient.admin.getProjects({ q: search });
      setProjects(res.data);
    } catch { toast.error("Failed to load projects"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProjects(); }, [search]);

  const resetForm = () => {
    setForm({ clientNames: "", category: "Weddings" as "Weddings" | "Pre Wedding" | "Cinematic Films", location: "", coverImage: "", highlights: [], weddingTeaserUrl: "", weddingFilmUrl: "", hasWeddingFilm: false, isPublished: true, order: 0 });
    setEditingProject(null);
  };

  const openEdit = (project: ClientProject) => {
    setEditingProject(project);
    setForm({
      clientNames: project.clientNames, category: project.category as typeof form.category,
      location: project.location, coverImage: project.coverImage,
      highlights: project.highlights,
      weddingTeaserUrl: project.weddingTeaserUrl || "",
      weddingFilmUrl: project.weddingFilmUrl || "",
      hasWeddingFilm: project.hasWeddingFilm,
      isPublished: project.isPublished, order: project.order,
    });
    setDialogOpen(true);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const result = await apiClient.admin.uploadImage(file);
      setForm({ ...form, coverImage: result.url });
      toast.success("Cover image uploaded");
    } catch {
      toast.error("Failed to upload image");
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = "";
    }
  };

  const handleHighlightsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingHighlights(true);
    try {
      const fileArray = Array.from(files);
      const results = await apiClient.admin.uploadMultipleImages(fileArray);
      const newUrls = results.map((r) => r.url);
      setForm({ ...form, highlights: [...form.highlights, ...newUrls] });
      toast.success(`${results.length} image(s) uploaded`);
    } catch {
      toast.error("Failed to upload images");
    } finally {
      setUploadingHighlights(false);
      if (highlightsInputRef.current) highlightsInputRef.current.value = "";
    }
  };

  const removeHighlight = (index: number) => {
    setForm({ ...form, highlights: form.highlights.filter((_, i) => i !== index) });
  };

  const handleSubmit = async () => {
    const payload = {
      ...form,
      weddingTeaserUrl: form.weddingTeaserUrl || null,
      weddingFilmUrl: form.weddingFilmUrl || null,
    };
    try {
      if (editingProject) {
        await apiClient.admin.updateProject(editingProject._id, payload);
        toast.success("Project updated");
      } else {
        await apiClient.admin.createProject(payload);
        toast.success("Project created");
      }
      setDialogOpen(false);
      resetForm();
      fetchProjects();
    } catch { toast.error("Failed to save project"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    try {
      await apiClient.admin.deleteProject(id);
      toast.success("Project deleted");
      fetchProjects();
    } catch { toast.error("Failed to delete"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-[#1A1A1A] border-white/10 text-white"
          />
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-white text-black hover:bg-white/90">
              <Plus className="h-4 w-4 mr-2" /> Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1A1A1A] border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? "Edit Project" : "New Project"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Client Names</Label>
                  <Input value={form.clientNames} onChange={(e) => setForm({ ...form, clientNames: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as typeof form.category })}>
                    <SelectTrigger className="bg-[#0A0A0A] border-white/10 text-white"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Weddings">Weddings</SelectItem>
                      <SelectItem value="Pre Wedding">Pre Wedding</SelectItem>
                      <SelectItem value="Cinematic Films">Cinematic Films</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Location</Label>
                  <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Order</Label>
                  <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: +e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" />
                </div>
              </div>

              {/* Cover Image Upload */}
              <div className="space-y-2">
                <Label className="text-white">Cover Image</Label>
                <div className="flex items-center gap-3">
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handleCoverUpload}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="border-white/10 text-white hover:bg-white/10"
                    onClick={() => coverInputRef.current?.click()}
                    disabled={uploadingCover}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    {uploadingCover ? "Uploading..." : "Upload Image"}
                  </Button>
                  <span className="text-xs text-white/40">JPEG, PNG, WebP (max 10MB)</span>
                </div>
                {form.coverImage && (
                  <div className="mt-2 relative inline-block">
                    <img src={form.coverImage} alt="Cover" className="h-24 w-auto rounded border border-white/10 object-cover" />
                    <button
                      onClick={() => setForm({ ...form, coverImage: "" })}
                      className="absolute -top-2 -right-2 bg-red-500 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                )}
                <Input
                  value={form.coverImage}
                  onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                  className="bg-[#0A0A0A] border-white/10 text-white mt-2"
                  placeholder="Or paste image URL"
                />
              </div>

              {/* Highlight Images Upload */}
              <div className="space-y-2">
                <Label className="text-white">Highlight Images</Label>
                <div className="flex items-center gap-3">
                  <input
                    ref={highlightsInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={handleHighlightsUpload}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="border-white/10 text-white hover:bg-white/10"
                    onClick={() => highlightsInputRef.current?.click()}
                    disabled={uploadingHighlights}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    {uploadingHighlights ? "Uploading..." : "Upload Images"}
                  </Button>
                  <span className="text-xs text-white/40">Select multiple files</span>
                </div>
                {form.highlights.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {form.highlights.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img src={img} alt={`Highlight ${idx + 1}`} className="h-16 w-16 rounded border border-white/10 object-cover" />
                        <button
                          onClick={() => removeHighlight(idx)}
                          className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Wedding Teaser URL</Label>
                  <Input value={form.weddingTeaserUrl} onChange={(e) => setForm({ ...form, weddingTeaserUrl: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" placeholder="YouTube embed URL" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Wedding Film URL</Label>
                  <Input value={form.weddingFilmUrl} onChange={(e) => setForm({ ...form, weddingFilmUrl: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" placeholder="YouTube embed URL" />
                </div>
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-white text-sm">
                  <input type="checkbox" checked={form.hasWeddingFilm} onChange={(e) => setForm({ ...form, hasWeddingFilm: e.target.checked })} />
                  Has Wedding Film
                </label>
                <label className="flex items-center gap-2 text-white text-sm">
                  <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
                  Published
                </label>
              </div>
              <Button onClick={handleSubmit} className="w-full bg-white text-black hover:bg-white/90">
                {editingProject ? "Update Project" : "Create Project"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="bg-[#1A1A1A] border-white/10"><CardContent className="p-4"><div className="h-48 animate-pulse bg-white/5 rounded" /></CardContent></Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Card key={project._id} className="bg-[#1A1A1A] border-white/10 overflow-hidden">
              <div className="aspect-[16/10] relative">
                <ImageWithFallback src={project.coverImage} alt={project.clientNames} className="w-full h-full object-cover" />
                {!project.isPublished && (
                  <span className="absolute top-2 left-2 bg-yellow-500/90 text-black text-xs px-2 py-1 rounded">Draft</span>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="text-white font-medium">{project.clientNames}</h3>
                <p className="text-sm text-white/60">{project.location} • {project.category}</p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" className="border-white/10 text-white hover:bg-white/10" onClick={() => openEdit(project)}>
                    <Pencil className="h-3 w-3 mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10" onClick={() => handleDelete(project._id)}>
                    <Trash2 className="h-3 w-3 mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
