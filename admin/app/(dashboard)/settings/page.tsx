"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Plus, Trash2 } from "lucide-react";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";

interface SiteConfigItem {
  _id?: string;
  key: string;
  value: string;
}

export default function SettingsPage() {
  const [configs, setConfigs] = useState<SiteConfigItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");

  const fetchConfigs = async () => {
    try {
      const res = await apiClient.admin.getConfig();
      setConfigs(res || []);
    } catch {
      // Config endpoint might be empty initially
      setConfigs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfigs();
  }, []);

  const handleSave = async (key: string, value: string) => {
    setSaving(key);
    try {
      await apiClient.admin.updateConfig(key, value);
      toast.success(`Setting "${key}" saved`);
      fetchConfigs();
    } catch {
      toast.error("Failed to save setting");
    } finally {
      setSaving(null);
    }
  };

  const handleAdd = async () => {
    if (!newKey.trim() || !newValue.trim()) {
      toast.error("Key and value are required");
      return;
    }
    setSaving("new");
    try {
      await apiClient.admin.updateConfig(newKey.trim(), newValue.trim());
      toast.success(`Setting "${newKey}" added`);
      setNewKey("");
      setNewValue("");
      fetchConfigs();
    } catch {
      toast.error("Failed to add setting");
    } finally {
      setSaving(null);
    }
  };

  const handleValueChange = (key: string, newVal: string) => {
    setConfigs((prev) =>
      prev.map((c) => (c.key === key ? { ...c, value: newVal } : c))
    );
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="bg-[#1A1A1A] border-white/10">
          <CardContent className="p-6">
            <div className="h-32 animate-pulse bg-white/5 rounded" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add New Setting */}
      <Card className="bg-[#1A1A1A] border-white/10">
        <CardHeader>
          <CardTitle className="text-white">Add New Setting</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <Label className="text-white">Key</Label>
              <Input
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                placeholder="e.g. site_title, contact_email, instagram_handle"
                className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40"
              />
            </div>
            <div className="flex-1 space-y-2">
              <Label className="text-white">Value</Label>
              <Input
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Setting value"
                className="bg-[#0A0A0A] border-white/10 text-white placeholder:text-white/40"
              />
            </div>
            <Button
              onClick={handleAdd}
              disabled={saving === "new"}
              className="bg-white text-black hover:bg-white/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              {saving === "new" ? "Adding..." : "Add"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Existing Settings */}
      <Card className="bg-[#1A1A1A] border-white/10">
        <CardHeader>
          <CardTitle className="text-white">Site Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          {configs.length === 0 ? (
            <p className="text-white/40 text-center py-8">
              No settings configured yet. Add your first setting above.
            </p>
          ) : (
            <div className="space-y-4">
              {configs.map((config) => (
                <div
                  key={config.key}
                  className="flex items-end gap-4 p-4 bg-[#0A0A0A] rounded-lg border border-white/5"
                >
                  <div className="flex-1 space-y-2">
                    <Label className="text-white/60 text-xs uppercase tracking-wider">
                      {config.key}
                    </Label>
                    <Input
                      value={typeof config.value === "string" ? config.value : JSON.stringify(config.value)}
                      onChange={(e) => handleValueChange(config.key, e.target.value)}
                      className="bg-[#1A1A1A] border-white/10 text-white"
                    />
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleSave(config.key, config.value)}
                    disabled={saving === config.key}
                    className="bg-white text-black hover:bg-white/90"
                  >
                    <Save className="h-3 w-3 mr-1" />
                    {saving === config.key ? "Saving..." : "Save"}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Environment Info */}
      <Card className="bg-[#1A1A1A] border-white/10">
        <CardHeader>
          <CardTitle className="text-white">Environment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-[#0A0A0A] rounded-lg border border-white/5">
            <p className="text-sm text-white/40 mb-1">API URL</p>
            <p className="text-white font-mono text-sm">
              {process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
