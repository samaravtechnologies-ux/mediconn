"use client";

import { useState } from "react";
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  Plus, 
  Trash2, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  Code, 
  Sparkles,
  Layers,
  FileText,
  ListChecks,
  Compass,
  Megaphone
} from "lucide-react";
import { ServicePageItem } from "@/lib/service-data";

interface ServiceContentEditorProps {
  service: ServicePageItem;
  onSave: (updated: ServicePageItem) => void;
  onBack: () => void;
}

export function ServiceContentEditor({
  service: initialService,
  onSave,
  onBack,
}: ServiceContentEditorProps) {
  const [service, setService] = useState<ServicePageItem>(initialService);
  const [activeTab, setActiveTab] = useState<"editor" | "preview" | "schema">("editor");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    hero: true,
    intro: true,
    features: false,
    checklist: false,
    process: false,
    cta: false,
  });
  const [savedNotification, setSavedNotification] = useState(false);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = () => {
    onSave(service);
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 2500);
  };

  // Intro bullet handlers
  const addIntroBullet = () => {
    const bullets = service.intro?.bullets ? [...service.intro.bullets, "New key capability or metric"] : ["New bullet"];
    setService({
      ...service,
      intro: {
        ...(service.intro || { eyebrow: "Intro Eyebrow", heading: "Intro Heading", body: "Description body" }),
        bullets,
      },
    });
  };

  const removeIntroBullet = (idx: number) => {
    if (!service.intro) return;
    const bullets = service.intro.bullets.filter((_, i) => i !== idx);
    setService({ ...service, intro: { ...service.intro, bullets } });
  };

  // Feature handlers
  const addFeatureItem = () => {
    const items = service.features?.items
      ? [...service.features.items, { title: "New Feature Title", description: "Clear explanation of capability delivered to the hospital." }]
      : [{ title: "New Feature", description: "Description" }];
    setService({
      ...service,
      features: {
        ...(service.features || { eyebrow: "Capabilities", heading: "Features Heading", columns: 3 }),
        items,
      },
    });
  };

  const removeFeatureItem = (idx: number) => {
    if (!service.features) return;
    const items = service.features.items.filter((_, i) => i !== idx);
    setService({ ...service, features: { ...service.features, items } });
  };

  // Checklist handlers
  const addChecklistItem = () => {
    const items = service.checklist?.items
      ? [...service.checklist.items, "New verified SOP / statutory protocol item"]
      : ["New checklist item"];
    setService({
      ...service,
      checklist: {
        ...(service.checklist || { eyebrow: "Compliance", heading: "Protocols Delivered" }),
        items,
      },
    });
  };

  const removeChecklistItem = (idx: number) => {
    if (!service.checklist) return;
    const items = service.checklist.items.filter((_, i) => i !== idx);
    setService({ ...service, checklist: { ...service.checklist, items } });
  };

  return (
    <div className="space-y-6">
      {/* Top Header Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-4 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors cursor-pointer"
            title="Back to Services Catalog"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">{service.eyebrow}</h2>
              <span className="font-mono text-xs text-cyan-800 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                /{service.slug}/
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit alternating bands (Paper / Sand) and structured schema
            </p>
          </div>
        </div>

        {/* View Switcher Tabs & Save Button */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Master Enable/Disable Service Toggle */}
          <button
            type="button"
            onClick={() =>
              setService((prev) => ({
                ...prev,
                status: prev.status === "draft" ? "published" : "draft",
              }))
            }
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              service.status === "draft"
                ? "bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100"
                : "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
            }`}
            title="Click to toggle service visibility on the website"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                service.status === "draft" ? "bg-amber-500" : "bg-emerald-500 animate-pulse"
              }`}
            />
            <span>{service.status === "draft" ? "Disabled (Draft)" : "Enabled (Public)"}</span>
          </button>

          <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold">
            <button
              onClick={() => setActiveTab("editor")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "editor"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Section Blocks
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "preview"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Public Preview
            </button>
            <button
              onClick={() => setActiveTab("schema")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "schema"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              JSON-LD Schema
            </button>
          </div>

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </div>
      </div>

      {savedNotification && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          Service sections and metadata successfully saved!
        </div>
      )}

      {/* Mode 1: Section Blocks Form Editor */}
      {activeTab === "editor" && (
        <div className="space-y-4">
          {/* Section 1: Page Hero */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection("hero")}
              className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/70 hover:bg-slate-50 text-left border-b border-slate-200/60 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-xs">
                  01
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-600" /> Page Hero Header
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Eyebrow, H1 title, lede paragraph, hero background image, category
                  </p>
                </div>
              </div>
              {openSections.hero ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </button>

            {openSections.hero && (
              <div className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Service Eyebrow</label>
                    <input
                      type="text"
                      value={service.eyebrow}
                      onChange={(e) => setService({ ...service, eyebrow: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Category</label>
                    <input
                      type="text"
                      value={service.category}
                      onChange={(e) => setService({ ...service, category: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">H1 Main Headline</label>
                  <input
                    type="text"
                    value={service.title}
                    onChange={(e) => setService({ ...service, title: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500 font-semibold text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Lede / Subtitle</label>
                  <textarea
                    rows={2}
                    value={service.lede}
                    onChange={(e) => setService({ ...service, lede: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Image URL</label>
                    <input
                      type="text"
                      value={service.image}
                      onChange={(e) => setService({ ...service, image: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Image Alt Text (SEO)</label>
                    <input
                      type="text"
                      value={service.imageAlt}
                      onChange={(e) => setService({ ...service, imageAlt: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: SectionIntro */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/70 text-left border-b border-slate-200/60">
              <button
                type="button"
                onClick={() => toggleSection("intro")}
                className="flex items-center gap-3 flex-1 text-left cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                  02
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-600" /> Section Intro (Paper Tone)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Executive summary, deep narrative body, and verified bullet proof points
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const current = (service.intro as any)?.enabled !== false;
                    setService({
                      ...service,
                      intro: { ...(service.intro || { eyebrow: "Intro", heading: "Heading", body: "" }), enabled: !current } as any,
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    (service.intro as any)?.enabled !== false
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                      : "bg-slate-100 text-slate-500 border-slate-300"
                  }`}
                  title="Enable / Disable Intro Section on public page"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${(service.intro as any)?.enabled !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                  <span>{(service.intro as any)?.enabled !== false ? "Enabled" : "Disabled"}</span>
                </button>
                <button 
                  type="button"
                  onClick={() => toggleSection("intro")}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {openSections.intro ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {openSections.intro && service.intro && (
              <div className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Intro Eyebrow</label>
                    <input
                      type="text"
                      value={service.intro.eyebrow}
                      onChange={(e) =>
                        setService({
                          ...service,
                          intro: { ...service.intro!, eyebrow: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Intro Heading</label>
                    <input
                      type="text"
                      value={service.intro.heading}
                      onChange={(e) =>
                        setService({
                          ...service,
                          intro: { ...service.intro!, heading: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500 font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Body Text</label>
                  <textarea
                    rows={3}
                    value={service.intro.body}
                    onChange={(e) =>
                      setService({
                        ...service,
                        intro: { ...service.intro!, body: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Bullets List */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-slate-700 block">Proof Point Bullets</label>
                    <button
                      onClick={addIntroBullet}
                      className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Bullet
                    </button>
                  </div>

                  {service.intro.bullets.map((bullet, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 flex-shrink-0"></span>
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) => {
                          const bullets = [...service.intro!.bullets];
                          bullets[idx] = e.target.value;
                          setService({
                            ...service,
                            intro: { ...service.intro!, bullets },
                          });
                        }}
                        className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg outline-none focus:border-cyan-500"
                      />
                      <button
                        onClick={() => removeIntroBullet(idx)}
                        className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 3: FeatureGrid */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/70 text-left border-b border-slate-200/60">
              <button
                type="button"
                onClick={() => toggleSection("features")}
                className="flex items-center gap-3 flex-1 text-left cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                  03
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600" /> Feature Grid (Sand Tone)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    2, 3, or 4 column grid of deliverables and capabilities
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const current = (service.features as any)?.enabled !== false;
                    setService({
                      ...service,
                      features: { ...(service.features || { eyebrow: "Features", heading: "Capabilities", columns: 3, items: [] }), enabled: !current } as any,
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    (service.features as any)?.enabled !== false
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                      : "bg-slate-100 text-slate-500 border-slate-300"
                  }`}
                  title="Enable / Disable Feature Grid on public page"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${(service.features as any)?.enabled !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                  <span>{(service.features as any)?.enabled !== false ? "Enabled" : "Disabled"}</span>
                </button>
                <button 
                  type="button"
                  onClick={() => toggleSection("features")}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {openSections.features ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {openSections.features && service.features && (
              <div className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Eyebrow</label>
                    <input
                      type="text"
                      value={service.features.eyebrow}
                      onChange={(e) =>
                        setService({
                          ...service,
                          features: { ...service.features!, eyebrow: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Heading</label>
                    <input
                      type="text"
                      value={service.features.heading}
                      onChange={(e) =>
                        setService({
                          ...service,
                          features: { ...service.features!, heading: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-slate-700 block">Feature Cards</label>
                    <button
                      onClick={addFeatureItem}
                      className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Feature Card
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.features.items.map((item, idx) => (
                      <div key={idx} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50 relative group">
                        <div className="flex items-center justify-between mb-2">
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => {
                              const items = [...service.features!.items];
                              items[idx].title = e.target.value;
                              setService({ ...service, features: { ...service.features!, items } });
                            }}
                            className="font-bold text-slate-900 bg-white border border-slate-200 px-2 py-1 rounded w-full mr-2"
                          />
                          <button
                            onClick={() => removeFeatureItem(idx)}
                            className="text-slate-400 hover:text-red-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) => {
                            const items = [...service.features!.items];
                            items[idx].description = e.target.value;
                            setService({ ...service, features: { ...service.features!, items } });
                          }}
                          className="w-full bg-white border border-slate-200 px-2 py-1 rounded text-slate-600 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: ChecklistSection */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/70 text-left border-b border-slate-200/60">
              <button
                type="button"
                onClick={() => toggleSection("checklist")}
                className="flex items-center gap-3 flex-1 text-left cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
                  04
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-blue-600" /> Checklist Section (Paper Tone)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Protocols, NABH / IRDAI compliance checklists, audit matrices
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const current = (service.checklist as any)?.enabled !== false;
                    setService({
                      ...service,
                      checklist: { ...(service.checklist || { eyebrow: "Checklist", heading: "Verification", items: [] }), enabled: !current } as any,
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    (service.checklist as any)?.enabled !== false
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                      : "bg-slate-100 text-slate-500 border-slate-300"
                  }`}
                  title="Enable / Disable Checklist Section on public page"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${(service.checklist as any)?.enabled !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                  <span>{(service.checklist as any)?.enabled !== false ? "Enabled" : "Disabled"}</span>
                </button>
                <button 
                  type="button"
                  onClick={() => toggleSection("checklist")}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {openSections.checklist ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {openSections.checklist && service.checklist && (
              <div className="p-6 space-y-4 text-xs">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-slate-700 block">Checklist Items</label>
                    <button
                      onClick={addChecklistItem}
                      className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Checklist Item
                    </button>
                  </div>

                  {service.checklist.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const items = [...service.checklist!.items];
                          items[idx] = e.target.value;
                          setService({
                            ...service,
                            checklist: { ...service.checklist!, items },
                          });
                        }}
                        className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg outline-none focus:border-cyan-500"
                      />
                      <button
                        onClick={() => removeChecklistItem(idx)}
                        className="text-slate-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 5: ProcessSteps */}
          {service.process && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="w-full px-6 py-4 flex items-center justify-between bg-slate-50/70 text-left border-b border-slate-200/60">
                <button
                  type="button"
                  onClick={() => toggleSection("process")}
                  className="flex items-center gap-3 flex-1 text-left cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xs">
                    05
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-purple-600" /> Process Steps (Sand Tone)
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Step 1 through Step 4 operational roadmap
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const current = (service.process as any)?.enabled !== false;
                      setService({
                        ...service,
                        process: { ...(service.process || { eyebrow: "Roadmap", heading: "Our Process", steps: [] }), enabled: !current } as any,
                      });
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                      (service.process as any)?.enabled !== false
                        ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                        : "bg-slate-100 text-slate-500 border-slate-300"
                    }`}
                    title="Enable / Disable Process Steps on public page"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${(service.process as any)?.enabled !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                    <span>{(service.process as any)?.enabled !== false ? "Enabled" : "Disabled"}</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => toggleSection("process")}
                    className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {openSections.process ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {openSections.process && (
                <div className="p-6 space-y-3 text-xs">
                  {service.process.steps.map((step, idx) => (
                    <div key={idx} className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#0b1c33] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {step.stepNumber}
                      </div>
                      <div className="flex-1 space-y-1.5">
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => {
                            const steps = [...service.process!.steps];
                            steps[idx].title = e.target.value;
                            setService({ ...service, process: { ...service.process!, steps } });
                          }}
                          className="font-bold text-slate-900 bg-white border border-slate-200 px-2 py-1 rounded w-full text-xs"
                        />
                        <textarea
                          rows={2}
                          value={step.description}
                          onChange={(e) => {
                            const steps = [...service.process!.steps];
                            steps[idx].description = e.target.value;
                            setService({ ...service, process: { ...service.process!, steps } });
                          }}
                          className="w-full bg-white border border-slate-200 px-2 py-1 rounded text-slate-600 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Section 6: CTA Band */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-cyan-600" /> Bottom CTA Band
              </h3>
              <button
                type="button"
                onClick={() => setService({ ...service, showCta: (service as any).showCta === false ? true : false } as any)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                  (service as any).showCta !== false
                    ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                    : "bg-slate-100 text-slate-500 border-slate-300"
                }`}
                title="Enable / Disable Bottom CTA Band"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${(service as any).showCta !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                <span>{(service as any).showCta !== false ? "Enabled" : "Disabled"}</span>
              </button>
            </div>
            <label className="font-bold text-slate-700 block mb-1 text-xs">CTA Band Heading</label>
            <input
              type="text"
              value={service.ctaHeading}
              onChange={(e) => setService({ ...service, ctaHeading: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold"
            />
          </div>
        </div>
      )}

      {/* Mode 2: Public Preview */}
      {activeTab === "preview" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-10 space-y-10">
          <div className="border-b border-slate-100 pb-6">
            <span className="text-xs font-bold text-cyan-600 tracking-wider uppercase">{service.eyebrow}</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">{service.title}</h1>
            <p className="text-base text-slate-600 mt-3 max-w-3xl leading-relaxed">{service.lede}</p>
          </div>

          {service.intro && (
            <div className="bg-[#f9f8f6] p-8 rounded-2xl border border-stone-200">
              <span className="text-xs font-bold text-stone-500 uppercase">{service.intro.eyebrow}</span>
              <h2 className="text-2xl font-bold text-stone-900 mt-1">{service.intro.heading}</h2>
              <p className="text-sm text-stone-700 mt-3 leading-relaxed">{service.intro.body}</p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.intro.bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-stone-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.features && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">{service.features.heading}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.features.items.map((item, i) => (
                  <div key={i} className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                    <h3 className="font-bold text-base text-[#0b1c33] mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[#0b1c33] text-white p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-2">{service.ctaHeading}</h3>
            <p className="text-xs text-white/80 max-w-md mx-auto mb-4">
              Connect with Medicon Group India claims executives for a facility assessment.
            </p>
            <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer">
              Schedule Free Hospital Audit
            </button>
          </div>
        </div>
      )}

      {/* Mode 3: JSON-LD Schema.org Preview */}
      {activeTab === "schema" && (
        <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 font-mono text-xs overflow-x-auto">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4 text-slate-400">
            <span>JSON-LD Structured Data Schema</span>
            <span className="text-emerald-400 font-semibold">Schema.org / Service Validated</span>
          </div>
          <pre className="text-cyan-300 leading-relaxed">
{JSON.stringify(
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://medicongroupindia.com/${service.slug}/#service`,
    name: service.eyebrow,
    description: service.lede,
    url: `https://medicongroupindia.com/${service.slug}/`,
    serviceType: service.eyebrow,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    provider: {
      "@id": "https://medicongroupindia.com/#organization",
    },
  },
  null,
  2
)}
          </pre>
        </div>
      )}
    </div>
  );
}

