"use client";

import { useState } from "react";
import { 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Search, 
  Filter,
  ArrowUpRight
} from "lucide-react";
import { HospitalInquiry } from "@/lib/service-data";

interface HospitalInquiriesManagerProps {
  inquiries: HospitalInquiry[];
  onUpdateStatus: (id: string, newStatus: HospitalInquiry["status"]) => void;
}

export function HospitalInquiriesManager({
  inquiries,
  onUpdateStatus,
}: HospitalInquiriesManagerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = inquiries.filter((inq) => {
    const matchesSearch =
      inq.hospitalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.serviceRequested.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: HospitalInquiry["status"]) => {
    switch (status) {
      case "New":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Contacted":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Proposal Sent":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Onboarding":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Hospital Leads & Inquiries</h2>
          <p className="text-xs text-slate-500 mt-1">
            Requests received via TPA Desk, Payment Recovery, and Empanelment service pages.
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-[#0b1c33]">{inquiries.length}</span>
          <span className="text-xs text-slate-500 block">Total Opportunities</span>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search hospital, contact, city..."
            className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-cyan-500 shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 outline-none focus:border-cyan-500 shadow-sm"
          >
            <option value="all">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Onboarding">Onboarding</option>
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">Hospital & Beds</th>
                <th className="py-3.5 px-4">Contact Executive</th>
                <th className="py-3.5 px-4">Service Required</th>
                <th className="py-3.5 px-4">City</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right">Update Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-cyan-600" />
                      {inq.hospitalName}
                    </p>
                    <p className="text-slate-400 text-[11px] mt-0.5">{inq.bedsCount}</p>
                  </td>

                  <td className="py-4 px-4">
                    <p className="font-semibold text-slate-800">{inq.contactPerson}</p>
                    <div className="flex items-center gap-3 text-slate-500 text-[11px] mt-1">
                      <a href={`tel:${inq.phone}`} className="hover:text-cyan-600 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {inq.phone}
                      </a>
                      <a href={`mailto:${inq.email}`} className="hover:text-cyan-600 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> Email
                      </a>
                    </div>
                  </td>

                  <td className="py-4 px-4 font-bold text-slate-800">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-800 text-[11px]">
                      {inq.serviceRequested}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-slate-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" /> {inq.city}
                    </span>
                  </td>

                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${getStatusBadge(inq.status)}`}>
                      {inq.status}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-right">
                    <select
                      value={inq.status}
                      onChange={(e) => onUpdateStatus(inq.id, e.target.value as HospitalInquiry["status"])}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 outline-none font-medium cursor-pointer"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Onboarding">Onboarding</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

