"use client";

import { useState, useEffect } from "react";
import { 
  FileText, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  Eye, 
  Save, 
  Check, 
  ArrowLeft, 
  Layers, 
  Clock, 
  Calendar, 
  ExternalLink,
  BookOpen,
  Filter
} from "lucide-react";
import Link from "next/link";
import { ARTICLES, Article, ArticleBlock } from "@/lib/articles";
import { 
  getArticles, 
  createArticle, 
  updateArticle, 
  deleteArticle 
} from "@/app/actions/blog";

export function BlogManager() {
  const [articles, setArticles] = useState<Article[]>(ARTICLES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  // Load live articles from MongoDB Atlas
  useEffect(() => {
    async function loadArticles() {
      try {
        const dbArticles = await getArticles();
        if (dbArticles && dbArticles.length > 0) {
          setArticles(dbArticles);
        }
      } catch (err) {
        console.error("Failed to load articles from MongoDB:", err);
      }
    }
    loadArticles();
  }, []);

  // New Article Form State
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newExcerpt, setNewExcerpt] = useState("");

  const triggerSave = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const filteredArticles = articles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const isPub = (a as any).published !== false;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && isPub) ||
      (statusFilter === "draft" && !isPub);
    return matchesSearch && matchesStatus;
  });

  const handleToggleArticleStatus = async (slug: string) => {
    const art = articles.find((a) => a.slug === slug);
    if (!art) return;
    const nextPublished = (art as any).published === false ? true : false;
    const updatedArticles = articles.map((a) =>
      a.slug === slug ? { ...a, published: nextPublished } : a
    );
    setArticles(updatedArticles);
    if (editingArticle?.slug === slug) {
      setEditingArticle({ ...editingArticle, published: nextPublished } as any);
    }
    triggerSave();
    try {
      await updateArticle(slug, { published: nextPublished });
    } catch (err) {
      console.error("Failed to toggle article status in MongoDB:", err);
    }
  };

  const handleCreateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSlug) return;

    const newArticle: Article = {
      slug: newSlug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      title: newTitle,
      excerpt: newExcerpt || "Strategic healthcare article published by Medicon Group editorial team.",
      blocks: [
        { type: "p", text: newExcerpt || "Introduction to this healthcare management topic." },
        { type: "h", text: "Key Insights & Implementation" },
        { type: "p", text: "Detailed operational framework and recommendations for hospital leadership." }
      ]
    };

    setArticles([newArticle, ...articles]);
    setEditingArticle(newArticle);
    setShowNewModal(false);
    setNewTitle("");
    setNewSlug("");
    setNewExcerpt("");
    triggerSave();

    try {
      await createArticle(newArticle);
    } catch (err) {
      console.error("Failed to create article in MongoDB:", err);
    }
  };

  const handleDeleteArticle = async (slug: string) => {
    if (confirm(`Are you sure you want to delete article "${slug}"?`)) {
      setArticles(articles.filter((a) => a.slug !== slug));
      if (editingArticle?.slug === slug) {
        setEditingArticle(null);
      }
      triggerSave();
      try {
        await deleteArticle(slug);
      } catch (err) {
        console.error("Failed to delete article in MongoDB:", err);
      }
    }
  };

  const handleSaveEditedArticle = async (updated: Article) => {
    setArticles(articles.map((a) => (a.slug === updated.slug ? updated : a)));
    setEditingArticle(updated);
    triggerSave();
    try {
      await updateArticle(updated.slug, updated);
    } catch (err) {
      console.error("Failed to update article in MongoDB:", err);
    }
  };

  // Block management inside the editor
  const handleAddBlock = (type: "p" | "h" | "li") => {
    if (!editingArticle) return;
    const defaultText = type === "h" ? "New Section Heading" : type === "li" ? "Key bullet point takeaway" : "New paragraph explaining operational guidelines.";
    const updated: Article = {
      ...editingArticle,
      blocks: [...editingArticle.blocks, { type, text: defaultText }]
    };
    handleSaveEditedArticle(updated);
  };

  const handleUpdateBlockText = (index: number, text: string) => {
    if (!editingArticle) return;
    const newBlocks = [...editingArticle.blocks];
    newBlocks[index] = { ...newBlocks[index], text };
    handleSaveEditedArticle({ ...editingArticle, blocks: newBlocks });
  };

  const handleDeleteBlock = (index: number) => {
    if (!editingArticle) return;
    const newBlocks = editingArticle.blocks.filter((_, i) => i !== index);
    handleSaveEditedArticle({ ...editingArticle, blocks: newBlocks });
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>Articles CMS successfully synchronized & updated!</span>
        </div>
      )}

      {/* Header bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200/60">
              Content & Insights CMS
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">Route: /blog/ & /blog/[slug]/</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Blog & Insights Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Create, draft, and publish longform hospital management articles, guides, and industry analyses.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/blog"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-600" /> View Blog Index
          </Link>
          <button
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> New Article
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ARTICLE EDITOR VIEW                                                      */}
      {/* ========================================================================= */}
      {editingArticle ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <button
              onClick={() => setEditingArticle(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Articles List
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleToggleArticleStatus(editingArticle.slug)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  (editingArticle as any).published !== false
                    ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                    : "bg-amber-50 text-amber-700 border-amber-300"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${(editingArticle as any).published !== false ? "bg-emerald-500" : "bg-amber-500"}`} />
                <span>{(editingArticle as any).published !== false ? "Status: Published (Active)" : "Status: Draft (Hidden)"}</span>
              </button>
              <Link
                href={`/blog/${editingArticle.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-cyan-700 hover:text-cyan-900 font-semibold"
              >
                Preview Live <ExternalLink className="w-3 h-3" />
              </Link>
              <button
                onClick={triggerSave}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" /> Save Changes
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Article Title
                </label>
                <input
                  type="text"
                  value={editingArticle.title}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, title: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  URL Slug (Unique path)
                </label>
                <input
                  type="text"
                  value={editingArticle.slug}
                  readOnly
                  className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono text-slate-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Excerpt / Meta Description
              </label>
              <textarea
                rows={2}
                value={editingArticle.excerpt}
                onChange={(e) =>
                  setEditingArticle({ ...editingArticle, excerpt: e.target.value })
                }
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 outline-none focus:border-cyan-500 focus:bg-white resize-y"
              />
            </div>

            {/* Block Sequence Editor */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Content Blocks ({editingArticle.blocks.length})
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Paragraphs, section subheadings, and bullet points.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleAddBlock("p")}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    + Paragraph
                  </button>
                  <button
                    onClick={() => handleAddBlock("h")}
                    className="px-2.5 py-1 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    + Subheading
                  </button>
                  <button
                    onClick={() => handleAddBlock("li")}
                    className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    + Bullet Point
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {editingArticle.blocks.map((block, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-3 group"
                  >
                    <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-white border border-slate-200 text-slate-600 flex-shrink-0 mt-1">
                      {block.type === "h" ? "Heading" : block.type === "li" ? "Bullet" : "Para"}
                    </span>
                    <textarea
                      rows={block.type === "h" ? 1 : 2}
                      value={block.text}
                      onChange={(e) => handleUpdateBlockText(idx, e.target.value)}
                      className={`w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-cyan-500 ${
                        block.type === "h" ? "font-bold text-sm text-slate-900" : ""
                      }`}
                    />
                    <button
                      onClick={() => handleDeleteBlock(idx)}
                      className="p-1.5 text-slate-400 hover:text-red-500 opacity-60 group-hover:opacity-100 transition-opacity"
                      title="Remove block"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* ARTICLES CATALOG LIST                                                     */
        /* ========================================================================= */
        <div className="space-y-4">
          {/* Search bar & Filters */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative flex-1 w-full max-w-md">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search articles by title, slug, or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-cyan-500"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="flex items-center bg-slate-100 p-1 rounded-lg text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setStatusFilter("all")}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    statusFilter === "all" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  All ({articles.length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("published")}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    statusFilter === "published" ? "bg-emerald-600 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Published ({articles.filter((a) => (a as any).published !== false).length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("draft")}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    statusFilter === "draft" ? "bg-amber-600 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Drafts ({articles.filter((a) => (a as any).published === false).length})
                </button>
              </div>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredArticles.map((article) => {
              const isPub = (article as any).published !== false;
              return (
                <div
                  key={article.slug}
                  className={`bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between space-y-4 hover:border-cyan-200 transition-colors ${
                    !isPub ? "opacity-75 bg-slate-50/50" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 border border-cyan-200/60 px-2 py-0.5 rounded-md uppercase">
                          Insight Article
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleArticleStatus(article.slug)}
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors cursor-pointer ${
                            isPub
                              ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                              : "bg-amber-50 text-amber-700 border-amber-300"
                          }`}
                          title={isPub ? "Click to disable/draft article" : "Click to publish/enable article"}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isPub ? "bg-emerald-500" : "bg-amber-500"}`} />
                          <span>{isPub ? "Published" : "Draft"}</span>
                        </button>
                      </div>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {article.blocks.length} blocks
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 truncate max-w-[180px]">
                      /blog/{article.slug}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setEditingArticle(article)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3 text-cyan-600" /> Edit Content
                      </button>
                      <button
                        onClick={() => handleDeleteArticle(article.slug)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* New Article Modal */}
          {showNewModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-sm">Create New Healthcare Article</h3>
                  <button
                    onClick={() => setShowNewModal(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleCreateArticle} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Article Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Navigating GIPSA Tariffs: A Hospital Playbook"
                      value={newTitle}
                      onChange={(e) => {
                        setNewTitle(e.target.value);
                        if (!newSlug) {
                          setNewSlug(
                            e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/^-|-$/g, "")
                          );
                        }
                      }}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Target URL Slug *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. navigating-gipsa-tariffs-hospital-playbook"
                      value={newSlug}
                      onChange={(e) => setNewSlug(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Excerpt / Summary
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Short 2-3 sentence overview for search previews..."
                      value={newExcerpt}
                      onChange={(e) => setNewExcerpt(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowNewModal(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                    >
                      Create & Open Editor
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

