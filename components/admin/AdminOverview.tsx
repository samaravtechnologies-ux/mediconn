"use client";

import {
  ShieldCheck,
  ArrowUpRight,
  Plus,
  TrendingUp,
  Scale,
  Award,
  Briefcase,
} from "lucide-react";
import { ServicePageItem, HospitalInquiry } from "@/lib/service-data";
import { AdminView } from "./AdminSidebar";

interface AdminOverviewProps {
  services: ServicePageItem[];
  inquiries: HospitalInquiry[];
  onNavigateToServices: () => void;
  onNavigateToInquiries: () => void;
  onAddNewService: () => void;
  onSelectView?: (view: AdminView) => void;
}

const OFFERINGS = [
  {
    title: "Hospital Performance Transformation",
    desc: "Revitalizing healthcare operation & management performance excellence.",
    tag: "Performance Excellence",
    icon: TrendingUp,
    color: "border-blue-200 hover:border-blue-400 bg-blue-50/20",
  },
  {
    title: "Medico Legal",
    desc: "Legal consulting that protects professional integrity and resolves disputes.",
    tag: "Claim & Debt Management",
    icon: Scale,
    color: "border-indigo-200 hover:border-indigo-400 bg-indigo-50/20",
  },
  {
    title: "Hospital Accreditation Consulting",
    desc: "Advising, educating & training hospitals for effective NABH implementation.",
    tag: "Accreditation Assistance",
    icon: Award,
    color: "border-emerald-200 hover:border-emerald-400 bg-emerald-50/20",
  },
  {
    title: "Hospital Business Development",
    desc: "Identifying each hospital's needs to build an effective growth strategy.",
    tag: "Medical Tourism",
    icon: Briefcase,
    color: "border-amber-200 hover:border-amber-400 bg-amber-50/20",
  },
];

export function AdminOverview({ onNavigateToServices, onAddNewService }: AdminOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0b1c33] via-[#0f2e54] to-[#009bb0] rounded-2xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold tracking-wider uppercase mb-1">
            <ShieldCheck className="w-4 h-4" /> Website CMS & Portal Administration
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">Medicon Group Control Center</h1>
          <p className="text-white/80 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
            Manage every page of the Medicon Group website from one place.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={onAddNewService}
            className="px-4 py-2.5 bg-white text-[#0b1c33] hover:bg-slate-100 rounded-xl text-xs font-bold flex items-center gap-2 shadow transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-cyan-600" /> New Service Page
          </button>
        </div>
      </div>

      {/* What We Provide */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-bold text-base text-slate-900">What We Provide</h3>
          <p className="text-xs text-slate-500">Medicon Group&apos;s core offerings</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OFFERINGS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onClick={onNavigateToServices}
                className={`p-4 rounded-xl border ${item.color} transition-all cursor-pointer flex flex-col justify-between group hover:shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center text-slate-700 group-hover:text-cyan-700 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-3 pt-2 flex items-center justify-between text-xs font-semibold text-cyan-700 group-hover:text-cyan-800">
                  <span>Manage</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
