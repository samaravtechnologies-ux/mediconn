"use client";

import { useState, useEffect } from "react";
import { 
  HelpCircle, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Check, 
  Search, 
  Eye, 
  ChevronDown, 
  ChevronUp, 
  Layers,
  FolderPlus
} from "lucide-react";
import Link from "next/link";
import { FAQ_GROUPS, FaqGroup } from "@/lib/faq";
import { getFaqGroups, saveFaqGroup, deleteFaqGroup } from "@/app/actions/faq";

export function FaqManager() {
  const [groups, setGroups] = useState<FaqGroup[]>(FAQ_GROUPS);
  const [selectedGroupId, setSelectedGroupId] = useState<string>(FAQ_GROUPS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [saveToast, setSaveToast] = useState(false);

  // Load live FAQ groups from MongoDB Atlas
  useEffect(() => {
    async function loadFaqs() {
      try {
        const dbGroups = await getFaqGroups();
        if (dbGroups && dbGroups.length > 0) {
          setGroups(dbGroups.map((g: any) => ({ id: g.slug || g.id, title: g.title, items: g.items })));
          setSelectedGroupId(dbGroups[0].slug || dbGroups[0].id);
        }
      } catch (err) {
        console.error("Failed to load FAQs from MongoDB:", err);
      }
    }
    loadFaqs();
  }, []);

  // Modal for new question
  const [showAddModal, setShowAddModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");

  // Modal for new category
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [newCategoryTitle, setNewCategoryTitle] = useState("");
  const [newCategoryId, setNewCategoryId] = useState("");

  const triggerSave = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const activeGroup = groups.find((g) => g.id === selectedGroupId) || groups[0];

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion || !newAnswer) return;

    const targetGroup = groups.find((g) => g.id === selectedGroupId);
    if (!targetGroup) return;

    const updatedItems = [{ q: newQuestion, a: newAnswer }, ...targetGroup.items];
    const updatedGroup = { ...targetGroup, items: updatedItems };

    setGroups(groups.map((g) => (g.id === selectedGroupId ? updatedGroup : g)));
    setNewQuestion("");
    setNewAnswer("");
    setShowAddModal(false);
    triggerSave();

    try {
      await saveFaqGroup({ slug: targetGroup.id, title: targetGroup.title, items: updatedItems });
    } catch (err) {
      console.error("Failed to save FAQ in MongoDB:", err);
    }
  };

  const handleDeleteQuestion = async (groupIndex: number, itemIndex: number) => {
    const targetGroup = groups[groupIndex];
    const updatedItems = [...targetGroup.items];
    updatedItems.splice(itemIndex, 1);
    const updatedGroup = { ...targetGroup, items: updatedItems };

    const updated = [...groups];
    updated[groupIndex] = updatedGroup;
    setGroups(updated);
    triggerSave();

    try {
      await saveFaqGroup({ slug: targetGroup.id, title: targetGroup.title, items: updatedItems });
    } catch (err) {
      console.error("Failed to delete FAQ item in MongoDB:", err);
    }
  };

  const handleToggleQuestion = async (groupIndex: number, itemIndex: number) => {
    const targetGroup = groups[groupIndex];
    const updatedItems = [...targetGroup.items];
    const item = updatedItems[itemIndex] as any;
    item.enabled = item.enabled === false ? true : false;
    const updatedGroup = { ...targetGroup, items: updatedItems };

    const updated = [...groups];
    updated[groupIndex] = updatedGroup;
    setGroups(updated);
    triggerSave();

    try {
      await saveFaqGroup({ slug: targetGroup.id, title: targetGroup.title, items: updatedItems });
    } catch (err) {
      console.error("Failed to toggle FAQ item in MongoDB:", err);
    }
  };

  const handleUpdateQuestion = async (groupIndex: number, itemIndex: number, q: string, a: string) => {
    const targetGroup = groups[groupIndex];
    const updatedItems = [...targetGroup.items];
    updatedItems[itemIndex] = { q, a };
    const updatedGroup = { ...targetGroup, items: updatedItems };

    const updated = [...groups];
    updated[groupIndex] = updatedGroup;
    setGroups(updated);
    triggerSave();

    try {
      await saveFaqGroup({ slug: targetGroup.id, title: targetGroup.title, items: updatedItems });
    } catch (err) {
      console.error("Failed to update FAQ in MongoDB:", err);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryTitle) return;
    const slug = newCategoryId || newCategoryTitle.toLowerCase().replace(/\s+/g, "-");
    const newGroup: FaqGroup = {
      id: slug,
      title: newCategoryTitle,
      items: [
        {
          q: `What services are covered under ${newCategoryTitle}?`,
          a: `Medicon Group provides comprehensive hospital facilitation, documentation, and consulting services tailored to ${newCategoryTitle}.`
        }
      ]
    };
    setGroups([...groups, newGroup]);
    setSelectedGroupId(slug);
    setNewCategoryTitle("");
    setNewCategoryId("");
    setShowAddCategoryModal(false);
    triggerSave();

    try {
      await saveFaqGroup({ slug, title: newCategoryTitle, items: newGroup.items, order: groups.length });
    } catch (err) {
      console.error("Failed to create FAQ category in MongoDB:", err);
    }
  };

  const totalQuestions = groups.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <div className="space-y-6">
      {/* Toast */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>FAQ Knowledge Base successfully updated!</span>
        </div>
      )}

      {/* Header bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200/60">
              Knowledge Base CMS
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">Route: /faq/</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            FAQ & Answers Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage category-based hospital questions, TPA desk queries, payment recovery FAQs, and empanelment protocols.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/faq"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-600" /> View Live FAQ
          </Link>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Question
          </button>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGroupId(g.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedGroupId === g.id
                  ? "bg-[#0b1c33] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {g.title} ({g.items.length})
            </button>
          ))}
          <button
            onClick={() => setShowAddCategoryModal(true)}
            className="px-2.5 py-1.5 border border-dashed border-slate-300 text-slate-500 hover:border-cyan-500 hover:text-cyan-700 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center gap-1"
          >
            <FolderPlus className="w-3.5 h-3.5" /> New Group
          </button>
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions in group..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Questions list for active category */}
      <div className="space-y-3">
        {activeGroup.items
          .filter(
            (item) =>
              item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.a.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((item, itemIdx) => {
            const groupIdx = groups.findIndex((g) => g.id === activeGroup.id);

            return (
              <div
                key={itemIdx}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="w-6 h-6 rounded-lg bg-cyan-50 text-cyan-700 font-bold text-xs flex items-center justify-center flex-shrink-0">
                      Q{itemIdx + 1}
                    </span>
                    <input
                      type="text"
                      value={item.q}
                      onChange={(e) =>
                        handleUpdateQuestion(groupIdx, itemIdx, e.target.value, item.a)
                      }
                      className="w-full font-bold text-xs sm:text-sm text-slate-900 bg-slate-50 hover:bg-white px-2.5 py-1.5 rounded-lg border border-transparent hover:border-slate-200 focus:border-cyan-500 focus:bg-white outline-none transition-colors"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleQuestion(groupIdx, itemIdx)}
                      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                        (item as any).enabled !== false
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                          : "bg-slate-100 text-slate-500 border-slate-300"
                      }`}
                      title={(item as any).enabled !== false ? "Click to disable question" : "Click to enable question"}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${(item as any).enabled !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                      <span>{(item as any).enabled !== false ? "Active" : "Disabled"}</span>
                    </button>
                    <button
                      onClick={() => handleDeleteQuestion(groupIdx, itemIdx)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete question"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="pl-8">
                  <textarea
                    rows={3}
                    value={item.a}
                    onChange={(e) =>
                      handleUpdateQuestion(groupIdx, itemIdx, item.q, e.target.value)
                    }
                    className="w-full text-xs text-slate-600 leading-relaxed bg-slate-50 hover:bg-white p-3 rounded-xl border border-slate-200/80 focus:border-cyan-500 focus:bg-white outline-none transition-colors resize-y"
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Add Question Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">Add Question to: {activeGroup.title}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                ×
              </button>
            </div>
            <form onSubmit={handleAddQuestion} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Question *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How do you handle cashless queries on Sundays?"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Answer *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Clear, factual explanation for hospital management..."
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                >
                  Add Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">Create FAQ Category</h3>
              <button onClick={() => setShowAddCategoryModal(false)} className="text-slate-400 hover:text-white">
                ×
              </button>
            </div>
            <form onSubmit={handleCreateCategory} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Medico-Legal Consultation"
                  value={newCategoryTitle}
                  onChange={(e) => setNewCategoryTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCategoryModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                >
                  Create Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

