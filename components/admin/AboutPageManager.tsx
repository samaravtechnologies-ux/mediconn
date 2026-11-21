"use client";

import { useState, useEffect } from "react";
import { 
  Building2, 
  Users, 
  Award, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Save, 
  Check, 
  Eye, 
  MapPin, 
  ShieldCheck,
  FileText
} from "lucide-react";
import Link from "next/link";
import { getSiteConfig, saveSiteConfig } from "@/app/actions/siteConfig";

interface Director {
  id: string;
  name: string;
  role: string;
  bio: string;
  active: boolean;
}

interface StatItem {
  id: string;
  value: string;
  label: string;
  body: string;
}

export function AboutPageManager() {
  const [saveToast, setSaveToast] = useState(false);
  const [activeTab, setActiveTab] = useState<"narrative" | "stats" | "directors" | "reach">("narrative");

  // 1. Narrative & Story State
  const [storyParagraphs, setStoryParagraphs] = useState<string[]>([
    "Medicon Group is a unit of Medi Consultant Private Limited, incorporated under the Companies Registration Act 1956, with almost a hundred colleagues based across 29 states — all from healthcare services and consulting backgrounds.",
    "We provide industry-leading health claim investigation, case management, audit and assurance, healthcare consulting, hospital marketing, medico-legal, hospital empanelment, cashless mediclaim, and risk and financial advisory services to some of India's most reputed brands.",
    "Over time we have grown into a national supplier of technology-enabled, comprehensive healthcare management solutions — developing methods that improve efficiency and accuracy from arranging and processing patient records through to filing claims and reducing non-compliance."
  ]);

  // 2. National Reach State
  const [reachParagraphs, setReachParagraphs] = useState<string[]>([
    "Medicon Group has a presence across India, with services concentrated in Uttar Pradesh, Delhi NCR, Maharashtra, Madhya Pradesh, Jharkhand, Bihar, West Bengal, Haryana and Punjab.",
    "Alongside claims work we offer specialised consultancy across hospital operations and management, accreditation, planning and design, business development, medico-legal consultation, and healthcare recruitment.",
    "With more than 25 years of combined experience, our team has worked with national and international healthcare associations, service providers, healthcare technology organisations and consultants."
  ]);

  // 3. Stats State
  const [stats, setStats] = useState<StatItem[]>([
    {
      id: "stat-1",
      value: "1 Million+",
      label: "Claims processed",
      body: "Efficient claims screening and processing with a meticulous approach to accuracy and fairness."
    },
    {
      id: "stat-2",
      value: "6,000+",
      label: "Network hospitals",
      body: "Facilitating empanelment, claims management, recovery, accreditation and recruitment."
    },
    {
      id: "stat-3",
      value: "1 in 10",
      label: "Patient records touched",
      body: "Connectivity solutions that support seamless collaboration and better patient care."
    },
    {
      id: "stat-4",
      value: "99.9%",
      label: "Recovery rate",
      body: "Increasing collection performance from TPAs and government health insurance for clients with outstanding balances."
    }
  ]);

  // 4. Directors State
  const [directors, setDirectors] = useState<Director[]>([
    {
      id: "dir-1",
      name: "Prashant Vashist",
      role: "Founder & Managing Director",
      bio: "Dedicated philanthropist and entrepreneur, and founder of Medi Consultant Pvt Ltd — a rapidly growing TPA and insurance claim settlement company focused on innovative solutions for the hospital industry. He has an impressive record of leading teams to success by leveraging extensive knowledge of the healthcare insurance industry.",
      active: true
    },
    {
      id: "dir-2",
      name: "Deepak Kaushik",
      role: "Co-founder & Operations Director",
      bio: "A dynamic co-founder with a diverse background across healthcare and the service industry. He has experience across health insurance management in both public and private sectors, and a record of helping clients toward growth and profitability. A people-oriented leader with deep hospital workflow expertise.",
      active: true
    },
    {
      id: "dir-3",
      name: "Neeraj Kumar",
      role: "Co-founder & Business Head",
      bio: "Co-founder with 14+ years of background in business development, product innovation and health insurance management. He has a demonstrated ability to cultivate relationships with investors, customers and partners, and an excellent reputation among private TPAs and in the hospital industry.",
      active: true
    }
  ]);

  const [showAddDirectorModal, setShowAddDirectorModal] = useState(false);
  const [newDirName, setNewDirName] = useState("");
  const [newDirRole, setNewDirRole] = useState("");
  const [newDirBio, setNewDirBio] = useState("");

  // Load live About config from MongoDB Atlas
  useEffect(() => {
    async function loadAboutConfig() {
      try {
        const config = await getSiteConfig("about");
        if (config) {
          if (config.storyParagraphs) setStoryParagraphs(config.storyParagraphs);
          if (config.reachParagraphs) setReachParagraphs(config.reachParagraphs);
          if (config.stats) setStats(config.stats);
          if (config.directors) setDirectors(config.directors);
        }
      } catch (err) {
        console.error("Failed to load about config from MongoDB:", err);
      }
    }
    loadAboutConfig();
  }, []);

  const triggerSave = async () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
    try {
      await saveSiteConfig("about", {
        storyParagraphs,
        reachParagraphs,
        stats,
        directors,
      });
    } catch (err) {
      console.error("Failed to save about config to MongoDB:", err);
    }
  };

  const handleAddDirector = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDirName || !newDirRole) return;
    const newDir: Director = {
      id: `dir-${Date.now()}`,
      name: newDirName,
      role: newDirRole,
      bio: newDirBio || "Experienced executive supporting Medicon Group hospital healthcare initiatives.",
      active: true
    };
    setDirectors([...directors, newDir]);
    setNewDirName("");
    setNewDirRole("");
    setNewDirBio("");
    setShowAddDirectorModal(false);
    triggerSave();
  };

  const handleDeleteDirector = (id: string) => {
    setDirectors(directors.filter((d) => d.id !== id));
    triggerSave();
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>About Page CMS saved successfully!</span>
        </div>
      )}

      {/* Header bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200/60">
              Company Page CMS
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">Route: /about-medicon/</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            About Medicon Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage company background, corporate history, impact metrics, national presence and Board of Directors.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/about-medicon"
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

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white p-1.5 rounded-xl border border-slate-200/80 shadow-2xs overflow-x-auto">
        <button
          onClick={() => setActiveTab("narrative")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "narrative"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Company Narrative & Story
        </button>
        <button
          onClick={() => setActiveTab("stats")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "stats"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Impact Stats ({stats.length})
        </button>
        <button
          onClick={() => setActiveTab("directors")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "directors"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Board of Directors ({directors.length})
        </button>
        <button
          onClick={() => setActiveTab("reach")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "reach"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          National Footprint & Reach
        </button>
      </div>

      {/* TAB 1: NARRATIVE */}
      {activeTab === "narrative" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Corporate Background & Journey</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Detailed narrative about Medi Consultant Private Limited, incorporation history, and core capabilities.
            </p>
          </div>

          <div className="space-y-4">
            {storyParagraphs.map((para, idx) => (
              <div key={idx} className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Story Paragraph #{idx + 1}
                </label>
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) => {
                    const updated = [...storyParagraphs];
                    updated[idx] = e.target.value;
                    setStoryParagraphs(updated);
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white resize-y"
                />
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => setStoryParagraphs([...storyParagraphs, "New descriptive paragraph about Medicon Group."])}
              className="inline-flex items-center gap-1.5 text-xs text-cyan-700 hover:text-cyan-900 font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Story Block
            </button>
            <button
              onClick={triggerSave}
              className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
            >
              Save Story
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: STATS */}
      {activeTab === "stats" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded-md uppercase">
                    Metric #{idx + 1}
                  </span>
                  <span className="text-emerald-600 text-xs font-bold">Live Counter</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Highlight Value</label>
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => {
                        const updated = [...stats];
                        updated[idx].value = e.target.value;
                        setStats(updated);
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-900 outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Metric Label</label>
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => {
                        const updated = [...stats];
                        updated[idx].label = e.target.value;
                        setStats(updated);
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={stat.body}
                    onChange={(e) => {
                      const updated = [...stats];
                      updated[idx].body = e.target.value;
                      setStats(updated);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 outline-none focus:border-cyan-500 resize-y"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: DIRECTORS */}
      {activeTab === "directors" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Board of Directors & Key Leadership</h3>
              <p className="text-xs text-slate-500">Profiles displayed under the leadership roster on the About page.</p>
            </div>
            <button
              onClick={() => setShowAddDirectorModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b1c33] hover:bg-[#152e50] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Leader
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {directors.map((dir) => (
              <div
                key={dir.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="w-10 h-10 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-sm">
                      {dir.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <button
                      onClick={() => handleDeleteDirector(dir.id)}
                      className="text-slate-400 hover:text-red-500 p-1"
                      title="Delete profile"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900">{dir.name}</h4>
                  <span className="text-xs font-semibold text-cyan-700 block mb-2">{dir.role}</span>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {dir.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="text-emerald-600 font-medium">● Board Member</span>
                  <button
                    onClick={triggerSave}
                    className="text-cyan-700 hover:text-cyan-900 font-semibold"
                  >
                    Edit Bio
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Director Modal */}
          {showAddDirectorModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-sm">Add Leadership Team Member</h3>
                  <button
                    onClick={() => setShowAddDirectorModal(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddDirector} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Rajesh Sharma"
                      value={newDirName}
                      onChange={(e) => setNewDirName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Designation / Role *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Director, Clinical Governance"
                      value={newDirRole}
                      onChange={(e) => setNewDirRole(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Professional Bio *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Background, experience in hospital management or health insurance..."
                      value={newDirBio}
                      onChange={(e) => setNewDirBio(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddDirectorModal(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                    >
                      Add Leader
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: REACH */}
      {activeTab === "reach" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">National Healthcare Footprint</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Geographic states, on-site personnel and cross-state coordination offices.
            </p>
          </div>

          <div className="space-y-4">
            {reachParagraphs.map((para, idx) => (
              <div key={idx} className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Footprint Paragraph #{idx + 1}
                </label>
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) => {
                    const updated = [...reachParagraphs];
                    updated[idx] = e.target.value;
                    setReachParagraphs(updated);
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-cyan-500 focus:bg-white resize-y"
                />
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={triggerSave}
              className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
            >
              Update Footprint
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

