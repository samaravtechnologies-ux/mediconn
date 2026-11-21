"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Bell, 
  Menu, 
  X, 
  Search, 
  ExternalLink, 
  Plus, 
  Check, 
  Sparkles, 
  HelpCircle,
  Building2,
  FileCode2,
  ShieldCheck,
  Save
} from "lucide-react";
import { AdminSidebar, AdminView } from "./AdminSidebar";
import { ServicesManager } from "./ServicesManager";
import { ServiceContentEditor } from "./ServiceContentEditor";
import { HospitalInquiriesManager } from "./HospitalInquiriesManager";
import { AdminOverview } from "./AdminOverview";
import { HomePageManager } from "./HomePageManager";
import { AboutPageManager } from "./AboutPageManager";
import { BlogManager } from "./BlogManager";
import { FaqManager } from "./FaqManager";
import { ContactManager } from "./ContactManager";
import { getServices, updateService, createService } from "@/app/actions/services";
import { getInquiries, updateInquiryStatus } from "@/app/actions/inquiries";
import { 
  INITIAL_SERVICES, 
  INITIAL_INQUIRIES, 
  ServicePageItem, 
  HospitalInquiry 
} from "@/lib/service-data";

export function AdminPanelLayout() {
  const [currentView, setCurrentView] = useState<AdminView>("overview");
  const [services, setServices] = useState<ServicePageItem[]>(INITIAL_SERVICES);
  const [inquiries, setInquiries] = useState<HospitalInquiry[]>(INITIAL_INQUIRIES);
  const [selectedService, setSelectedService] = useState<ServicePageItem | null>(INITIAL_SERVICES[0]);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);

  // Load live data from MongoDB Atlas on mount
  useEffect(() => {
    async function loadLiveData() {
      try {
        const [dbServices, dbInquiries] = await Promise.all([
          getServices(),
          getInquiries(),
        ]);
        if (dbServices && dbServices.length > 0) {
          setServices(dbServices);
          setSelectedService(dbServices[0]);
        }
        if (dbInquiries && dbInquiries.length > 0) {
          setInquiries(
            dbInquiries.map((i: any) => ({
              id: i.inquiryCode || i._id || i.id,
              hospitalName: i.hospitalName,
              contactPerson: i.contactPerson,
              email: i.email,
              phone: i.phone,
              serviceRequested: i.serviceRequested,
              bedsCount: i.bedsCount || "100 Beds",
              city: i.city || "India",
              status: i.status || "New",
              date: i.createdAt ? new Date(i.createdAt).toLocaleDateString() : "Recent",
              _id: i._id,
            }))
          );
        }
      } catch (err) {
        console.error("Live MongoDB Atlas sync error:", err);
      }
    }
    loadLiveData();
  }, []);

  // New Service Form State
  const [newTitle, setNewTitle] = useState("");
  const [newEyebrow, setNewEyebrow] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newCategory, setNewCategory] = useState("Solutions");
  const [newLede, setNewLede] = useState("");

  const handleEditService = (service: ServicePageItem) => {
    setSelectedService(service);
    setCurrentView("editor");
  };

  const handleSaveService = async (updated: ServicePageItem) => {
    setServices((prev) => prev.map((s) => (s.slug === updated.slug ? updated : s)));
    setSelectedService(updated);
    try {
      await updateService(updated.slug, updated);
    } catch (err) {
      console.error("Failed to update service in MongoDB:", err);
    }
  };

  const handleUpdateInquiryStatus = async (id: string, newStatus: HospitalInquiry["status"]) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq))
    );
    try {
      const inq = inquiries.find((i) => i.id === id);
      const docId = (inq as any)?._id || id;
      await updateInquiryStatus(docId, newStatus);
    } catch (err) {
      console.error("Failed to update inquiry status in MongoDB:", err);
    }
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSlug) return;

    const newService: ServicePageItem = {
      id: `srv-${Date.now().toString().slice(-4)}`,
      slug: newSlug.toLowerCase().replace(/\s+/g, "-"),
      eyebrow: newEyebrow || newTitle,
      title: newTitle,
      lede: newLede || "Comprehensive healthcare management service delivered by Medicon executives.",
      category: newCategory,
      image: "/media/service-default.jpg",
      imageAlt: `${newTitle} consulting session with hospital leadership`,
      status: "published",
      updatedAt: new Date().toISOString().split("T")[0],
      views: 0,
      inquiries: 0,
      ctaHeading: `Ready to implement ${newTitle} for your hospital?`,
      intro: {
        eyebrow: "We act as a key catalyst",
        heading: `Strategic ${newTitle} For Modern Healthcare Providers`,
        body: "Medicon executives partner with your management to streamline operations, train clinical staff, and maximize financial performance.",
        bullets: [
          "Direct compliance alignment with national healthcare benchmarks",
          "Dedicated on-site & remote executive project leadership",
          "Measurable KPI enhancements within 45 days of deployment"
        ]
      },
      features: {
        eyebrow: "Core Capabilities",
        heading: "What Medicon Delivers",
        columns: 3,
        items: [
          { title: "Assessment & Gap Audit", description: "Comprehensive baseline inspection of historic data, workflows, and protocols." },
          { title: "Execution & Liaison", description: "Hands-on implementation of standard operating procedures." },
          { title: "Continuous Monitoring", description: "Weekly executive dashboard reviews and ongoing tariff protection." }
        ]
      }
    };

    setServices([newService, ...services]);
    setShowAddServiceModal(false);
    setSelectedService(newService);
    setCurrentView("editor");

    try {
      await createService(newService);
    } catch (err) {
      console.error("Failed to create service in MongoDB:", err);
    }

    // Reset inputs
    setNewTitle("");
    setNewEyebrow("");
    setNewSlug("");
    setNewLede("");
  };

  const getBreadcrumbTitle = () => {
    switch (currentView) {
      case "overview": return "Dashboard Overview";
      case "inquiries": return "Hospital Leads & Inquiries";
      case "services": return "Services & Solutions (11 Routes)";
      case "editor": return `Section Editor / ${selectedService?.eyebrow || "Service"}`;
      case "home": return "Home Page CMS";
      case "about": return "About Us CMS";
      case "blog": return "Blog & Insights CMS";
      case "faq": return "FAQ Knowledge Base";
      case "contact": return "Contact & Offices CMS";
      case "seo": return "SEO & Schema.org";
      case "settings": return "Portal Settings";
      default: return currentView;
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-slate-800 flex font-sans">
      {/* Desktop Left Sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen">
        <AdminSidebar
          currentView={currentView}
          onSelectView={(view) => {
            setCurrentView(view);
            if (view === "editor" && !selectedService) {
              setSelectedService(services[0]);
            }
          }}
          inquiriesCount={inquiries.filter((i) => i.status === "New").length}
          servicesCount={services.length}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-72 bg-[#0b1c33] h-full shadow-2xl">
            <AdminSidebar
              currentView={currentView}
              onSelectView={(view) => {
                setCurrentView(view);
                setIsMobileSidebarOpen(false);
                if (view === "editor" && !selectedService) {
                  setSelectedService(services[0]);
                }
              }}
              inquiriesCount={inquiries.filter((i) => i.status === "New").length}
              servicesCount={services.length}
            />
          </div>
        </div>
      )}

      {/* Main Workspace Area (Right of Left Sidebar) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Navigation */}
        <header className="bg-white border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Path */}
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-[#0b1c33] font-bold">Medicon Admin</span>
              <span>/</span>
              <span className="text-slate-800 font-semibold">
                {getBreadcrumbTitle()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
            >
              Live Site <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => setShowAddServiceModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0b1c33] hover:bg-[#122847] text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> New Service
            </button>

            <div className="relative">
              <span className="w-2 h-2 rounded-full bg-cyan-500 absolute -top-0.5 -right-0.5 animate-pulse"></span>
              <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors">
                <Bell className="w-4 h-4" />
              </div>
            </div>
          </div>
        </header>

        {/* Workspace Body */}
        <main className="p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto flex-1">
          {currentView === "overview" && (
            <AdminOverview
              services={services}
              inquiries={inquiries}
              onNavigateToServices={() => setCurrentView("services")}
              onNavigateToInquiries={() => setCurrentView("inquiries")}
              onAddNewService={() => setShowAddServiceModal(true)}
              onSelectView={(v) => setCurrentView(v)}
            />
          )}

          {currentView === "home" && <HomePageManager />}

          {currentView === "about" && <AboutPageManager />}

          {currentView === "blog" && <BlogManager />}

          {currentView === "faq" && <FaqManager />}

          {currentView === "contact" && <ContactManager />}

          {currentView === "services" && (
            <ServicesManager
              services={services}
              onEditService={handleEditService}
              onPreviewService={(srv) => {
                setSelectedService(srv);
                setCurrentView("editor");
              }}
              onAddNewService={() => setShowAddServiceModal(true)}
            />
          )}

          {currentView === "editor" && (
            <ServiceContentEditor
              service={selectedService || services[0]}
              onSave={handleSaveService}
              onBack={() => setCurrentView("services")}
            />
          )}

          {currentView === "inquiries" && (
            <HospitalInquiriesManager
              inquiries={inquiries}
              onUpdateStatus={handleUpdateInquiryStatus}
            />
          )}

          {currentView === "seo" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-cyan-600" />
                  SEO, OpenGraph & Structured Schema Configuration
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Global search engine optimization settings across all public website pages and dynamic service routes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                  <span className="font-bold text-slate-800">Primary Domain (SITE_URL)</span>
                  <input
                    type="text"
                    readOnly
                    value="https://medicongroupindia.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-slate-700"
                  />
                  <p className="text-slate-400 text-[11px]">Canonical root for absoluteUrl calculations.</p>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                  <span className="font-bold text-slate-800">Target Country / Geo-Targeting</span>
                  <input
                    type="text"
                    readOnly
                    value="India (ISO-3166 IN)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-slate-700"
                  />
                  <p className="text-slate-400 text-[11px]">Applied to Schema.org areaServed attribute.</p>
                </div>
              </div>

              <div className="bg-slate-900 text-slate-200 p-5 rounded-xl font-mono text-xs">
                <p className="text-emerald-400 font-bold mb-2">// Verified Next.js Schema.org JSON-LD Output</p>
                <p className="text-cyan-300">&lt;script type=&quot;application/ld+json&quot;&gt; {JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Organization",
                  "name": "Medicon Group",
                  "url": "https://medicongroupindia.com",
                  "logo": "https://medicongroupindia.com/brand/medicon-logo.png",
                  "telephone": "+91-11-45038610",
                  "email": "corpoffice@medicongroupindia.com"
                }, null, 2)} &lt;/script&gt;</p>
              </div>
            </div>
          )}

          {currentView === "settings" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Portal CMS Settings</h2>
              <div className="space-y-4 text-xs max-w-xl">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Corporate Hotline</label>
                  <input
                    type="text"
                    defaultValue="+91-7777000560"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Support Email</label>
                  <input
                    type="text"
                    defaultValue="corpoffice@medicongroupindia.com"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Corporate Office Address</label>
                  <input
                    type="text"
                    defaultValue="270, Udyog Vihar, Phase-2, Sector 20, Gurugram, Haryana - 122002"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add New Service Modal */}
      {showAddServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">Add New Service Page</h3>
              <button
                onClick={() => setShowAddServiceModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateService} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Clinical Audit & Assurance"
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    if (!newSlug) {
                      setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
                    }
                  }}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Eyebrow *</label>
                  <input
                    type="text"
                    placeholder="e.g. Clinical Governance"
                    value={newEyebrow}
                    onChange={(e) => setNewEyebrow(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    placeholder="clinical-audit-assurance"
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ServicePageItem["category"])}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="Solutions">Solutions</option>
                  <option value="Consultations">Consultations</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Lede / Summary</label>
                <textarea
                  rows={2}
                  placeholder="2 sentence value proposition for hospital management..."
                  value={newLede}
                  onChange={(e) => setNewLede(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddServiceModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                >
                  Create & Open Visual Editor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
