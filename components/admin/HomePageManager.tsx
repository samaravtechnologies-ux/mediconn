"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Save, 
  Building2, 
  Quote, 
  Image as ImageIcon,
  ExternalLink,
  Award,
  Layers,
  ChevronRight,
  Eye
} from "lucide-react";
import Link from "next/link";
import { PARTNER_LOGOS, PartnerLogo } from "@/lib/partners";
import { getSiteConfig, saveSiteConfig } from "@/app/actions/siteConfig";

type HomeTab = "sections" | "hero" | "pillars" | "testimonials" | "founder" | "partners";

interface TestimonialItem {
  id: string;
  attribution: string;
  quote: string;
  city?: string;
  rating?: number;
}

interface PillarItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export function HomePageManager() {
  const [activeTab, setActiveTab] = useState<HomeTab>("sections");
  const [saveToast, setSaveToast] = useState(false);

  // Section Visibility Toggles
  const [showHeroSection, setShowHeroSection] = useState(true);
  const [showServicesSection, setShowServicesSection] = useState(true);
  const [showWhatElseSection, setShowWhatElseSection] = useState(true);
  const [showTestimonialsSection, setShowTestimonialsSection] = useState(true);
  const [showPillarsSection, setShowPillarsSection] = useState(true);
  const [showPartnersSection, setShowPartnersSection] = useState(true);
  const [showFounderSection, setShowFounderSection] = useState(true);
  const [showNewsSection, setShowNewsSection] = useState(true);

  // 1. Hero State
  const [heroEyebrow, setHeroEyebrow] = useState("Hospital claims & operations partner");
  const [heroTitle, setHeroTitle] = useState("Taking care of your patients' health claims.");
  const [heroLede, setHeroLede] = useState(
    "So your hospital can stay focused on care, while we handle TPA desks, recovery and empanelment with people who have run these operations themselves."
  );
  const [heroCtaText, setHeroCtaText] = useState("Talk to our team");
  const [heroCtaLink, setHeroCtaLink] = useState("/contact-2/");

  // 2. Pillars State
  const [pillars, setPillars] = useState<PillarItem[]>([
    {
      id: "p-1",
      title: "Medicon's Mission",
      description: "To facilitate high-quality, cost-effective and convenient solutions for healthcare providers and hospital groups across TPA, empanelment, insurance management, recoveries and claims.",
      image: "/media/mission.jpg",
      alt: "Team members joining hands together"
    },
    {
      id: "p-2",
      title: "We Master",
      description: "We help providers process clean claims, improve the management of denials and appeals, increase reimbursement accuracy, and promote value-based treatment.",
      image: "/media/quality.jpg",
      alt: "Consultant reviewing quality of service documentation"
    },
    {
      id: "p-3",
      title: "Aims & Objective",
      description: "To become a world-class healthcare service facilitator through innovation, dedication and a customer-centric approach, tailoring solutions to each hospital's needs.",
      image: "/media/aims.jpg",
      alt: "Healthcare professionals planning objectives together"
    },
    {
      id: "p-4",
      title: "Innovation",
      description: "We combine experience, intelligence and technology to solve challenges, advance care delivery and increase patient and member satisfaction.",
      image: "/media/innovation.jpg",
      alt: "Technology supporting modern healthcare delivery"
    }
  ]);

  // 3. Testimonials State
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([
    {
      id: "t-1",
      attribution: "Sarvesh Health City, Hisar",
      city: "Hisar, Haryana",
      quote: "We have been associated with the Medicon Group for over a year now and I can honestly say that they are one of the best health insurance recovery and claim settlement companies. Their customer service is top-notch and they are always willing to go the extra mile to make sure my claims are settled quickly and efficiently.",
      rating: 5
    },
    {
      id: "t-2",
      attribution: "Ravindra Hospital, Panipat",
      city: "Panipat, Haryana",
      quote: "Medicon Group's expertise and professionalism are unmatched in the industry. We trust them to handle all our TPA Desk Management needs.",
      rating: 5
    },
    {
      id: "t-3",
      attribution: "Sarvodaya Hospital, Faridabad",
      city: "Faridabad, Haryana",
      quote: "We highly recommend Medicon Group services to anyone struggling with TPA & Government Insurance scheme non-compliances & recovery. Medicon Group provides effective solutions and exceptional customer service.",
      rating: 5
    },
    {
      id: "t-4",
      attribution: "Matrika Hospital, Rewari",
      city: "Rewari, Haryana",
      quote: "With their comprehensive approach, they successfully recovered and settled our claims from all our private & government health insurance empanelment parties.",
      rating: 5
    },
    {
      id: "t-5",
      attribution: "Amritdhara Hospital, Karnal",
      city: "Karnal, Haryana",
      quote: "We have been impressed with the level of professionalism and attention to detail displayed by the team at Medicon Group. Their work has undoubtedly contributed to our success in the market.",
      rating: 5
    },
    {
      id: "t-6",
      attribution: "Artemis Cardiac Care, Gurgaon",
      city: "Gurugram, Haryana",
      quote: "Medicon Group has consistently delivered outstanding results, exceeding our expectations every time. Their commitment to excellence sets them apart from the competition.",
      rating: 5
    }
  ]);

  // Modal for new testimonial
  const [showAddTestimonialModal, setShowAddTestimonialModal] = useState(false);
  const [newAttribution, setNewAttribution] = useState("");
  const [newQuote, setNewQuote] = useState("");
  const [newCity, setNewCity] = useState("");

  // 4. Founder State
  const [founderName, setFounderName] = useState("Prashant Vashist");
  const [founderRole, setFounderRole] = useState("Founder & Managing Director, Medicon Group");
  const [founderQuote, setFounderQuote] = useState(
    "At Medicon Group, we are committed to providing exceptional services and ensuring a delightful experience for our clients. I am confident you will find our work informative, engaging and reflective of our dedication to delivering unparalleled services."
  );

  // 5. Partners State
  const [partners, setPartners] = useState<PartnerLogo[]>(PARTNER_LOGOS);
  const [newPartnerName, setNewPartnerName] = useState("");
  const [newPartnerSrc, setNewPartnerSrc] = useState("/logos/medanta-gurgaon.png");
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);

  // Load live Home Page config from MongoDB Atlas
  useEffect(() => {
    async function loadHomeConfig() {
      try {
        const config = await getSiteConfig("home");
        if (config) {
          if (config.heroEyebrow) setHeroEyebrow(config.heroEyebrow);
          if (config.heroTitle) setHeroTitle(config.heroTitle);
          if (config.heroLede) setHeroLede(config.heroLede);
          if (config.heroCtaText) setHeroCtaText(config.heroCtaText);
          if (config.heroCtaLink) setHeroCtaLink(config.heroCtaLink);
          if (config.pillars) setPillars(config.pillars);
          if (config.testimonials) setTestimonials(config.testimonials);
          if (config.founderName) setFounderName(config.founderName);
          if (config.founderRole) setFounderRole(config.founderRole);
          if (config.founderQuote) setFounderQuote(config.founderQuote);
          if (config.partners) setPartners(config.partners);
          if (config.showHeroSection !== undefined) setShowHeroSection(config.showHeroSection);
          if (config.showServicesSection !== undefined) setShowServicesSection(config.showServicesSection);
          if (config.showWhatElseSection !== undefined) setShowWhatElseSection(config.showWhatElseSection);
          if (config.showTestimonialsSection !== undefined) setShowTestimonialsSection(config.showTestimonialsSection);
          if (config.showPillarsSection !== undefined) setShowPillarsSection(config.showPillarsSection);
          if (config.showPartnersSection !== undefined) setShowPartnersSection(config.showPartnersSection);
          if (config.showFounderSection !== undefined) setShowFounderSection(config.showFounderSection);
          if (config.showNewsSection !== undefined) setShowNewsSection(config.showNewsSection);
        }
      } catch (err) {
        console.error("Failed to load home config from MongoDB:", err);
      }
    }
    loadHomeConfig();
  }, []);

  const triggerSave = async () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
    try {
      await saveSiteConfig("home", {
        heroEyebrow,
        heroTitle,
        heroLede,
        heroCtaText,
        heroCtaLink,
        pillars,
        testimonials,
        founderName,
        founderRole,
        founderQuote,
        partners,
        showHeroSection,
        showServicesSection,
        showWhatElseSection,
        showTestimonialsSection,
        showPillarsSection,
        showPartnersSection,
        showFounderSection,
        showNewsSection,
      });
    } catch (err) {
      console.error("Failed to save home config to MongoDB:", err);
    }
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAttribution || !newQuote) return;
    const item: TestimonialItem = {
      id: `t-${Date.now()}`,
      attribution: newAttribution,
      city: newCity || "India",
      quote: newQuote,
      rating: 5
    };
    setTestimonials([item, ...testimonials]);
    setNewAttribution("");
    setNewQuote("");
    setNewCity("");
    setShowAddTestimonialModal(false);
    triggerSave();
  };

  const handleDeleteTestimonial = (id: string) => {
    setTestimonials(testimonials.filter((t) => t.id !== id));
    triggerSave();
  };

  const handleAddPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartnerName) return;
    setPartners([...partners, { name: newPartnerName, src: newPartnerSrc }]);
    setNewPartnerName("");
    setShowAddPartnerModal(false);
    triggerSave();
  };

  const handleDeletePartner = (name: string) => {
    setPartners(partners.filter((p) => p.name !== name));
    triggerSave();
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>Home Page content successfully updated & published!</span>
        </div>
      )}

      {/* Header bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200/60">
              Core Page CMS
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">Route: /</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Home Page Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Customize hero headline, value pillars, client hospital reviews, partner network logos and founder spotlight.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-600" /> View Live Page
          </Link>
          <button
            onClick={triggerSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 bg-white p-1.5 rounded-xl border border-slate-200/80 shadow-2xs overflow-x-auto">
        <button
          onClick={() => setActiveTab("sections")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "sections"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Section Visibility (Toggles)
        </button>
        <button
          onClick={() => setActiveTab("hero")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "hero"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Hero Banner
        </button>
        <button
          onClick={() => setActiveTab("pillars")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "pillars"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Pillars of Excellence ({pillars.length})
        </button>
        <button
          onClick={() => setActiveTab("testimonials")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "testimonials"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Hospital Testimonials ({testimonials.length})
        </button>
        <button
          onClick={() => setActiveTab("founder")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "founder"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Founder & Leadership
        </button>
        <button
          onClick={() => setActiveTab("partners")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "partners"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Partner Networks ({partners.length})
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 0: HOMEPAGE SECTION VISIBILITY TOGGLES                              */}
      {/* ========================================================================= */}
      {activeTab === "sections" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Home Page Section Visibility Toggles</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Enable or disable any section on the home page. When disabled, the section is completely removed from the live website.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "1. Hero Headline & Action Band",
                description: "Primary top hero with healthcare claims value proposition and contact button",
                checked: showHeroSection,
                onChange: setShowHeroSection,
              },
              {
                label: "2. Core Services Grid (11 Services)",
                description: "TPA Desk, Empanelment, Payment Recovery and full solutions cards",
                checked: showServicesSection,
                onChange: setShowServicesSection,
              },
              {
                label: "3. 'What Else We Do' Solutions",
                description: "Clinical audit, hospital transformation, and accreditation overview",
                checked: showWhatElseSection,
                onChange: setShowWhatElseSection,
              },
              {
                label: "4. Hospital Testimonials & Reviews",
                description: "Verified reviews from Medanta, Sarvodaya, Artemis, and partner hospitals",
                checked: showTestimonialsSection,
                onChange: setShowTestimonialsSection,
              },
              {
                label: "5. Pillars of Excellence",
                description: "Medicon's Mission, We Master, and healthcare delivery foundation",
                checked: showPillarsSection,
                onChange: setShowPillarsSection,
              },
              {
                label: "6. Hospital Network Partners & Logos",
                description: "Scrollable marquee of 6,000+ affiliated network hospital logos",
                checked: showPartnersSection,
                onChange: setShowPartnersSection,
              },
              {
                label: "7. Founder Message & Profile",
                description: "Message from Prashant Vashist and corporate leadership commitment",
                checked: showFounderSection,
                onChange: setShowFounderSection,
              },
              {
                label: "8. Latest Insights & Healthcare News",
                description: "Hospital revenue cycle insights and articles from the Medicon desk",
                checked: showNewsSection,
                onChange: setShowNewsSection,
              },
            ].map((sec) => (
              <div
                key={sec.label}
                className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                  sec.checked ? "bg-white border-slate-200/90 shadow-2xs" : "bg-slate-50 border-slate-200 opacity-60"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800">{sec.label}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        sec.checked ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {sec.checked ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 truncate">{sec.description}</p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={sec.checked}
                    onChange={(e) => {
                      sec.onChange(e.target.checked);
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                </label>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="button"
              onClick={triggerSave}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> Save Section Toggles
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: HERO BANNER                                                       */}
      {/* ========================================================================= */}
      {activeTab === "hero" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Hero Section Content</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Primary brand headline and introductory narrative displayed at the top of the homepage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Eyebrow Kicker
                </label>
                <input
                  type="text"
                  value={heroEyebrow}
                  onChange={(e) => setHeroEyebrow(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  H1 Main Headline
                </label>
                <input
                  type="text"
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Lede Paragraph
                </label>
                <textarea
                  rows={4}
                  value={heroLede}
                  onChange={(e) => setHeroLede(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white resize-y"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={heroCtaText}
                    onChange={(e) => setHeroCtaText(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    CTA Target Link
                  </label>
                  <input
                    type="text"
                    value={heroCtaLink}
                    onChange={(e) => setHeroCtaLink(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Live Visual Card Preview */}
            <div className="bg-[#fbf9f6] border border-[#e6ded1] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#0e7490] uppercase block mb-3">
                  {heroEyebrow}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#12303a] leading-tight mb-4">
                  {heroTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#3f565f] leading-relaxed mb-6">
                  {heroLede}
                </p>
                <button
                  type="button"
                  className="px-5 py-2.5 bg-[#12303a] text-white rounded-full text-xs font-bold inline-flex items-center gap-2"
                >
                  {heroCtaText} →
                </button>
              </div>

              <div className="mt-8 pt-4 border-t border-[#e6ded1] flex items-center justify-between text-[11px] text-[#6b7f87]">
                <span>Preview Mode: Hero Live Container</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Synced
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PILLARS OF EXCELLENCE                                              */}
      {/* ========================================================================= */}
      {activeTab === "pillars" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 border border-cyan-200/60 px-2 py-0.5 rounded-md uppercase">
                      Pillar #{idx + 1}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{pillar.image}</span>
                  </div>

                  <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={pillar.title}
                    onChange={(e) => {
                      const updated = [...pillars];
                      updated[idx].title = e.target.value;
                      setPillars(updated);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 mb-3 outline-none focus:border-cyan-500 focus:bg-white"
                  />

                  <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={pillar.description}
                    onChange={(e) => {
                      const updated = [...pillars];
                      updated[idx].description = e.target.value;
                      setPillars(updated);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 outline-none focus:border-cyan-500 focus:bg-white resize-y"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="truncate max-w-[200px]">Alt: {pillar.alt}</span>
                  <button
                    onClick={triggerSave}
                    className="text-cyan-700 hover:text-cyan-900 font-semibold cursor-pointer"
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: TESTIMONIALS                                                       */}
      {/* ========================================================================= */}
      {activeTab === "testimonials" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Hospital Client Testimonials</h3>
              <p className="text-xs text-slate-500">Reviews displayed in the rotating client quote carousel on the homepage.</p>
            </div>
            <button
              onClick={() => setShowAddTestimonialModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b1c33] hover:bg-[#152e50] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Review
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-cyan-600 flex-shrink-0" />
                        {item.attribution}
                      </h4>
                      {item.city && (
                        <span className="text-[11px] text-slate-400 block ml-5.5">{item.city}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleDeleteTestimonial(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete review"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="text-amber-500 font-bold">★★★★★ Verified Hospital</span>
                  <span className="text-[11px] text-emerald-600 font-medium">Active on Carousel</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Testimonial Modal */}
          {showAddTestimonialModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-sm">Add Client Hospital Review</h3>
                  <button
                    onClick={() => setShowAddTestimonialModal(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddTestimonial} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hospital Name & Attribution *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apollo Hospital, New Delhi"
                      value={newAttribution}
                      onChange={(e) => setNewAttribution(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Location / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. New Delhi"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Review Quote *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="What the medical superintendent or management said..."
                      value={newQuote}
                      onChange={(e) => setNewQuote(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddTestimonialModal(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                    >
                      Add Testimonial
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: FOUNDER & LEADERSHIP                                               */}
      {/* ========================================================================= */}
      {activeTab === "founder" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Founder Quote & Leadership Spotlight</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Profile of founder Prashant Vashist and CSR endorsements from national medical associations.
            </p>
          </div>

          <div className="space-y-4 max-w-2xl">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Founder Full Name
              </label>
              <input
                type="text"
                value={founderName}
                onChange={(e) => setFounderName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Official Designation
              </label>
              <input
                type="text"
                value={founderRole}
                onChange={(e) => setFounderRole(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Leadership Commitment Quote
              </label>
              <textarea
                rows={4}
                value={founderQuote}
                onChange={(e) => setFounderQuote(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white resize-y"
              />
            </div>

            <div className="pt-2">
              <button
                onClick={triggerSave}
                className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
              >
                Update Founder Spotlight
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: PARTNER NETWORKS                                                   */}
      {/* ========================================================================= */}
      {activeTab === "partners" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Hospital Network Partners</h3>
              <p className="text-xs text-slate-500">
                16 partner hospital logos displayed across the homepage client logo ticker.
              </p>
            </div>
            <button
              onClick={() => setShowAddPartnerModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b1c33] hover:bg-[#152e50] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Partner
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs flex flex-col justify-between items-center text-center relative group"
              >
                <button
                  onClick={() => handleDeletePartner(partner.name)}
                  className="absolute top-2 right-2 p-1 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove partner"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="w-full h-14 relative flex items-center justify-center my-2">
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={120}
                    height={40}
                    className="max-h-12 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
                <span className="text-xs font-semibold text-slate-800 truncate w-full mt-2">
                  {partner.name}
                </span>
                <span className="text-[10px] text-slate-400 font-mono mt-0.5 truncate w-full">
                  {partner.src}
                </span>
              </div>
            ))}
          </div>

          {/* Add Partner Modal */}
          {showAddPartnerModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-sm">Add Hospital Partner Logo</h3>
                  <button
                    onClick={() => setShowAddPartnerModal(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddPartner} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hospital / Institution Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sir Ganga Ram Hospital"
                      value={newPartnerName}
                      onChange={(e) => setNewPartnerName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Logo Asset Path (under /logos/) *
                    </label>
                    <input
                      type="text"
                      required
                      value={newPartnerSrc}
                      onChange={(e) => setNewPartnerSrc(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddPartnerModal(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                    >
                      Add Partner
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

