"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, User } from "lucide-react";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";

interface UserItem {
  _id: string;
  clerkId: string;
  email: string;
  name: string;
  imageUrl: string;
  role: string;
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => { setLoading(true); try { const r = await apiClient.admin.getUsers(); setUsers(r.data); } catch { toast.error("Failed to load"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const updateRole = async (id: string, role: string) => {
    try { await apiClient.admin.updateUserRole(id, role); toast.success("Role updated"); load(); }
    catch { toast.error("Failed to update"); }
  };

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <Card key={i} className="bg-[#1A1A1A] border-white/10"><CardContent className="p-4"><div className="h-16 animate-pulse bg-white/5 rounded" /></CardContent></Card>)}</div>
      ) : users.length === 0 ? (
        <Card className="bg-[#1A1A1A] border-white/10"><CardContent className="p-8 text-center text-white/40">No users found. Users will appear here once they sign in via Clerk.</CardContent></Card>
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <Card key={u._id} className="bg-[#1A1A1A] border-white/10">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                    {u.role === "admin" ? <Shield className="h-5 w-5 text-yellow-400" /> : <User className="h-5 w-5 text-white/60" />}
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{u.name || "Unnamed"}</h3>
                    <p className="text-sm text-white/60">{u.email}</p>
                  </div>
                </div>
                <Select value={u.role} onValueChange={(role) => updateRole(u._id, role)}>
                  <SelectTrigger className="w-28 bg-[#0A0A0A] border-white/10 text-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
