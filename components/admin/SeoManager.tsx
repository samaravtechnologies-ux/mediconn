"use client";

import { useState, useEffect } from "react";
import { 
  Sparkles, 
  Search, 
  Check, 
  Save, 
  Globe, 
  Share2, 
  Tag, 
  Eye, 
  ExternalLink, 
  AlertCircle, 
  Plus, 
  X,
  FileCode2,
  Sliders,
  Layers,
  ArrowRight
} from "lucide-react";
import Image from "next/image";
import { getSeoConfig, saveSeoConfig, getAllSeoConfigs } from "@/app/actions/seo";
import { SITE_URL } from "@/lib/seo";

interface SeoPageTarget {
  id: string; // route key
  label: string;
  category: "Core" | "Services" | "Content" | "Global";
  path: string;
  defaultTitle: string;
  defaultDescription: string;
  defaultKeywords: string[];
}

const SEO_TARGETS: SeoPageTarget[] = [
  {
    id: "home",
    label: "Home Page",
    category: "Core",
    path: "/",
    defaultTitle: "Hospital Claims & Operations Partner | Medicon Group",
    defaultDescription: "Medicon Group India handles TPA desks, cashless payment recovery, hospital empanelment, and healthcare consulting so hospitals stay focused on care.",
    defaultKeywords: ["TPA Desk Management", "Hospital Payment Recovery", "Cashless Mediclaim", "Hospital Empanelment", "Healthcare Consulting India"]
  },
  {
    id: "about-medicon",
    label: "About Medicon",
    category: "Core",
    path: "/about-medicon/",
    defaultTitle: "About Medicon Group | India's Leading Hospital Advisory",
    defaultDescription: "Unit of Medi Consultant Pvt Ltd with 100+ colleagues across 29 states delivering health claim audit, TPA desk operations, recovery and medico-legal advisory.",
    defaultKeywords: ["About Medicon Group", "Medi Consultant Private Limited", "Healthcare Consulting Team", "Hospital Empanelment Agency", "TPA Audit Services"]
  },
  {
    id: "tpa-desk-management",
    label: "TPA Desk Management",
    category: "Services",
    path: "/tpa-desk-management/",
    defaultTitle: "TPA Desk Management for Hospitals | Medicon Group",
    defaultDescription: "End-to-end management of your hospital's cashless desk. Real-time pre-authorisations, queries, query resolution and claims submission.",
    defaultKeywords: ["TPA Desk Management", "Cashless Mediclaim Desk", "Pre-authorisation queries", "Hospital TPA Outsourcing", "Insurance Desk Operations"]
  },
  {
    id: "hospital-empanelment",
    label: "Hospital Empanelment",
    category: "Services",
    path: "/hospital-empanelment/",
    defaultTitle: "Hospital Empanelment Services (CGHS, ECHS, GIPSA) | Medicon",
    defaultDescription: "Empanelment with all private TPAs, insurance companies, CGHS, ESIC, ECHS, PMJAY, and public sector undertakings for Indian hospitals.",
    defaultKeywords: ["Hospital Empanelment", "CGHS Empanelment Consultant", "GIPSA Empanelment", "ECHS Hospital Registration", "Cashless Network Hospital"]
  },
  {
    id: "payment-recovery",
    label: "Payment Recovery",
    category: "Services",
    path: "/payment-recovery/",
    defaultTitle: "Hospital Claim Payment Recovery | Medicon Group",
    defaultDescription: "Systematic assessment and recovery of stuck, delayed or underpaid claims from TPAs, insurance companies and government health schemes.",
    defaultKeywords: ["Hospital Claim Recovery", "TPA Payment Reconciliation", "Denied Claims Settlement", "Cashless Claim Recovery", "Hospital Billing Audit"]
  },
  {
    id: "claims-management",
    label: "Claims Management",
    category: "Services",
    path: "/claims-management/",
    defaultTitle: "Complete Claims Management for Healthcare Providers | Medicon",
    defaultDescription: "From admission verification through to query compliance and final settlement. Clean claims processing that improves approval speed and revenue.",
    defaultKeywords: ["Health Claims Management", "Claim Settlement Ratio", "Hospital RCM", "Pre-auth Processing", "Health Insurance Claims"]
  },
  {
    id: "claim-settlement",
    label: "Claim Settlement",
    category: "Services",
    path: "/claim-settlement/",
    defaultTitle: "Health Insurance Claim Settlement Advisory | Medicon",
    defaultDescription: "Accelerating payout turnaround times for hospital cashless and reimbursement claims through dedicated insurer desk liaison.",
    defaultKeywords: ["Claim Settlement", "TPA Reimbursement", "Hospital Insurance Liaison", "Cashless Claim Payout", "Health Insurance Settlement"]
  },
  {
    id: "clinical-audit-assurance",
    label: "Clinical Audit & Assurance",
    category: "Services",
    path: "/clinical-audit-assurance/",
    defaultTitle: "Hospital Clinical Audit & Quality Assurance | Medicon",
    defaultDescription: "Independent clinical governance reviews, medical documentation audits, and statutory compliance assessments for healthcare institutions.",
    defaultKeywords: ["Clinical Audit", "Hospital Quality Assurance", "Medical Records Audit", "Clinical Governance India", "Healthcare Statutory Compliance"]
  },
  {
    id: "investigation",
    label: "Health Claim Investigation",
    category: "Services",
    path: "/investigation/",
    defaultTitle: "Health Claim Investigation & Verification | Medicon",
    defaultDescription: "Professional investigation, hospital verification, fraud risk mitigation, and ground checks for health insurance claims across 29 states.",
    defaultKeywords: ["Health Claim Investigation", "Claim Verification", "Insurance Fraud Detection", "Hospital Investigation Desk", "Medical Claim Verification"]
  },
  {
    id: "hospital-accreditation",
    label: "Hospital Accreditation",
    category: "Services",
    path: "/hospital-accreditation/",
    defaultTitle: "NABH & NABL Accreditation Consultancy | Medicon",
    defaultDescription: "End-to-end guidance for entry-level and full NABH accreditation, NABL lab certification, standard operating procedures and mock audits.",
    defaultKeywords: ["NABH Accreditation Consultant", "NABL Lab Certification", "Hospital SOPs", "Hospital Quality Standards", "NABH Inspection Preparation"]
  },
  {
    id: "hospital-planning-and-designing",
    label: "Hospital Planning & Design",
    category: "Services",
    path: "/hospital-planning-and-designing/",
    defaultTitle: "Hospital Planning & Architectural Design | Medicon",
    defaultDescription: "Architecture, infrastructure planning, department workflow design, and statutory licensing for new and expanding healthcare facilities.",
    defaultKeywords: ["Hospital Architectural Planning", "Hospital Infrastructure Design", "Healthcare Facility Planning", "OT Design Guidelines", "NABH Compliant Hospital Layout"]
  },
  {
    id: "hospital-recruitment",
    label: "Healthcare Recruitment",
    category: "Services",
    path: "/hospital-recruitment/",
    defaultTitle: "Hospital & Medical Staff Recruitment Services | Medicon",
    defaultDescription: "Specialised executive search and staffing for clinical directors, hospital administrators, nursing leadership, TPA managers and medical staff.",
    defaultKeywords: ["Healthcare Recruitment", "Hospital Doctor Staffing", "TPA Executive Hiring", "Hospital Administrator Recruitment", "Medical Staffing Agency"]
  },
  {
    id: "hospital-marketing",
    label: "Hospital Marketing",
    category: "Services",
    path: "/hospital-marketing/",
    defaultTitle: "Hospital Marketing & Patient Acquisition | Medicon",
    defaultDescription: "Reputation building, local doctor referral networks, institutional corporate tie-ups, and ethical brand visibility for hospitals.",
    defaultKeywords: ["Hospital Marketing Agency", "Patient Acquisition Strategy", "Doctor Referral Network", "Hospital Brand Visibility", "Healthcare Digital Marketing"]
  },
  {
    id: "blog",
    label: "Blog & Insights Index",
    category: "Content",
    path: "/blog/",
    defaultTitle: "Hospital Insights & Revenue Cycle Guidance | Medicon Group",
    defaultDescription: "Practical guidance on revenue cycle management, TPA desk operations and the financial metrics that matter for Indian hospitals.",
    defaultKeywords: ["Hospital Revenue Cycle Blog", "TPA Desk Best Practices", "Healthcare Finance India", "Hospital Management Insights"]
  },
  {
    id: "faq",
    label: "FAQ Knowledge Base",
    category: "Content",
    path: "/faq/",
    defaultTitle: "Frequently Asked Questions | Medicon Group",
    defaultDescription: "Answers to common questions about Medicon Group's TPA desk management, payment recovery, empanelment, accreditation, and advisory services.",
    defaultKeywords: ["Hospital Operations FAQ", "TPA Desk FAQs", "Cashless Mediclaim Questions", "Empanelment Process FAQ"]
  },
  {
    id: "contact-2",
    label: "Contact & Consultation",
    category: "Core",
    path: "/contact-2/",
    defaultTitle: "Contact Medicon Group | Hospital Advisory & Operations Desk",
    defaultDescription: "Reach our hospital operations team for immediate assistance with TPA desk management, empanelment, or stuck claim payment recovery.",
    defaultKeywords: ["Contact Medicon Group", "Hospital Operations Hotline", "TPA Consultation Delhi NCR", "Gurugram Healthcare Office"]
  },
  {
    id: "default",
    label: "Global Default Fallback",
    category: "Global",
    path: "/*",
    defaultTitle: "Medicon Group | Hospital Claims & Operations Partner",
    defaultDescription: "Specialised healthcare operations, TPA desk management, claims recovery, empanelment, and hospital consulting across India.",
    defaultKeywords: ["Medicon Group", "Hospital Management", "TPA Solutions", "Healthcare Advisory India"]
  }
];

export function SeoManager() {
  const [selectedTarget, setSelectedTarget] = useState<SeoPageTarget>(SEO_TARGETS[0]);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for the selected target
  const [metaTitle, setMetaTitle] = useState(selectedTarget.defaultTitle);
  const [metaDescription, setMetaDescription] = useState(selectedTarget.defaultDescription);
  const [keywords, setKeywords] = useState<string[]>(selectedTarget.defaultKeywords);
  const [newKeywordInput, setNewKeywordInput] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [ogDescription, setOgDescription] = useState("");
  const [ogImage, setOgImage] = useState("/media/banners/medicon-portfolio-2026-cover.png");
  const [canonical, setCanonical] = useState(selectedTarget.path);
  const [noIndex, setNoIndex] = useState(false);

  // Cache of existing configs from MongoDB
  const [savedConfigs, setSavedConfigs] = useState<Record<string, any>>({});

  // 1. Load all SEO configs from DB on mount
  useEffect(() => {
    async function loadAllConfigs() {
      try {
        const configs = await getAllSeoConfigs();
        const map: Record<string, any> = {};
        configs.forEach((item: any) => {
          map[item.route] = item;
        });
        setSavedConfigs(map);

        // Populate initial target if saved in DB
        if (map[selectedTarget.id]) {
          const cfg = map[selectedTarget.id];
          setMetaTitle(cfg.metaTitle || selectedTarget.defaultTitle);
          setMetaDescription(cfg.metaDescription || selectedTarget.defaultDescription);
          setKeywords(cfg.metaKeywords?.length ? cfg.metaKeywords : selectedTarget.defaultKeywords);
          setOgTitle(cfg.ogTitle || "");
          setOgDescription(cfg.ogDescription || "");
          setOgImage(cfg.ogImage || "/media/banners/medicon-portfolio-2026-cover.png");
          setCanonical(cfg.canonical || selectedTarget.path);
          setNoIndex(cfg.noIndex || false);
        }
      } catch (err) {
        console.error("Failed to load SEO configs:", err);
      }
    }
    loadAllConfigs();
  }, []);

  // 2. When switching target page
  const handleSelectTarget = (target: SeoPageTarget) => {
    setSelectedTarget(target);
    const existing = savedConfigs[target.id];
    if (existing) {
      setMetaTitle(existing.metaTitle || target.defaultTitle);
      setMetaDescription(existing.metaDescription || target.defaultDescription);
      setKeywords(existing.metaKeywords?.length ? existing.metaKeywords : target.defaultKeywords);
      setOgTitle(existing.ogTitle || "");
      setOgDescription(existing.ogDescription || "");
      setOgImage(existing.ogImage || "/media/banners/medicon-portfolio-2026-cover.png");
      setCanonical(existing.canonical || target.path);
      setNoIndex(existing.noIndex || false);
    } else {
      setMetaTitle(target.defaultTitle);
      setMetaDescription(target.defaultDescription);
      setKeywords(target.defaultKeywords);
      setOgTitle("");
      setOgDescription("");
      setOgImage("/media/banners/medicon-portfolio-2026-cover.png");
      setCanonical(target.path);
      setNoIndex(false);
    }
  };

  // 3. Save to MongoDB
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await saveSeoConfig(selectedTarget.id, {
        metaTitle,
        metaDescription,
        metaKeywords: keywords,
        ogTitle,
        ogDescription,
        ogImage,
        canonical,
        noIndex,
      });

      setIsSaving(false);
      if (res.success) {
        setSavedConfigs((prev) => ({
          ...prev,
          [selectedTarget.id]: res.config,
        }));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert("Failed to save: " + res.error);
      }
    } catch {
      setIsSaving(false);
      alert("Error saving SEO configuration.");
    }
  };

  // 4. Keyword helpers
  const handleAddKeyword = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newKeywordInput.trim();
    if (!trimmed) return;
    if (!keywords.includes(trimmed)) {
      setKeywords([...keywords, trimmed]);
    }
    setNewKeywordInput("");
  };

  const handleRemoveKeyword = (tagToRemove: string) => {
    setKeywords(keywords.filter((t) => t !== tagToRemove));
  };

  const handleAddPresetKeyword = (tag: string) => {
    if (!keywords.includes(tag)) {
      setKeywords([...keywords, tag]);
    }
  };

  // Reset to default
  const handleResetToDefault = () => {
    setMetaTitle(selectedTarget.defaultTitle);
    setMetaDescription(selectedTarget.defaultDescription);
    setKeywords(selectedTarget.defaultKeywords);
    setOgTitle("");
    setOgDescription("");
    setCanonical(selectedTarget.path);
    setNoIndex(false);
  };

  // Filtered targets
  const filteredTargets = SEO_TARGETS.filter((t) => {
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    const matchesSearch = t.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.path.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // SERP length indicators
  const titleLength = metaTitle.length;
  const descLength = metaDescription.length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-cyan-50 rounded-xl text-cyan-700">
              <FileCode2 className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Search Engine Optimization (SEO) &amp; Meta Tags Manager
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Manage page-level <code className="bg-slate-100 px-1 py-0.5 rounded text-cyan-800 font-mono text-[11px]">&lt;title&gt;</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-cyan-800 font-mono text-[11px]">&lt;meta name=&quot;description&quot;&gt;</code>, and <code className="bg-slate-100 px-1 py-0.5 rounded text-cyan-800 font-mono text-[11px]">&lt;meta name=&quot;keywords&quot;&gt;</code> tags. Changes sync with Google SERP and live Next.js HTML headers.
          </p>
        </div>

        {/* Global Save Button */}
        <div className="flex items-center gap-3">
          {saveSuccess && (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-fadeIn">
              <Check className="w-3.5 h-3.5" /> Published to Database!
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b1c33] hover:bg-cyan-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSaving ? (
              <span className="inline-block size-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Save SEO Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ======================================================== */}
        {/* LEFT COLUMN: PAGE SELECTOR                               */}
        {/* ======================================================== */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-cyan-600" />
              Select Target Page
            </h2>
            <span className="text-[11px] font-semibold text-slate-400">
              {filteredTargets.length} Pages
            </span>
          </div>

          {/* Search filter */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search page route or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-cyan-500"
            />
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["All", "Core", "Services", "Content", "Global"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#0b1c33] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Page targets list */}
          <div className="space-y-1.5 max-h-[580px] overflow-y-auto pr-1">
            {filteredTargets.map((target) => {
              const isSelected = selectedTarget.id === target.id;
              const hasCustomConfig = !!savedConfigs[target.id];

              return (
                <button
                  key={target.id}
                  type="button"
                  onClick={() => handleSelectTarget(target)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? "bg-cyan-50/70 border-cyan-400 text-cyan-900 shadow-xs"
                      : "bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50/60 text-slate-700"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs truncate">{target.label}</span>
                      {hasCustomConfig && (
                        <span className="inline-block size-1.5 rounded-full bg-emerald-500" title="Custom SEO active in database" />
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                      {target.path}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-cyan-200/80 text-cyan-800"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    {target.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* RIGHT COLUMN: SEO EDITORS & PREVIEWS                     */}
        {/* ======================================================== */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Live Google SERP Snippet Preview */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-blue-600" />
                Live Google Search (SERP) Preview
              </span>
              <span className="text-[11px] font-semibold text-slate-400">
                Desktop Google Preview
              </span>
            </div>

            {/* Google Search Result Box */}
            <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 font-sans space-y-1">
              <div className="flex items-center gap-2 text-[12px] text-slate-600">
                <div className="size-4 rounded-full bg-cyan-700 text-white flex items-center justify-center text-[9px] font-bold">
                  M
                </div>
                <div className="truncate font-normal">
                  <span className="text-slate-900 font-semibold">Medicon Group</span>
                  <span className="text-slate-400 mx-1">›</span>
                  <span className="text-slate-500 text-[11px]">
                    https://www.medicongroupindia.com{selectedTarget.path}
                  </span>
                </div>
              </div>

              {/* Title Link */}
              <h3 className="text-[18px] leading-snug font-medium text-[#1a0dab] hover:underline cursor-pointer truncate pt-0.5">
                {metaTitle || selectedTarget.defaultTitle}
              </h3>

              {/* Snippet Description */}
              <p className="text-[13px] leading-relaxed text-[#4d5156] line-clamp-2">
                {metaDescription || selectedTarget.defaultDescription}
              </p>
            </div>
          </div>

          {/* 2. SEO Form Fields */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Editing Meta Information: <span className="text-cyan-700">{selectedTarget.label}</span>
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Route: {selectedTarget.path}
                </p>
              </div>

              <button
                type="button"
                onClick={handleResetToDefault}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors self-start sm:self-auto cursor-pointer"
              >
                Reset to Suggested Defaults
              </button>
            </div>

            {/* Meta Title Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  Meta Title <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-md font-bold ${
                      titleLength >= 40 && titleLength <= 60
                        ? "bg-emerald-100 text-emerald-800"
                        : titleLength > 60
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {titleLength} / 60 chars
                  </span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline">
                    (Recommended: 45 - 60 chars)
                  </span>
                </div>
              </div>
              <input
                type="text"
                required
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Page Title - Brand Name"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
              <p className="text-[11px] text-slate-400">
                This appears as the main title link in Google search results and browser tab names.
              </p>
            </div>

            {/* Meta Description Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  Meta Description <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-md font-bold ${
                      descLength >= 120 && descLength <= 160
                        ? "bg-emerald-100 text-emerald-800"
                        : descLength > 160
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {descLength} / 160 chars
                  </span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline">
                    (Recommended: 120 - 160 chars)
                  </span>
                </div>
              </div>
              <textarea
                rows={3}
                required
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Concise, compelling summary of the page for search engine results..."
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 leading-relaxed"
              />
              <p className="text-[11px] text-slate-400">
                Google uses this snippet to explain the content of your page under the blue title.
              </p>
            </div>

            {/* Meta Keywords & Tag Badges */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-cyan-600" />
                  Meta Keywords / Tags ({keywords.length})
                </label>
                <span className="text-[11px] text-slate-400">Press Enter or comma to add tag</span>
              </div>

              {/* Tag Badges Container */}
              <div className="flex flex-wrap gap-1.5 p-2.5 bg-slate-50 border border-slate-200 rounded-xl min-h-[46px] items-center">
                {keywords.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg shadow-2xs group"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyword(tag)}
                      className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}

                {keywords.length === 0 && (
                  <span className="text-xs text-slate-400 italic">No keywords added yet.</span>
                )}
              </div>

              {/* Add Tag Input Form */}
              <form onSubmit={handleAddKeyword} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a new keyword (e.g. 'TPA Pre-auth') and press Enter..."
                  value={newKeywordInput}
                  onChange={(e) => setNewKeywordInput(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none focus:border-cyan-500"
                />
                <button
                  type="button"
                  onClick={() => handleAddKeyword()}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Tag
                </button>
              </form>

              {/* Suggested quick-add tags */}
              <div className="pt-1">
                <span className="text-[11px] font-semibold text-slate-400 mr-2">Quick Add:</span>
                <div className="inline-flex flex-wrap gap-1 mt-1">
                  {[
                    "Hospital RCM",
                    "Cashless TPA Desk",
                    "Hospital Empanelment",
                    "Ayushman Bharat PMJAY",
                    "GIPSA PPN Claims",
                    "Clinical Audit",
                    "NABH Accreditation",
                    "Claim Recovery India"
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleAddPresetKeyword(preset)}
                      disabled={keywords.includes(preset)}
                      className="text-[10px] px-2 py-0.5 bg-slate-100 hover:bg-cyan-100 text-slate-600 hover:text-cyan-800 rounded-md transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Advanced Settings Accordion / Grid */}
            <div className="border-t border-slate-100 pt-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-600" />
                Advanced SEO, Social Sharing &amp; Robots
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Canonical URL */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Canonical Path / URL
                  </label>
                  <input
                    type="text"
                    value={canonical}
                    onChange={(e) => setCanonical(e.target.value)}
                    placeholder={selectedTarget.path}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    Prevents duplicate content penalties by telling search engines the authoritative URL.
                  </p>
                </div>

                {/* OpenGraph Image URL */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Social Card Share Image (og:image)
                  </label>
                  <input
                    type="text"
                    value={ogImage}
                    onChange={(e) => setOgImage(e.target.value)}
                    placeholder="/media/banners/medicon-portfolio-2026-cover.png"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    Image shown when this link is shared on WhatsApp, LinkedIn, or Twitter.
                  </p>
                </div>
              </div>

              {/* Robots Indexing Switch */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">
                    Search Engine Indexing (<code className="font-mono text-cyan-800">&lt;meta name=&quot;robots&quot;&gt;</code>)
                  </span>
                  <p className="text-[11px] text-slate-500">
                    {noIndex 
                      ? "noindex, nofollow (Hidden from Google and Bing search)" 
                      : "index, follow (Active — allow Google to crawl and index this page)"}
                  </p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!noIndex}
                    onChange={(e) => setNoIndex(!e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                </label>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0b1c33] hover:bg-cyan-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <span className="inline-block size-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                Save &amp; Update Live SEO
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
