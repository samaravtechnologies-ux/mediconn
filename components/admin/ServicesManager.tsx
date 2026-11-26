"use client";

import { useState } from "react";
import { 
  Plus, 
  ExternalLink, 
  Edit3, 
  Eye, 
  Search, 
  Filter, 
  CheckCircle2, 
  Power,
  ToggleLeft,
  ToggleRight,
  ShieldAlert,
  Layers,
  Sparkles,
  Check,
  AlertCircle
} from "lucide-react";
import { ServicePageItem } from "@/lib/service-data";
import { updateService } from "@/app/actions/services";

interface ServicesManagerProps {
  services: ServicePageItem[];
  onEditService: (service: ServicePageItem) => void;
  onPreviewService: (service: ServicePageItem) => void;
  onAddNewService: () => void;
  onToggleStatus?: (slug: string, newStatus: "published" | "draft") => void;
}

export function ServicesManager({
  services: initialServices,
  onEditService,
  onPreviewService,
  onAddNewService,
  onToggleStatus,
}: ServicesManagerProps) {
  const [servicesList, setServicesList] = useState<ServicePageItem[]>(initialServices);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [togglingSlug, setTogglingSlug] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync if parent updates
  const services = initialServices;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggle = async (service: ServicePageItem) => {
    const newStatus: "published" | "draft" = service.status === "draft" ? "published" : "draft";
    setTogglingSlug(service.slug);

    // Optimistic parent notification
    if (onToggleStatus) {
      onToggleStatus(service.slug, newStatus);
    }

    try {
      const res = await updateService(service.slug, { status: newStatus });
      if (res && res.success) {
        showToast(`"${service.eyebrow}" is now ${newStatus === "published" ? "Enabled (Public)" : "Disabled (Draft)"}`);
      } else {
        showToast(`Failed to update status for ${service.eyebrow}`);
      }
    } catch (err) {
      console.error("Error toggling service status:", err);
      showToast("Error updating MongoDB status");
    } finally {
      setTogglingSlug(null);
    }
  };

  const filtered = services.filter((s) => {
    const matchesSearch =
      s.eyebrow.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || s.category === categoryFilter;
    const matchesStatus =
      statusFilter === "all" || (s.status || "published") === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = Array.from(new Set(services.map((s) => s.category)));
  const publishedCount = services.filter((s) => (s.status || "published") === "published").length;
  const draftCount = services.filter((s) => s.status === "draft").length;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#0b1c33] text-white px-5 py-3 rounded-xl shadow-2xl border border-cyan-500/30 text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">Hospital Services Catalog</h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {services.length} Total
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Enable or disable live public service routes, customize content section bands, and manage SEO visibility.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onAddNewService}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0b1c33] hover:bg-[#122847] text-white text-xs font-semibold rounded-xl transition-all shadow-xs hover:shadow cursor-pointer flex-shrink-0"
          >
            <Plus className="w-4 h-4" /> Add New Service
          </button>
        </div>
      </div>

      {/* Status Filter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => setStatusFilter("all")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            statusFilter === "all"
              ? "bg-slate-900 text-white border-slate-900 shadow-sm"
              : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">All Services</span>
            <Layers className="w-4 h-4 opacity-70" />
          </div>
          <p className="text-2xl font-black mt-1">{services.length}</p>
          <p className="text-[11px] opacity-70 mt-0.5">Full hospital service directory</p>
        </button>

        <button
          onClick={() => setStatusFilter("published")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            statusFilter === "published"
              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
              : "bg-white text-slate-700 border-slate-200 hover:border-emerald-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Enabled (Public)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black mt-1 text-emerald-700 dark:text-white">{publishedCount}</p>
          <p className="text-[11px] opacity-70 mt-0.5">Live on website and SEO indexed</p>
        </button>

        <button
          onClick={() => setStatusFilter("draft")}
          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
            statusFilter === "draft"
              ? "bg-amber-600 text-white border-amber-600 shadow-sm"
              : "bg-white text-slate-700 border-slate-200 hover:border-amber-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Disabled (Draft)</span>
            <Power className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black mt-1 text-amber-700 dark:text-white">{draftCount}</p>
          <p className="text-[11px] opacity-70 mt-0.5">Hidden from navigation & search</p>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search service title, slug, or category..."
            className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 outline-none focus:border-cyan-500 shadow-2xs"
          >
            <option value="all">All Categories ({categories.length})</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">Service & Slug</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Sections Active</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Enable / Disable</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((service, index) => {
                const isPublished = (service.status || "published") === "published";
                const isToggling = togglingSlug === service.slug;

                const sectionCount = [
                  service.intro,
                  service.features,
                  service.checklist,
                  service.longform,
                  service.process,
                ].filter(Boolean).length;

                return (
                  <tr 
                    key={service.id || service.slug} 
                    className={`transition-colors ${
                      isPublished ? "hover:bg-slate-50/70" : "bg-slate-50/40 hover:bg-slate-100/60 opacity-80"
                    }`}
                  >
                    {/* Title & Slug */}
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-slate-400 font-bold text-xs mt-0.5">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p 
                              className="font-bold text-sm text-[#0b1c33] hover:text-cyan-600 transition-colors cursor-pointer"
                              onClick={() => onEditService(service)}
                            >
                              {service.eyebrow}
                            </p>
                            {!isPublished && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                                Disabled
                              </span>
                            )}
                          </div>
                          <p className="text-slate-500 text-xs mt-0.5 line-clamp-1 max-w-sm">
                            {service.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-[11px] font-mono text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200/60">
                              /{service.slug}/
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4 font-medium text-slate-600">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold">
                        {service.category}
                      </span>
                    </td>

                    {/* Sections Configured */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-800 text-xs">
                          {sectionCount} Bands
                        </span>
                        <span className="text-slate-400 text-[11px]">
                          (Hero, Features, Steps)
                        </span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      {isPublished ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Enabled (Public)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                          Disabled (Draft)
                        </span>
                      )}
                    </td>

                    {/* Direct Enable / Disable Toggle Switch Button */}
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleToggle(service)}
                        disabled={isToggling}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                          isPublished
                            ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-300"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-300"
                        }`}
                        title={isPublished ? "Click to disable this service" : "Click to enable this service"}
                      >
                        <span
                          className={`w-7 h-4 flex items-center rounded-full p-0.5 transition-colors ${
                            isPublished ? "bg-emerald-600 justify-end" : "bg-slate-400 justify-start"
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full bg-white shadow-xs"></span>
                        </span>
                        <span>{isToggling ? "Updating..." : isPublished ? "Enabled" : "Disabled"}</span>
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEditService(service)}
                          className="p-1.5 text-slate-600 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors cursor-pointer"
                          title="Edit Sections & Content"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onPreviewService(service)}
                          className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Preview Public Page"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <a
                          href={`/${service.slug}/`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Open Live URL"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
