"use client";

import { useState } from "react";
import { 
  Plus, 
  ExternalLink, 
  Edit3, 
  Copy, 
  Trash2, 
  Eye, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { ServicePageItem } from "@/lib/service-data";

interface ServicesManagerProps {
  services: ServicePageItem[];
  onEditService: (service: ServicePageItem) => void;
  onPreviewService: (service: ServicePageItem) => void;
  onAddNewService: () => void;
}

export function ServicesManager({
  services,
  onEditService,
  onPreviewService,
  onAddNewService,
}: ServicesManagerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = services.filter((s) => {
    const matchesSearch =
      s.eyebrow.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Hospital Services Catalog</h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage public service routes, section sequences (Hero, Features, Checklist, Process), and schema data.
          </p>
        </div>

        <button
          onClick={onAddNewService}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0b1c33] hover:bg-[#122847] text-white text-xs font-semibold rounded-xl transition-all shadow-sm hover:shadow cursor-pointer flex-shrink-0"
        >
          <Plus className="w-4 h-4" /> Add New Service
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
            placeholder="Search by title, eyebrow, slug..."
            className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 outline-none focus:border-cyan-500 shadow-sm"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">Service & Slug</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Sections Active</th>
                <th className="py-3.5 px-4">Monthly Traffic</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((service, index) => {
                const sectionCount = [
                  service.intro,
                  service.features,
                  service.checklist,
                  service.longform,
                  service.process,
                ].filter(Boolean).length;

                return (
                  <tr key={service.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* Title & Slug */}
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-slate-400 font-bold text-xs mt-0.5">
                          0{index + 1}
                        </span>
                        <div>
                          <p className="font-bold text-sm text-[#0b1c33] hover:text-cyan-600 transition-colors cursor-pointer"
                             onClick={() => onEditService(service)}>
                            {service.eyebrow}
                          </p>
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
                          (Paper/Sand alt)
                        </span>
                      </div>
                    </td>

                    {/* Views & Inquiries */}
                    <td className="py-4 px-4">
                      <p className="font-bold text-slate-800">
                        {service.views.toLocaleString()} views
                      </p>
                      <p className="text-emerald-600 font-semibold text-[11px] mt-0.5">
                        {service.inquiries} inquiries
                      </p>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Published
                      </span>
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

