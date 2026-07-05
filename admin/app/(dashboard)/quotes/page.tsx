"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import { apiClient, type QuoteRequest } from "@/lib/api";
import { toast } from "sonner";

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  const load = async () => {
    setLoading(true);
    try {
      const params = statusFilter !== "all" ? { status: statusFilter } : {};
      const r = await apiClient.admin.getQuotes(params);
      setQuotes(r.data);
    } catch { toast.error("Failed to load"); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [statusFilter]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await apiClient.admin.updateQuoteStatus(id, status);
      toast.success("Status updated");
      load();
    } catch { toast.error("Failed to update"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 bg-[#1A1A1A] border-white/10 text-white">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <Card key={i} className="bg-[#1A1A1A] border-white/10"><CardContent className="p-6"><div className="h-24 animate-pulse bg-white/5 rounded" /></CardContent></Card>)}</div>
      ) : quotes.length === 0 ? (
        <Card className="bg-[#1A1A1A] border-white/10"><CardContent className="p-8 text-center text-white/40">No quote requests found</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {quotes.map((q) => (
            <Card key={q._id} className="bg-[#1A1A1A] border-white/10">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-white font-medium text-lg">{q.name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${q.status === "new" ? "bg-green-500/20 text-green-400" : q.status === "contacted" ? "bg-yellow-500/20 text-yellow-400" : "bg-white/10 text-white/60"}`}>{q.status}</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-1.5 text-white/60"><Mail className="h-3.5 w-3.5" /> {q.email}</div>
                      <div className="flex items-center gap-1.5 text-white/60"><Phone className="h-3.5 w-3.5" /> {q.phone}</div>
                      <div className="flex items-center gap-1.5 text-white/60"><MapPin className="h-3.5 w-3.5" /> {q.location}</div>
                      <div className="flex items-center gap-1.5 text-white/60"><Calendar className="h-3.5 w-3.5" /> {q.weddingDate}</div>
                    </div>
                    <div className="flex gap-4 text-sm text-white/50">
                      <span>Event: {q.eventType}</span>
                      <span>Budget: {q.budget}</span>
                    </div>
                    {q.message && <p className="text-sm text-white/40 mt-2 italic">{q.message}</p>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {q.status !== "contacted" && <Button size="sm" variant="outline" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" onClick={() => updateStatus(q._id, "contacted")}>Mark Contacted</Button>}
                    {q.status !== "completed" && <Button size="sm" variant="outline" className="border-green-500/30 text-green-400 hover:bg-green-500/10" onClick={() => updateStatus(q._id, "completed")}>Complete</Button>}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
