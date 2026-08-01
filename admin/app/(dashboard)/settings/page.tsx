"use client";

import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Plus, Upload, X, Image as ImageIcon } from "lucide-react";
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
  const [heroBanner, setHeroBanner] = useState("");
  const [uploadingHero, setUploadingHero] = useState(false);
  const heroInputRef = useRef<HTMLInputElement>(null);

  const fetchConfigs = async () => {
    try {
      const res = await apiClient.admin.getConfig();
      setConfigs(res || []);
      const heroConfig = (res || []).find((c: SiteConfigItem) => c.key === "hero_banner");
      if (heroConfig) setHeroBanner(heroConfig.value);
    } catch {
      setConfigs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfigs();
  }, []);

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingHero(true);
    try {
      const result = await apiClient.admin.uploadImage(file);
      setHeroBanner(result.url);
      await apiClient.admin.updateConfig("hero_banner", result.url);
      toast.success("Hero banner updated");
      fetchConfigs();
    } catch {
      toast.error("Failed to upload image");
    } finally {
      setUploadingHero(false);
      if (heroInputRef.current) heroInputRef.current.value = "";
    }
  };

  const handleHeroSave = async () => {
    setSaving("hero_banner");
    try {
      await apiClient.admin.updateConfig("hero_banner", heroBanner);
      toast.success("Hero banner saved");
      fetchConfigs();
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(null);
    }
  };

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
      {/* Hero Banner */}
      <Card className="bg-[#1A1A1A] border-white/10">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <ImageIcon className="h-5 w-5" /> Hero Banner
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-white/60">
            Upload or set the hero banner image shown on the homepage.
          </p>
          <div className="flex items-center gap-3">
            <input
              ref={heroInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleHeroUpload}
            />
            <Button
              type="button"
              variant="outline"
              className="border-white/10 text-white hover:bg-white/10"
              onClick={() => heroInputRef.current?.click()}
              disabled={uploadingHero}
            >
              <Upload className="h-4 w-4 mr-2" />
              {uploadingHero ? "Uploading..." : "Upload Banner"}
            </Button>
            <span className="text-xs text-white/40">JPEG, PNG, WebP (max 10MB)</span>
          </div>
          {heroBanner && (
            <div className="mt-3 relative">
              <img
                src={heroBanner}
                alt="Hero Banner Preview"
                className="w-full max-h-48 object-cover rounded-lg border border-white/10"
              />
              <button
                onClick={() => { setHeroBanner(""); }}
                className="absolute top-2 right-2 bg-red-500 rounded-full p-1"
              >
                <X className="h-4 w-4 text-white" />
              </button>
            </div>
          )}
          <div className="flex items-end gap-3">
            <div className="flex-1 space-y-2">
              <Label className="text-white/60 text-xs">Or paste image URL</Label>
              <Input
                value={heroBanner}
                onChange={(e) => setHeroBanner(e.target.value)}
                className="bg-[#0A0A0A] border-white/10 text-white"
                placeholder="https://..."
              />
            </div>
            <Button
              size="sm"
              onClick={handleHeroSave}
              disabled={saving === "hero_banner"}
              className="bg-white text-black hover:bg-white/90"
            >
              <Save className="h-3 w-3 mr-1" />
              {saving === "hero_banner" ? "Saving..." : "Save"}
            </Button>
          </div>
        </CardContent>
      </Card>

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
                placeholder="e.g. site_title, contact_email, whatsapp_number"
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
          {configs.filter((c) => c.key !== "hero_banner").length === 0 ? (
            <p className="text-white/40 text-center py-8">
              No settings configured yet. Add your first setting above.
            </p>
          ) : (
            <div className="space-y-4">
              {configs
                .filter((c) => c.key !== "hero_banner")
                .map((config) => (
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
              {process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
