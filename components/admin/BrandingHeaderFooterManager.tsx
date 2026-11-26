"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Palette, 
  Image as ImageIcon, 
  Globe, 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  Share2, 
  Save, 
  Check, 
  Eye, 
  Sliders, 
  Plus, 
  Trash2, 
  ExternalLink,
  RotateCcw,
  Sparkles,
  Layers,
  LayoutTemplate,
  ToggleLeft,
  ToggleRight,
  ShieldCheck,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { getSiteConfig, saveSiteConfig } from "@/app/actions/siteConfig";

export interface BrandingConfig {
  // 1. Logos & Favicon
  headerLogoUrl: string;
  headerLogoAlt: string;
  headerLogoHeight: number;
  footerLogoUrl: string;
  faviconUrl: string;
  appleTouchIconUrl: string;

  // 2. Header & Topbar Settings & Toggles
  topbarEnabled: boolean;
  showTopbarPhone: boolean;
  showTopbarEmail: boolean;
  showTopbarHours: boolean;
  showTopbarLogin: boolean;
  showTopbarAdminLink: boolean;
  phoneLandline: string;
  phoneMobile: string;
  supportEmail: string;
  workingHours: string;
  showHeaderCta: boolean;
  headerCtaText: string;
  headerCtaLink: string;
  showHospitalLogin: boolean;

  // 3. Footer Settings & Toggles
  showFooterBanner: boolean;
  footerBannerSubtitle: string;
  footerBannerTitle: string;
  footerBannerCtaText: string;
  footerBannerCtaLink: string;
  showFooterBrandCol: boolean;
  footerBlurb: string;
  showFooterRegisteredOffice: boolean;
  showFooterCorporateOffice: boolean;
  showFooterSalesSupport: boolean;
  showFooterSocials: boolean;
  showFooterBottomBar: boolean;
  corporateOffice: string;
  registeredOffice: string;
  copyrightText: string;

  // 4. Social Links
  linkedinUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
}

const DEFAULT_BRANDING: BrandingConfig = {
  headerLogoUrl: "/brand/medicon-logo.png",
  headerLogoAlt: "Medicon Group",
  headerLogoHeight: 48,
  footerLogoUrl: "/brand/medicon-logo-white.svg",
  faviconUrl: "/icon.png",
  appleTouchIconUrl: "/icon.png",

  topbarEnabled: true,
  showTopbarPhone: true,
  showTopbarEmail: true,
  showTopbarHours: true,
  showTopbarLogin: true,
  showTopbarAdminLink: true,
  phoneLandline: "(011) 45038610",
  phoneMobile: "+91-7777000560",
  supportEmail: "corpoffice@medicongroupindia.com",
  workingHours: "Mon - Sat: 9:30 AM - 6:30 PM",
  showHeaderCta: true,
  headerCtaText: "Get in touch",
  headerCtaLink: "/contact-2/",
  showHospitalLogin: true,

  showFooterBanner: true,
  footerBannerSubtitle: "Start a conversation",
  footerBannerTitle: "We are optimists who love to work together.",
  footerBannerCtaText: "Contact Medicon",
  footerBannerCtaLink: "/contact-2/",
  showFooterBrandCol: true,
  footerBlurb: "A Unit of Medi Consultant Pvt. Ltd. Taking care of your patients' health claims so you can focus on care.",
  showFooterRegisteredOffice: true,
  showFooterCorporateOffice: true,
  showFooterSalesSupport: true,
  showFooterSocials: true,
  showFooterBottomBar: true,
  corporateOffice: "270, Udyog Vihar, Phase-2, Sector 20, Gurugram, Haryana - 122002",
  registeredOffice: "House No 231, Gali No 2, Gurugram, Haryana - 122001",
  copyrightText: "© 2026 Medi Consultant Private Limited. All rights reserved.",

  linkedinUrl: "https://www.linkedin.com/company/mediconconsultants/",
  instagramUrl: "https://www.instagram.com/medicongroupofficial/",
  facebookUrl: "https://www.facebook.com/medicongroupofficial/",
  twitterUrl: "",
  youtubeUrl: "",
};

const LOGO_PRESETS = [
  { label: "Original Brand Logo", path: "/brand/medicon-logo.png", bg: "light" },
  { label: "Crop High-Res Logo", path: "/medicon_logo_crop.png", bg: "light" },
  { label: "Full Medicon Logo", path: "/medicon_logo.png", bg: "light" },
  { label: "Clean Wordmark PNG", path: "/logo.png", bg: "light" },
  { label: "White SVG (Dark Backgrounds)", path: "/brand/medicon-logo-white.svg", bg: "dark" },
  { label: "Square App Icon", path: "/medicon_icon.png", bg: "icon" },
];

export function BrandingHeaderFooterManager() {
  const [activeTab, setActiveTab] = useState<"sections" | "logo" | "header" | "footer" | "preview">("sections");
  const [config, setConfig] = useState<BrandingConfig>(DEFAULT_BRANDING);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load live config from MongoDB
  useEffect(() => {
    async function loadConfig() {
      try {
        const saved = await getSiteConfig("branding");
        if (saved) {
          setConfig((prev) => ({ ...prev, ...saved }));
        }
      } catch (err) {
        console.error("Failed to load branding config:", err);
      }
    }
    loadConfig();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await saveSiteConfig("branding", config);
      setIsSaving(false);
      if (res.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert("Failed to save branding config: " + res.error);
      }
    } catch {
      setIsSaving(false);
      alert("Error saving branding configuration.");
    }
  };

  const handleReset = () => {
    if (confirm("Reset all logo, header, and footer settings to defaults?")) {
      setConfig(DEFAULT_BRANDING);
    }
  };

  // Switch Toggle Helper Component
  const ToggleSwitch = ({
    checked,
    onChange,
    label,
    description,
    badge
  }: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    description?: string;
    badge?: string;
  }) => (
    <div className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
      checked ? "bg-white border-slate-200/90 shadow-2xs" : "bg-slate-50 border-slate-200 opacity-60"
    }`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-800">{label}</span>
          {badge && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold bg-cyan-100 text-cyan-800">
              {badge}
            </span>
          )}
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            checked ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
          }`}>
            {checked ? "Enabled" : "Disabled"}
          </span>
        </div>
        {description && (
          <p className="text-[11px] text-slate-400 mt-0.5 truncate">{description}</p>
        )}
      </div>

      <label className="relative inline-flex items-center cursor-pointer shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
      </label>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Bar Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-50 rounded-xl text-amber-700">
              <Palette className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Logo, Header, Footer &amp; Section Visibility Manager
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Control the visual brand, logos, and enable or disable any individual header or footer section with real-time toggles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {saveSuccess && (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-fadeIn">
              <Check className="w-3.5 h-3.5" /> Published to MongoDB!
            </span>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Reset Defaults
          </button>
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
            Save All Changes
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-200 gap-2 bg-white px-6 pt-3 rounded-t-2xl overflow-x-auto">
        {[
          { id: "sections", label: "Section Visibility (Toggles)", icon: Sliders },
          { id: "logo", label: "Logo & Favicon Editor", icon: ImageIcon },
          { id: "header", label: "Header & Topbar Settings", icon: LayoutTemplate },
          { id: "footer", label: "Footer & Corporate Info", icon: Layers },
          { id: "preview", label: "Live Interactive Preview", icon: Eye },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? "border-cyan-600 text-cyan-800 bg-cyan-50/50 rounded-t-lg"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 0: MASTER SECTION VISIBILITY TOGGLES */}
      {activeTab === "sections" && (
        <div className="space-y-6">
          {/* Header Section Toggles */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <LayoutTemplate className="w-4 h-4 text-cyan-600" />
                  Header &amp; Top Utility Bar Section Toggles
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Turn individual elements of the top utility bar and navigation on or off.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-400">Header Controls</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <ToggleSwitch
                label="Master Topbar"
                badge="Master"
                description="Entire dark blue utility bar at the top of every page"
                checked={config.topbarEnabled}
                onChange={(val) => setConfig({ ...config, topbarEnabled: val })}
              />

              <ToggleSwitch
                label="Topbar Phone Numbers"
                description={`Shows ${config.phoneLandline} / ${config.phoneMobile}`}
                checked={config.showTopbarPhone}
                onChange={(val) => setConfig({ ...config, showTopbarPhone: val })}
              />

              <ToggleSwitch
                label="Topbar Support Email"
                description={`Shows ${config.supportEmail}`}
                checked={config.showTopbarEmail}
                onChange={(val) => setConfig({ ...config, showTopbarEmail: val })}
              />

              <ToggleSwitch
                label="Topbar Business Hours"
                description={`Shows ${config.workingHours}`}
                checked={config.showTopbarHours}
                onChange={(val) => setConfig({ ...config, showTopbarHours: val })}
              />

              <ToggleSwitch
                label="Hospital Login Link"
                description="Direct link for hospital partners in topbar"
                checked={config.showHospitalLogin}
                onChange={(val) => setConfig({ ...config, showHospitalLogin: val })}
              />

              <ToggleSwitch
                label="Admin Panel Link in Topbar"
                description="Direct admin link for management team"
                checked={config.showTopbarAdminLink}
                onChange={(val) => setConfig({ ...config, showTopbarAdminLink: val })}
              />

              <ToggleSwitch
                label="Header Action CTA Button"
                badge="Header"
                description={`'${config.headerCtaText}' button linking to ${config.headerCtaLink}`}
                checked={config.showHeaderCta}
                onChange={(val) => setConfig({ ...config, showHeaderCta: val })}
              />
            </div>
          </div>

          {/* Footer Section Toggles */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-600" />
                  Footer Section Visibility Toggles
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Enable or disable any of the columns, banners, and links inside the global website footer.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-400">Footer Controls</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <ToggleSwitch
                label="Pre-Footer CTA Banner"
                badge="Banner"
                description={`'${config.footerBannerTitle}' with '${config.footerBannerCtaText}' button`}
                checked={config.showFooterBanner}
                onChange={(val) => setConfig({ ...config, showFooterBanner: val })}
              />

              <ToggleSwitch
                label="Footer Brand & Blurb Column"
                description="White footer logo and unit description text"
                checked={config.showFooterBrandCol}
                onChange={(val) => setConfig({ ...config, showFooterBrandCol: val })}
              />

              <ToggleSwitch
                label="Registered Office Address Column"
                description="Dwarka, New Delhi registered address"
                checked={config.showFooterRegisteredOffice}
                onChange={(val) => setConfig({ ...config, showFooterRegisteredOffice: val })}
              />

              <ToggleSwitch
                label="Corporate Office Address Column"
                description="Sector 20, Udyog Vihar Gurugram headquarters"
                checked={config.showFooterCorporateOffice}
                onChange={(val) => setConfig({ ...config, showFooterCorporateOffice: val })}
              />

              <ToggleSwitch
                label="Sales & Support Contact Column"
                description="Email links and direct phone hotlines"
                checked={config.showFooterSalesSupport}
                onChange={(val) => setConfig({ ...config, showFooterSalesSupport: val })}
              />

              <ToggleSwitch
                label="Social Media Icons Row"
                description="LinkedIn, Instagram, and Facebook buttons"
                checked={config.showFooterSocials}
                onChange={(val) => setConfig({ ...config, showFooterSocials: val })}
              />

              <ToggleSwitch
                label="Bottom Copyright & Legal Links Bar"
                description="Copyright notice and quick navigation links"
                checked={config.showFooterBottomBar}
                onChange={(val) => setConfig({ ...config, showFooterBottomBar: val })}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: LOGO & FAVICON EDITOR */}
      {activeTab === "logo" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Settings Fields */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-cyan-600" />
                Website Logos &amp; Browser Favicon
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Configure image paths or URLs for the header, footer, and browser bookmarks.
              </p>
            </div>

            {/* Header Primary Logo */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-800 block">
                Primary Header Logo URL / Path <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={config.headerLogoUrl}
                onChange={(e) => setConfig({ ...config, headerLogoUrl: e.target.value })}
                placeholder="/brand/medicon-logo.png"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-cyan-500"
              />
              <p className="text-[11px] text-slate-400">
                Shown on the white header across all website pages.
              </p>
            </div>

            {/* Header Logo Alt & Height */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">
                  Logo Alt Text
                </label>
                <input
                  type="text"
                  value={config.headerLogoAlt}
                  onChange={(e) => setConfig({ ...config, headerLogoAlt: e.target.value })}
                  placeholder="Medicon Group"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 flex items-center justify-between mb-1">
                  <span>Logo Height (px)</span>
                  <span className="font-mono text-cyan-700 text-[11px]">{config.headerLogoHeight}px</span>
                </label>
                <input
                  type="range"
                  min={32}
                  max={72}
                  step={2}
                  value={config.headerLogoHeight}
                  onChange={(e) => setConfig({ ...config, headerLogoHeight: Number(e.target.value) })}
                  className="w-full accent-cyan-600"
                />
              </div>
            </div>

            {/* Footer Dark-Mode Logo */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-800 block">
                Footer Logo (White / Inverted for Dark Background)
              </label>
              <input
                type="text"
                value={config.footerLogoUrl}
                onChange={(e) => setConfig({ ...config, footerLogoUrl: e.target.value })}
                placeholder="/brand/medicon-logo-white.svg"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-cyan-500"
              />
              <p className="text-[11px] text-slate-400">
                Shown in the dark navy footer (`/brand/medicon-logo-white.svg`).
              </p>
            </div>

            {/* Favicon Settings */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan-600" />
                Browser Favicon &amp; App Icon
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Browser Tab Favicon (PNG/ICO)
                  </label>
                  <input
                    type="text"
                    value={config.faviconUrl}
                    onChange={(e) => setConfig({ ...config, faviconUrl: e.target.value })}
                    placeholder="/icon.png"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Apple Touch / Mobile Icon
                  </label>
                  <input
                    type="text"
                    value={config.appleTouchIconUrl}
                    onChange={(e) => setConfig({ ...config, appleTouchIconUrl: e.target.value })}
                    placeholder="/icon.png"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Quick Presets Picker */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-800 block">
                Available Logo Assets in Workspace (Click to select)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LOGO_PRESETS.map((preset) => (
                  <button
                    key={preset.path}
                    type="button"
                    onClick={() => {
                      if (preset.bg === "dark") {
                        setConfig({ ...config, footerLogoUrl: preset.path });
                      } else if (preset.bg === "icon") {
                        setConfig({ ...config, faviconUrl: preset.path, appleTouchIconUrl: preset.path });
                      } else {
                        setConfig({ ...config, headerLogoUrl: preset.path });
                      }
                    }}
                    className="p-2.5 rounded-xl border border-slate-200 hover:border-cyan-500 bg-slate-50 hover:bg-cyan-50/50 text-left transition-all cursor-pointer group"
                  >
                    <span className="text-[11px] font-bold text-slate-800 group-hover:text-cyan-800 block truncate">
                      {preset.label}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 block truncate mt-0.5">
                      {preset.path}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Visual Preview Panel */}
          <div className="lg:col-span-5 space-y-5">
            {/* 1. Header Logo on Light Preview */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-cyan-600" />
                Header Logo Preview (Light)
              </span>
              <div className="h-28 bg-white border border-dashed border-slate-300 rounded-xl flex items-center justify-center p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={config.headerLogoUrl}
                  alt={config.headerLogoAlt}
                  style={{ height: `${config.headerLogoHeight}px` }}
                  className="w-auto object-contain transition-all"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/brand/medicon-logo.png";
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400 text-center">
                Rendered height: {config.headerLogoHeight}px
              </p>
            </div>

            {/* 2. Footer Logo on Dark Navy Preview */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-cyan-600" />
                Footer Logo Preview (Dark Navy)
              </span>
              <div className="h-28 bg-[#0b1c33] border border-slate-800 rounded-xl flex items-center justify-center p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={config.footerLogoUrl}
                  alt={config.headerLogoAlt}
                  style={{ height: `${config.headerLogoHeight}px` }}
                  className="w-auto object-contain transition-all"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/brand/medicon-logo-white.svg";
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400 text-center">
                Background: #0b1c33 (Medicon Theme Ink)
              </p>
            </div>

            {/* 3. Browser Tab Favicon Preview */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan-600" />
                Browser Tab Favicon Mock
              </span>
              <div className="bg-slate-200 p-2.5 rounded-xl">
                <div className="bg-white rounded-lg px-3 py-1.5 flex items-center gap-2 max-w-[220px] shadow-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.faviconUrl}
                    alt="Favicon"
                    className="size-4 rounded-xs object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/icon.png";
                    }}
                  />
                  <span className="text-xs font-medium text-slate-700 truncate">
                    Medicon Group – Simplifying Claims
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HEADER & TOPBAR SETTINGS */}
      {activeTab === "header" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6 max-w-4xl">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <LayoutTemplate className="w-4 h-4 text-cyan-600" />
              Header &amp; Top Utility Bar Configuration
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage the top dark blue contact bar, emergency helplines, opening hours, and header action buttons.
            </p>
          </div>

          {/* Topbar Toggle */}
          <ToggleSwitch
            checked={config.topbarEnabled}
            onChange={(val) => setConfig({ ...config, topbarEnabled: val })}
            label="Enable Topbar (Master Switch)"
            description="Display the dark contact bar at the very top of the website"
          />

          {/* Topbar Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                <Phone className="w-3.5 h-3.5 text-cyan-600" />
                Landline Helpline
              </label>
              <input
                type="text"
                value={config.phoneLandline}
                onChange={(e) => setConfig({ ...config, phoneLandline: e.target.value })}
                placeholder="(011) 45038610"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                <Phone className="w-3.5 h-3.5 text-cyan-600" />
                Mobile / WhatsApp Helpline
              </label>
              <input
                type="text"
                value={config.phoneMobile}
                onChange={(e) => setConfig({ ...config, phoneMobile: e.target.value })}
                placeholder="+91-7777000560"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                <Mail className="w-3.5 h-3.5 text-cyan-600" />
                Official Support Email
              </label>
              <input
                type="text"
                value={config.supportEmail}
                onChange={(e) => setConfig({ ...config, supportEmail: e.target.value })}
                placeholder="corpoffice@medicongroupindia.com"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5 text-cyan-600" />
                Operating Hours
              </label>
              <input
                type="text"
                value={config.workingHours}
                onChange={(e) => setConfig({ ...config, workingHours: e.target.value })}
                placeholder="Mon - Sat: 9:30 AM - 6:30 PM"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Main Header Action Buttons
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Primary CTA Button Label
                </label>
                <input
                  type="text"
                  value={config.headerCtaText}
                  onChange={(e) => setConfig({ ...config, headerCtaText: e.target.value })}
                  placeholder="Get in touch"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Primary CTA Link
                </label>
                <input
                  type="text"
                  value={config.headerCtaLink}
                  onChange={(e) => setConfig({ ...config, headerCtaLink: e.target.value })}
                  placeholder="/contact-2/"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <ToggleSwitch
              checked={config.showHeaderCta}
              onChange={(val) => setConfig({ ...config, showHeaderCta: val })}
              label="Show Header CTA Button"
              description={`Displays '${config.headerCtaText}' button in header`}
            />

            <ToggleSwitch
              checked={config.showHospitalLogin}
              onChange={(val) => setConfig({ ...config, showHospitalLogin: val })}
              label="Show 'Hospital Login' Link in Topbar"
              description="Direct login link for hospital partners"
            />
          </div>
        </div>
      )}

      {/* TAB 3: FOOTER SETTINGS */}
      {activeTab === "footer" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6 max-w-4xl">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-600" />
              Footer &amp; Corporate Details
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the bottom CTA band, corporate addresses, social links, and legal copyright notices.
            </p>
          </div>

          {/* Footer Call-To-Action Banner */}
          <div className="space-y-4 p-5 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Footer Pre-Band Call to Action
              </h3>
              <ToggleSwitch
                checked={config.showFooterBanner}
                onChange={(val) => setConfig({ ...config, showFooterBanner: val })}
                label="Enable Banner"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Banner Subtitle / Tagline
                </label>
                <input
                  type="text"
                  value={config.footerBannerSubtitle}
                  onChange={(e) => setConfig({ ...config, footerBannerSubtitle: e.target.value })}
                  placeholder="Start a conversation"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Button Label
                </label>
                <input
                  type="text"
                  value={config.footerBannerCtaText}
                  onChange={(e) => setConfig({ ...config, footerBannerCtaText: e.target.value })}
                  placeholder="Contact Medicon"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Banner Main Heading
                </label>
                <input
                  type="text"
                  value={config.footerBannerTitle}
                  onChange={(e) => setConfig({ ...config, footerBannerTitle: e.target.value })}
                  placeholder="We are optimists who love to work together."
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

          {/* Corporate Blurb */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              Footer Brand Summary / Blurb
            </label>
            <textarea
              rows={2}
              value={config.footerBlurb}
              onChange={(e) => setConfig({ ...config, footerBlurb: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 leading-relaxed"
            />
          </div>

          {/* Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                Corporate Office Address
              </label>
              <textarea
                rows={2}
                value={config.corporateOffice}
                onChange={(e) => setConfig({ ...config, corporateOffice: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                Registered Office Address
              </label>
              <textarea
                rows={2}
                value={config.registeredOffice}
                onChange={(e) => setConfig({ ...config, registeredOffice: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5 text-cyan-600" />
                Social Media Profiles
              </h3>
              <ToggleSwitch
                checked={config.showFooterSocials}
                onChange={(val) => setConfig({ ...config, showFooterSocials: val })}
                label="Show Socials"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={config.linkedinUrl}
                  onChange={(e) => setConfig({ ...config, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/..."
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-mono text-slate-800"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Instagram URL</label>
                <input
                  type="text"
                  value={config.instagramUrl}
                  onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/..."
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-mono text-slate-800"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Facebook URL</label>
                <input
                  type="text"
                  value={config.facebookUrl}
                  onChange={(e) => setConfig({ ...config, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/..."
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-mono text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Copyright text */}
          <div className="pt-2">
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Footer Legal Copyright Notice
            </label>
            <input
              type="text"
              value={config.copyrightText}
              onChange={(e) => setConfig({ ...config, copyrightText: e.target.value })}
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      )}

      {/* TAB 4: LIVE PREVIEW */}
      {activeTab === "preview" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="bg-slate-100 p-4 border-b border-slate-200 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-cyan-600" />
              Live Interactive Header &amp; Footer Mock (Reflecting All Section Toggles)
            </span>
            <span className="text-[11px] text-slate-400">Updates live as you toggle</span>
          </div>

          {/* Mock Header Topbar */}
          {config.topbarEnabled && (
            <div className="bg-[#0b1c33] text-white px-6 py-2.5 flex flex-wrap items-center justify-between text-xs border-b border-white/10">
              <div className="flex items-center gap-4 text-white/80">
                {config.showTopbarPhone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-cyan-300" /> {config.phoneLandline} / {config.phoneMobile}
                  </span>
                )}
                {config.showTopbarEmail && (
                  <span className="hidden sm:flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-cyan-300" /> {config.supportEmail}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                {config.showTopbarHours && (
                  <span className="text-white/60 hidden md:inline">{config.workingHours}</span>
                )}
                {config.showTopbarAdminLink && (
                  <span className="text-slate-300 hover:text-white cursor-pointer">
                    Admin Panel
                  </span>
                )}
                {config.showHospitalLogin && (
                  <span className="text-cyan-300 font-bold hover:underline cursor-pointer">
                    Hospital Login ↗
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Mock Header Main Nav */}
          <div className="px-6 py-4 bg-white flex items-center justify-between border-b border-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={config.headerLogoUrl}
              alt={config.headerLogoAlt}
              style={{ height: `${config.headerLogoHeight}px` }}
              className="w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/brand/medicon-logo.png";
              }}
            />

            <div className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-700">
              <span className="text-cyan-700">Home</span>
              <span>About</span>
              <span>Solutions</span>
              <span>Consultations</span>
              <span>FAQ</span>
              <span>Insights</span>
              <span>Contact</span>
            </div>

            {config.showHeaderCta && (
              <button
                type="button"
                className="px-5 py-2.5 rounded-full bg-[#0b1c33] text-white text-xs font-bold"
              >
                {config.headerCtaText}
              </button>
            )}
          </div>

          {/* Mock Content Spacer */}
          <div className="bg-slate-50 py-12 text-center text-xs text-slate-400 border-b border-slate-200">
            [ Website Page Content Body ]
          </div>

          {/* Mock Footer CTA Band */}
          {config.showFooterBanner && (
            <div className="bg-[#0b1c33] text-white p-8 border-b border-white/10">
              <div className="bg-white/5 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-white/10">
                <div>
                  <p className="text-xs font-bold text-cyan-300">{config.footerBannerSubtitle}</p>
                  <p className="text-xl font-bold mt-1 text-white">{config.footerBannerTitle}</p>
                </div>
                <button
                  type="button"
                  className="px-6 py-3 bg-white text-[#0b1c33] font-bold text-xs rounded-full hover:bg-cyan-300 transition-colors"
                >
                  {config.footerBannerCtaText}
                </button>
              </div>
            </div>
          )}

          {/* Mock Footer Links & Info */}
          <div className="bg-[#0b1c33] text-white p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              {config.showFooterBrandCol && (
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.footerLogoUrl}
                    alt="Footer Logo"
                    className="h-10 w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/brand/medicon-logo-white.svg";
                    }}
                  />
                  <p className="text-white/60 mt-3 leading-relaxed">
                    {config.footerBlurb}
                  </p>
                  {config.showFooterSocials && (
                    <div className="flex gap-2 mt-4 text-cyan-300 font-bold">
                      <span>LinkedIn</span> • <span>Instagram</span> • <span>Facebook</span>
                    </div>
                  )}
                </div>
              )}

              {config.showFooterCorporateOffice && (
                <div>
                  <span className="font-bold text-white block mb-2">Corporate Office</span>
                  <p className="text-white/60 leading-relaxed">{config.corporateOffice}</p>
                </div>
              )}

              {config.showFooterSalesSupport && (
                <div>
                  <span className="font-bold text-white block mb-2">Direct Contact</span>
                  <p className="text-white/60 leading-relaxed">
                    {config.phoneLandline}<br />
                    {config.phoneMobile}<br />
                    {config.supportEmail}
                  </p>
                </div>
              )}
            </div>

            {config.showFooterBottomBar && (
              <div className="mt-8 pt-6 border-t border-white/10 text-center text-white/40 text-[11px]">
                {config.copyrightText}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
