"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";

interface ServiceItem {
  _id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
  order: number;
  isActive: boolean;
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [form, setForm] = useState({ title: "", description: "", icon: "Camera", price: "", order: 0, isActive: true });

  const fetch = async () => {
    setLoading(true);
    try { const res = await apiClient.admin.getServices(); setServices(res.data); }
    catch { toast.error("Failed to load services"); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetch(); }, []);

  const reset = () => { setForm({ title: "", description: "", icon: "Camera", price: "", order: 0, isActive: true }); setEditing(null); };
  const openEdit = (s: ServiceItem) => { setEditing(s); setForm({ title: s.title, description: s.description, icon: s.icon, price: s.price, order: s.order, isActive: s.isActive }); setDialogOpen(true); };

  const handleSubmit = async () => {
    try {
      if (editing) { await apiClient.admin.updateService(editing._id, form); toast.success("Updated"); }
      else { await apiClient.admin.createService(form); toast.success("Created"); }
      setDialogOpen(false); reset(); fetch();
    } catch { toast.error("Failed to save"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try { await apiClient.admin.deleteService(id); toast.success("Deleted"); fetch(); }
    catch { toast.error("Failed to delete"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) reset(); }}>
          <DialogTrigger asChild>
            <Button className="bg-white text-black hover:bg-white/90"><Plus className="h-4 w-4 mr-2" /> Add Service</Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1A1A1A] border-white/10 text-white">
            <DialogHeader><DialogTitle>{editing ? "Edit Service" : "New Service"}</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2"><Label className="text-white">Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
              <div className="space-y-2"><Label className="text-white">Description</Label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-[#0A0A0A] border border-white/10 text-white rounded-md p-2 min-h-[80px]" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label className="text-white">Icon Name</Label><Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" placeholder="Camera, Heart, Film..." /></div>
                <div className="space-y-2"><Label className="text-white">Price</Label><Input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label className="text-white">Order</Label><Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: +e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
                <label className="flex items-center gap-2 text-white text-sm pt-6"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active</label>
              </div>
              <Button onClick={handleSubmit} className="w-full bg-white text-black hover:bg-white/90">{editing ? "Update" : "Create"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <Card key={i} className="bg-[#1A1A1A] border-white/10"><CardContent className="p-4"><div className="h-16 animate-pulse bg-white/5 rounded" /></CardContent></Card>)}</div>
      ) : (
        <div className="space-y-3">
          {services.map((s) => (
            <Card key={s._id} className="bg-[#1A1A1A] border-white/10">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-medium">{s.title}</h3>
                  <p className="text-sm text-white/60">{s.description.slice(0, 80)}...</p>
                  <p className="text-sm text-white/80 mt-1">{s.price}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-white/10 text-white hover:bg-white/10" onClick={() => openEdit(s)}><Pencil className="h-3 w-3" /></Button>
                  <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10" onClick={() => handleDelete(s._id)}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
