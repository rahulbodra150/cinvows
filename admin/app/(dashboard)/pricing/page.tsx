"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Crown } from "lucide-react";
import { apiClient, type PricingPlan } from "@/lib/api";
import { toast } from "sonner";

export default function PricingPage() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<PricingPlan | null>(null);
  const [form, setForm] = useState({ name: "", price: "", description: "", features: "", popular: false, order: 0, isActive: true });

  const load = async () => { setLoading(true); try { const r = await apiClient.admin.getPricing(); setPlans(r.data); } catch { toast.error("Failed to load"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const reset = () => { setForm({ name: "", price: "", description: "", features: "", popular: false, order: 0, isActive: true }); setEditing(null); };
  const openEdit = (p: PricingPlan) => { setEditing(p); setForm({ name: p.name, price: p.price, description: p.description, features: p.features.join("\n"), popular: p.popular, order: p.order, isActive: p.isActive }); setDialogOpen(true); };

  const handleSubmit = async () => {
    const payload = { ...form, features: form.features.split("\n").map(s => s.trim()).filter(Boolean) };
    try {
      if (editing) { await apiClient.admin.updatePricing(editing._id, payload); toast.success("Updated"); }
      else { await apiClient.admin.createPricing(payload); toast.success("Created"); }
      setDialogOpen(false); reset(); load();
    } catch { toast.error("Failed to save"); }
  };

  const handleDelete = async (id: string) => { if (!confirm("Delete?")) return; try { await apiClient.admin.deletePricing(id); toast.success("Deleted"); load(); } catch { toast.error("Failed"); } };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) reset(); }}>
          <DialogTrigger asChild><Button className="bg-white text-black hover:bg-white/90"><Plus className="h-4 w-4 mr-2" /> Add Plan</Button></DialogTrigger>
          <DialogContent className="bg-[#1A1A1A] border-white/10 text-white">
            <DialogHeader><DialogTitle>{editing ? "Edit Plan" : "New Plan"}</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label className="text-white">Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
                <div className="space-y-2"><Label className="text-white">Price</Label><Input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
              </div>
              <div className="space-y-2"><Label className="text-white">Description</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white" /></div>
              <div className="space-y-2"><Label className="text-white">Features (one per line)</Label><textarea value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} className="w-full bg-[#0A0A0A] border border-white/10 text-white rounded-md p-2 min-h-[120px]" /></div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-white text-sm"><input type="checkbox" checked={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} /> Popular</label>
                <label className="flex items-center gap-2 text-white text-sm"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active</label>
                <div className="space-y-1"><Label className="text-white text-sm">Order</Label><Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: +e.target.value })} className="bg-[#0A0A0A] border-white/10 text-white w-20 h-8" /></div>
              </div>
              <Button onClick={handleSubmit} className="w-full bg-white text-black hover:bg-white/90">{editing ? "Update" : "Create"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{[...Array(3)].map((_, i) => <Card key={i} className="bg-[#1A1A1A] border-white/10"><CardContent className="p-6"><div className="h-40 animate-pulse bg-white/5 rounded" /></CardContent></Card>)}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((p) => (
            <Card key={p._id} className={`bg-[#1A1A1A] ${p.popular ? "border-white border-2" : "border-white/10"}`}>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  {p.popular && <Crown className="h-4 w-4 text-yellow-400" />}
                  <h3 className="text-white font-medium">{p.name}</h3>
                </div>
                <p className="text-2xl text-white font-bold mb-2">{p.price}</p>
                <p className="text-sm text-white/60 mb-4">{p.description}</p>
                <ul className="space-y-1 mb-4">{p.features.map((f, i) => <li key={i} className="text-sm text-white/70">• {f}</li>)}</ul>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-white/10 text-white hover:bg-white/10" onClick={() => openEdit(p)}><Pencil className="h-3 w-3 mr-1" /> Edit</Button>
                  <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10" onClick={() => handleDelete(p._id)}><Trash2 className="h-3 w-3 mr-1" /> Delete</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
