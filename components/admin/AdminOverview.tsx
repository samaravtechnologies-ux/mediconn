"use client";

import { 
  Layers, 
  Inbox, 
  TrendingUp, 
  ShieldCheck, 
  ArrowUpRight, 
  Plus, 
  ExternalLink, 
  FileText,
  Clock,
  Building2,
  CheckCircle2,
  Home,
  Users,
  BookOpen,
  HelpCircle,
  MapPin,
  Sparkles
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

export function AdminOverview({
  services,
  inquiries,
  onNavigateToServices,
  onNavigateToInquiries,
  onAddNewService,
  onSelectView,
}: AdminOverviewProps) {
  const totalViews = services.reduce((acc, s) => acc + s.views, 0);

  const quickPages = [
    {
      id: "home" as AdminView,
      title: "Home Page CMS",
      desc: "Hero, Value Pillars, Hospital Reviews & Partner Carousel",
      icon: Home,
      badge: "Core Page",
      color: "border-blue-200 hover:border-blue-400 bg-blue-50/20",
    },
    {
      id: "services" as AdminView,
      title: "Services & Solutions",
      desc: "All 11 Hospital Operations & Consultation Routes",
      icon: Layers,
      badge: "11 Services",
      color: "border-cyan-200 hover:border-cyan-400 bg-cyan-50/20",
    },
    {
      id: "about" as AdminView,
      title: "About Medicon",
      desc: "Story, National Reach, Metrics & Board of Directors",
      icon: Users,
      badge: "Corporate",
      color: "border-indigo-200 hover:border-indigo-400 bg-indigo-50/20",
    },
    {
      id: "blog" as AdminView,
      title: "Blog & Insights CMS",
      desc: "5 Published Comprehensive Healthcare Guides",
      icon: BookOpen,
      badge: "5 Articles",
      color: "border-emerald-200 hover:border-emerald-400 bg-emerald-50/20",
    },
    {
      id: "faq" as AdminView,
      title: "FAQ Knowledge Base",
      desc: "TPA, Recovery & Empanelment Answers",
      icon: HelpCircle,
      badge: "24+ FAQs",
      color: "border-amber-200 hover:border-amber-400 bg-amber-50/20",
    },
    {
      id: "contact" as AdminView,
      title: "Contact & Offices",
      desc: "Dwarka HQs, Gurugram Office & Helpline Desks",
      icon: MapPin,
      badge: "3 Locations",
      color: "border-purple-200 hover:border-purple-400 bg-purple-50/20",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0b1c33] via-[#0f2e54] to-[#009bb0] rounded-2xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold tracking-wider uppercase mb-1">
            <ShieldCheck className="w-4 h-4" /> Universal Website CMS & Portal Administration
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">Medicon Group Unified Control Center</h1>
          <p className="text-white/80 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
            Full administrative control over all pages: Home, About Us, 11 Services, Insights Blog, FAQ Knowledge Base, Contact Desks, and Hospital Leads.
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

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div 
          onClick={onNavigateToServices}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:border-cyan-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Live Services</span>
            <Layers className="w-4 h-4 text-cyan-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-3xl font-bold text-slate-900">{services.length}</div>
          <p className="text-[11px] text-cyan-700 font-semibold mt-1">
            11 active solutions & consultations
          </p>
        </div>

        <div 
          onClick={onNavigateToInquiries}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:border-amber-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Hospital Leads</span>
            <Inbox className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-3xl font-bold text-slate-900">{inquiries.length}</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">
            +3 incoming this week
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Total Monthly Views</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {totalViews.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Across all public routes</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Platform Health</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-emerald-600">100%</div>
          <p className="text-[11px] text-slate-400 mt-1">30 routes static & validated</p>
        </div>
      </div>

      {/* Website Sections Quick Access Grid */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-base text-slate-900">Website Page Managers</h3>
            <p className="text-xs text-slate-500">Jump directly to manage any page of the Medicon Group platform</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickPages.map((page) => {
            const Icon = page.icon;
            return (
              <div
                key={page.id}
                onClick={() => onSelectView?.(page.id)}
                className={`p-4 rounded-xl border ${page.color} transition-all cursor-pointer flex flex-col justify-between group hover:shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center text-slate-700 group-hover:text-cyan-700 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      {page.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                    {page.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {page.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2 flex items-center justify-between text-xs font-semibold text-cyan-700 group-hover:text-cyan-800">
                  <span>Open Manager</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Grid: Services & Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Quick Services Overview */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-base text-slate-900">Configured Service Routes ({services.length})</h3>
              <p className="text-xs text-slate-500">Live dynamic services catalog</p>
            </div>
            <button
              onClick={onNavigateToServices}
              className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
            >
              Manage all <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {services.map((srv, idx) => (
              <div
                key={srv.id}
                className="p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#0b1c33]">{srv.eyebrow}</h4>
                    <span className="text-[11px] font-mono text-cyan-700">/{srv.slug}/</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {srv.category}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    {srv.views.toLocaleString()} views
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Inquiries */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-base text-slate-900">Hospital Leads Pipeline</h3>
              <p className="text-xs text-slate-500">Incoming inquiries from hospital leadership</p>
            </div>
            <button
              onClick={onNavigateToInquiries}
              className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
            >
              View table <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {inquiries.slice(0, 4).map((inq) => (
              <div
                key={inq.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-cyan-600" />
                    {inq.hospitalName}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                    {inq.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Req: {inq.serviceRequested}</span>
                  <span>{inq.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
