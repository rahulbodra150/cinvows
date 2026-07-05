"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderOpen, MessageSquare, Star, TrendingUp } from "lucide-react";
import { apiClient, type DashboardStats, type QuoteRequest } from "@/lib/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.admin
      .getDashboard()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: "Total Projects", value: stats?.totalProjects ?? 0, icon: FolderOpen, color: "text-blue-400" },
    { label: "Quote Requests", value: stats?.totalQuotes ?? 0, icon: MessageSquare, color: "text-green-400" },
    { label: "New Quotes", value: stats?.newQuotes ?? 0, icon: TrendingUp, color: "text-yellow-400" },
    { label: "Testimonials", value: stats?.totalTestimonials ?? 0, icon: Star, color: "text-purple-400" },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="bg-[#1A1A1A] border-white/10">
              <CardContent className="p-6">
                <div className="h-16 animate-pulse bg-white/5 rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="bg-[#1A1A1A] border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/60">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Quotes */}
      <Card className="bg-[#1A1A1A] border-white/10">
        <CardHeader>
          <CardTitle className="text-white">Recent Quote Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {stats?.recentQuotes && stats.recentQuotes.length > 0 ? (
            <div className="space-y-4">
              {stats.recentQuotes.map((quote: QuoteRequest) => (
                <div
                  key={quote._id}
                  className="flex items-center justify-between p-4 bg-[#0A0A0A] rounded-lg border border-white/5"
                >
                  <div>
                    <p className="text-white font-medium">{quote.name}</p>
                    <p className="text-sm text-white/60">
                      {quote.eventType} • {quote.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs ${
                        quote.status === "new"
                          ? "bg-green-500/20 text-green-400"
                          : quote.status === "contacted"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-white/10 text-white/60"
                      }`}
                    >
                      {quote.status}
                    </span>
                    <p className="text-xs text-white/40 mt-1">
                      {new Date(quote.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/40 text-center py-8">No quote requests yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
