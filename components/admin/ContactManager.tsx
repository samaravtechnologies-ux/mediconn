"use client";

import { useState, useEffect } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Building2, 
  Headset, 
  Handshake, 
  Plus, 
  Trash2, 
  Save, 
  Check, 
  Eye, 
  Clock, 
  MessageSquare,
  ShieldCheck,
  Send
} from "lucide-react";
import Link from "next/link";
import { getContactSubmissions, updateContactStatus } from "@/app/actions/contact";

interface OfficeLocation {
  id: string;
  label: string;
  name: string;
  address: string;
  city: string;
}

interface WebSubmission {
  id: string;
  senderName: string;
  organization: string;
  email: string;
  phone: string;
  topic: "TPA Desk" | "Payment Recovery" | "Empanelment" | "Partnership" | "General";
  message: string;
  receivedAt: string;
  status: "New" | "In Review" | "Resolved";
  _id?: string;
}

export function ContactManager() {
  const [saveToast, setSaveToast] = useState(false);
  const [activeTab, setActiveTab] = useState<"offices" | "channels" | "submissions">("offices");

  // Load live contact inquiries from MongoDB Atlas
  useEffect(() => {
    async function loadSubmissions() {
      try {
        const dbSubs = await getContactSubmissions();
        if (dbSubs && dbSubs.length > 0) {
          setSubmissions(
            dbSubs.map((s: any, idx: number) => ({
              id: s._id ? `SUB-${s._id.slice(-4)}` : `SUB-${800 + idx}`,
              senderName: s.senderName,
              organization: s.organization || "Hospital / Clinic",
              email: s.email,
              phone: s.phone,
              topic: (s.topic as any) || "General",
              message: s.message,
              receivedAt: s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "Recent",
              status: s.status || "New",
              _id: s._id,
            }))
          );
        }
      } catch (err) {
        console.error("Failed to load contact submissions from MongoDB:", err);
      }
    }
    loadSubmissions();
  }, []);

  // 1. Office Locations State
  const [offices, setOffices] = useState<OfficeLocation[]>([
    {
      id: "off-1",
      label: "Headquarter",
      name: "Medi Consultants Pvt. Ltd.",
      address: "216, Best Arcade Center, Plot No. 3, Pocket 6, Sector-12, Dwarka",
      city: "New Delhi - 110078"
    },
    {
      id: "off-2",
      label: "Registered Office",
      name: "Medi Consultants Private Limited",
      address: "101, 1st Floor, Medicon Complex, Metro Pillar No. 804, Sector-15, Dwarka",
      city: "New Delhi - 110078"
    },
    {
      id: "off-3",
      label: "Corporate Office",
      name: "Medicon Group",
      address: "270, Udyog Vihar, Phase-2, Sector 20",
      city: "Gurugram, Haryana - 122002"
    }
  ]);

  // 2. Channels State
  const [supportPhone1, setSupportPhone1] = useState("(011) 45038610");
  const [supportPhone2, setSupportPhone2] = useState("+91-7777000560");
  const [partnerEmail, setPartnerEmail] = useState("corpoffice@medicongroupindia.com");
  const [careersEmail, setCareersEmail] = useState("hr@medicongroupindia.com");

  // 3. Web Submissions Log State
  const [submissions, setSubmissions] = useState<WebSubmission[]>([
    {
      id: "SUB-801",
      senderName: "Dr. Arvind Mehta",
      organization: "Sunrise Heart Institute",
      email: "dr.mehta@sunriseheart.org",
      phone: "+91 98112 00192",
      topic: "TPA Desk",
      message: "We have an 80-bed hospital in Rohtak and need full on-site TPA cashless management. Please schedule a meeting.",
      receivedAt: "Today, 11:20 AM",
      status: "New"
    },
    {
      id: "SUB-800",
      senderName: "Poonam Aggarwal",
      organization: "LifeLine Medicare",
      email: "finance@lifelinemed.com",
      phone: "+91 97118 44211",
      topic: "Payment Recovery",
      message: "Looking for an audit of unsettled claims from 2024 to 2026. Unpaid balance is approx ₹45 Lakhs.",
      receivedAt: "Yesterday, 3:40 PM",
      status: "In Review"
    },
    {
      id: "SUB-799",
      senderName: "Capt. R.S. Hooda",
      organization: "Narayana Trauma Centre",
      email: "admin@narayanatrauma.com",
      phone: "+91 99100 23190",
      topic: "Empanelment",
      message: "Need assistance with CGHS and ECHS portal empanelment for our newly commissioned ICU wing.",
      receivedAt: "17 Nov 2026",
      status: "Resolved"
    }
  ]);

  // Modal for new office
  const [showAddOfficeModal, setShowAddOfficeModal] = useState(false);
  const [newOfficeLabel, setNewOfficeLabel] = useState("");
  const [newOfficeName, setNewOfficeName] = useState("");
  const [newOfficeAddress, setNewOfficeAddress] = useState("");
  const [newOfficeCity, setNewOfficeCity] = useState("");

  const triggerSave = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const handleAddOffice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOfficeName || !newOfficeAddress) return;
    const newOff: OfficeLocation = {
      id: `off-${Date.now()}`,
      label: newOfficeLabel || "Branch Office",
      name: newOfficeName,
      address: newOfficeAddress,
      city: newOfficeCity || "India"
    };
    setOffices([...offices, newOff]);
    setNewOfficeLabel("");
    setNewOfficeName("");
    setNewOfficeAddress("");
    setNewOfficeCity("");
    setShowAddOfficeModal(false);
    triggerSave();
  };

  const handleDeleteOffice = (id: string) => {
    setOffices(offices.filter((o) => o.id !== id));
    triggerSave();
  };

  const handleUpdateSubmissionStatus = async (id: string, newStatus: WebSubmission["status"]) => {
    setSubmissions(submissions.map((s) => (s.id === id ? { ...s, status: newStatus } : s)));
    triggerSave();
    try {
      const sub = submissions.find((s) => s.id === id);
      if (sub && sub._id) {
        await updateContactStatus(sub._id, newStatus);
      }
    } catch (err) {
      console.error("Failed to update submission status in MongoDB:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>Contact details & channels updated successfully!</span>
        </div>
      )}

      {/* Header bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200/60">
              Communication Desk CMS
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">Route: /contact-2/</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Contact & Office Locations Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage headquarters and regional branch addresses, direct hotline numbers, corporate emails, and review incoming web messages.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact-2"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-600" /> View Live Contact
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
          onClick={() => setActiveTab("offices")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "offices"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Office Locations ({offices.length})
        </button>
        <button
          onClick={() => setActiveTab("channels")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "channels"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Helpline & Email Channels
        </button>
        <button
          onClick={() => setActiveTab("submissions")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "submissions"
              ? "bg-[#0b1c33] text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          Web Inquiries Inbox ({submissions.length})
        </button>
      </div>

      {/* TAB 1: OFFICES */}
      {activeTab === "offices" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Registered & Corporate Locations</h3>
              <p className="text-xs text-slate-500">Corporate offices displayed on the website footer and contact directory.</p>
            </div>
            <button
              onClick={() => setShowAddOfficeModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b1c33] hover:bg-[#152e50] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Location
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {offices.map((office, idx) => (
              <div
                key={office.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 border border-cyan-200/60 px-2 py-0.5 rounded-md uppercase">
                      {office.label}
                    </span>
                    <button
                      onClick={() => handleDeleteOffice(office.id)}
                      className="text-slate-400 hover:text-red-500 p-1"
                      title="Delete location"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mb-1">{office.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-1">
                    {office.address}
                  </p>
                  <p className="text-xs font-semibold text-slate-700">{office.city}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="text-emerald-600 font-medium flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-600" /> Active
                  </span>
                  <button
                    onClick={triggerSave}
                    className="text-cyan-700 hover:text-cyan-900 font-semibold"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Office Modal */}
          {showAddOfficeModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-[#0b1c33] text-white px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-sm">Add Corporate Location</h3>
                  <button onClick={() => setShowAddOfficeModal(false)} className="text-slate-400 hover:text-white">
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddOffice} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Office Tag / Type *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Regional Operations Desk"
                      value={newOfficeLabel}
                      onChange={(e) => setNewOfficeLabel(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Legal Entity / Office Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Medicon Group Chandigarh"
                      value={newOfficeName}
                      onChange={(e) => setNewOfficeName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Street Address *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Floor, building, sector, landmarks..."
                      value={newOfficeAddress}
                      onChange={(e) => setNewOfficeAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">City, State & PIN *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sector-34A, Chandigarh - 160022"
                      value={newOfficeCity}
                      onChange={(e) => setNewOfficeCity(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddOfficeModal(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
                    >
                      Add Office
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CHANNELS */}
      {activeTab === "channels" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Communication Channels & Hotlines</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Contact routing for hospital clients, corporate tie-ups and prospective talent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-cyan-600" /> Direct Support Hotline (Primary)
              </label>
              <input
                type="text"
                value={supportPhone1}
                onChange={(e) => setSupportPhone1(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-cyan-600" /> 24/7 Urgent Claims Cell
              </label>
              <input
                type="text"
                value={supportPhone2}
                onChange={(e) => setSupportPhone2(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-600" /> Corporate Partnerships Email
              </label>
              <input
                type="email"
                value={partnerEmail}
                onChange={(e) => setPartnerEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-600" /> Human Resources & Careers Email
              </label>
              <input
                type="email"
                value={careersEmail}
                onChange={(e) => setCareersEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={triggerSave}
              className="px-4 py-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-semibold"
            >
              Update Communication Channels
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: SUBMISSIONS */}
      {activeTab === "submissions" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Website Inquiries Inbox</h3>
              <p className="text-xs text-slate-500">Contact form messages received from prospective hospital partners.</p>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {submissions.filter((s) => s.status === "New").length} unhandled inquiries
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {submissions.map((sub) => (
              <div key={sub.id} className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{sub.senderName}</span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs font-semibold text-cyan-700">{sub.organization}</span>
                    <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-mono">
                      {sub.topic}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/80 p-3 rounded-xl border border-slate-100">
                    {sub.message}
                  </p>

                  <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                    <span>Email: <strong className="text-slate-700">{sub.email}</strong></span>
                    <span>Phone: <strong className="text-slate-700">{sub.phone}</strong></span>
                    <span>Received: {sub.receivedAt}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={sub.status}
                    onChange={(e) =>
                      handleUpdateSubmissionStatus(sub.id, e.target.value as WebSubmission["status"])
                    }
                    className={`text-xs font-semibold px-3 py-1.5 rounded-xl border cursor-pointer outline-none transition-colors ${
                      sub.status === "New"
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : sub.status === "In Review"
                        ? "bg-blue-50 text-blue-800 border-blue-200"
                        : "bg-emerald-50 text-emerald-800 border-emerald-200"
                    }`}
                  >
                    <option value="New">● New</option>
                    <option value="In Review">● In Review</option>
                    <option value="Resolved">● Resolved</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

