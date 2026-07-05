"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { apiClient, type Testimonial } from "@/lib/api";
import { toast } from "sonner";

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState({ name: "", role: "", image: "", rating: 5, text: "", isPublished: true });

  const load = async () => { setLoading(true); try { const r = await apiClient.admin.getTestimonials(); setTestimonials(r.data); } catch { toast.error("Failed to load"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const reset = () => { setForm({ name: "", role: "", image: "", rating: 5, text: "", isPublished: true }); setEditing(null); };
  const openEdit = (t: Testimonial) => { setEditing(t); setForm({ name: t.name, role: t.role, image: t.image, rating: t.rating, text: t.text, isPublished: t.isPublished }); setDialogOpen(true); };

  const handleSubmit = async () => {
    try {
      if (editing) { await apiClient.admin.updateTestimonial(editing._id, form); toast.success("Updated"); }
      else { await apiClient.admin.createTestimonial(form); toast.success("Created"); }
      setDialogOpen(false); reset(); load();
    } catch { toast.error("Failed to save"); }
  };

  const handleDelete = async (id: string) => { if (!confirm("Delete?")) return; try { await apiClient.admin.deleteTestimonial(id); toast.success("Deleted"); load(); } catch { toast.error("Failed"); } };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) reset(); }}>
          <DialogTrigger asChild><Button className="bg-white text-black hover:bg-white/90"><Plus className="h-4 w-4 mr-2" /> Add Testimonial</Button></DialogTrigger>
          <DialogContent className="bg-[#1A1A1A] border-white/10 text-white">
            <DialogHeader><DialogTitle>{editing ? "Edit Testimonial" : "New Testimonial"}</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label className="text-white">Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
                <div className="space-y-2"><Label className="text-white">Role</Label><Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" placeholder="Bride, Groom, Couple..." /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label className="text-white">Image URL</Label><Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
                <div className="space-y-2"><Label className="text-white">Rating (1-5)</Label><Input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: +e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
              </div>
              <div className="space-y-2"><Label className="text-white">Testimonial Text</Label><textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} className="w-full bg-[#0A0A0A] border border-white/10 text-white rounded-md p-2 min-h-[100px]" /></div>
              <label className="flex items-center gap-2 text-white text-sm"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
              <Button onClick={handleSubmit} className="w-full bg-white text-black hover:bg-white/90">{editing ? "Update" : "Create"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <Card key={i} className="bg-[#1A1A1A] border-white/10"><CardContent className="p-4"><div className="h-20 animate-pulse bg-white/5 rounded" /></CardContent></Card>)}</div>
      ) : (
        <div className="space-y-3">
          {testimonials.map((t) => (
            <Card key={t._id} className="bg-[#1A1A1A] border-white/10">
              <CardContent className="p-4 flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-medium">{t.name}</h3>
                    <span className="text-xs text-white/40">({t.role})</span>
                    <div className="flex gap-0.5">{[...Array(t.rating)].map((_, i) => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}</div>
                  </div>
                  <p className="text-sm text-white/60 italic">&ldquo;{t.text.slice(0, 120)}...&rdquo;</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="outline" className="border-white/10 text-white hover:bg-white/10" onClick={() => openEdit(t)}><Pencil className="h-3 w-3" /></Button>
                  <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10" onClick={() => handleDelete(t._id)}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
