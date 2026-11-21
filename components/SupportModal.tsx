"use client";

import { X, Phone, Mail, Clock, ShieldCheck, ExternalLink, HelpCircle } from "lucide-react";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportModal({ isOpen, onClose }: SupportModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Medicon Brand Gradient */}
        <div className="bg-[#0b1c33] px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Medicon TPA Help Desk</h3>
              <p className="text-xs text-cyan-200/80">Hospital Operations & Claims Support</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body content */}
        <div className="p-6 space-y-4">
          <div className="bg-cyan-50 border border-cyan-100 rounded-xl p-3.5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-cyan-900 leading-relaxed">
              For urgent cashless admission or discharge queries, our dedicated claims desk is available 24/7 for empaneled hospital partners.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="border border-slate-200 rounded-xl p-3.5 hover:border-cyan-300 transition-colors">
              <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                <Phone className="w-3.5 h-3.5 text-cyan-600" />
                <span>Direct Hotline</span>
              </div>
              <a 
                href="tel:+917777000560" 
                className="font-bold text-sm text-slate-800 hover:text-cyan-600 transition-colors"
              >
                +91 77770 00560
              </a>
              <p className="text-[11px] text-slate-400 mt-0.5">(011) 45038610</p>
            </div>

            <div className="border border-slate-200 rounded-xl p-3.5 hover:border-cyan-300 transition-colors">
              <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                <Mail className="w-3.5 h-3.5 text-cyan-600" />
                <span>Claims Email</span>
              </div>
              <a 
                href="mailto:corpoffice@medicongroupindia.com" 
                className="font-bold text-xs text-slate-800 hover:text-cyan-600 transition-colors break-all"
              >
                corpoffice@medicongroupindia.com
              </a>
              <p className="text-[11px] text-slate-400 mt-0.5">Average reply &lt; 15 mins</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between py-1">
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> Operational Desk
              </span>
              <span className="font-semibold text-slate-800">24 Hours / 7 Days</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Corporate Headquarters</span>
              <span className="text-right text-slate-500">Udyog Vihar Ph-2, Gurugram</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-100 flex items-center justify-between">
          <a
            href="https://www.medicongroupindia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1.5"
          >
            Visit official website <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

