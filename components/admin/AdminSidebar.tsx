"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/app/actions/auth";
import { 
  LayoutDashboard, 
  Layers, 
  FileEdit, 
  Inbox, 
  Search, 
  Settings, 
  ExternalLink, 
  ShieldCheck, 
  ChevronRight,
  LogOut,
  Building2,
  FileCode2,
  Home,
  Users,
  BookOpen,
  HelpCircle,
  MapPin,
  Sparkles,
  Palette
} from "lucide-react";

export type AdminView = 
  | "overview" 
  | "inquiries" 
  | "services" 
  | "editor" 
  | "home" 
  | "about" 
  | "blog" 
  | "faq" 
  | "contact" 
  | "seo" 
  | "branding"
  | "settings";

interface AdminSidebarProps {
  currentView: AdminView;
  onSelectView: (view: AdminView) => void;
  inquiriesCount?: number;
  servicesCount?: number;
}

interface NavSection {
  title: string;
  items: {
    id: AdminView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | null;
    badgeColor?: string;
  }[];
}

export function AdminSidebar({
  currentView,
  onSelectView,
  inquiriesCount = 6,
  servicesCount = 11,
}: AdminSidebarProps) {
  const navSections: NavSection[] = [
    {
      title: "Core Desk",
      items: [
        {
          id: "overview",
          label: "Dashboard Overview",
          icon: LayoutDashboard,
          badge: null,
        },
        {
          id: "inquiries",
          label: "Hospital Inquiries",
          icon: Inbox,
          badge: `${inquiriesCount} New`,
          badgeColor: "bg-amber-100 text-amber-800",
        },
      ],
    },
    {
      title: "Website Pages & CMS",
      items: [
        {
          id: "home",
          label: "Home Page",
          icon: Home,
          badge: "Hero+Rev",
          badgeColor: "bg-blue-100 text-blue-800",
        },
        {
          id: "services",
          label: "Services & Solutions",
          icon: Layers,
          badge: `${servicesCount} Active`,
          badgeColor: "bg-cyan-100 text-cyan-800",
        },
        {
          id: "about",
          label: "About Medicon",
          icon: Users,
          badge: null,
        },
        {
          id: "blog",
          label: "Blog & Insights",
          icon: BookOpen,
          badge: "5 Posts",
          badgeColor: "bg-emerald-100 text-emerald-800",
        },
        {
          id: "faq",
          label: "FAQ Knowledge Base",
          icon: HelpCircle,
          badge: "24+",
          badgeColor: "bg-slate-700 text-slate-200",
        },
        {
          id: "contact",
          label: "Contact & Offices",
          icon: MapPin,
          badge: null,
        },
      ],
    },
    {
      title: "Customizer & Settings",
      items: [
        {
          id: "editor",
          label: "Section Visual Editor",
          icon: FileEdit,
          badge: "Live",
          badgeColor: "bg-purple-100 text-purple-800",
        },
        {
          id: "seo",
          label: "SEO & Schema.org",
          icon: FileCode2,
          badge: null,
        },
        {
          id: "branding",
          label: "Logo, Header & Footer",
          icon: Palette,
          badge: "Brand",
          badgeColor: "bg-amber-100 text-amber-800",
        },
        {
          id: "settings",
          label: "Portal Settings",
          icon: Settings,
          badge: null,
        },
      ],
    },
  ];

  return (
    <aside className="w-64 sm:w-72 bg-[#0b1c33] text-slate-300 min-h-screen flex flex-col justify-between border-r border-slate-800 select-none flex-shrink-0 font-sans">
      {/* Top Branding Section */}
      <div className="overflow-y-auto flex-1">
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between sticky top-0 bg-[#0b1c33] z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-wide block leading-none">
                MEDICON ADMIN
              </span>
              <span className="text-[10px] text-cyan-400 font-semibold tracking-wider uppercase mt-1 block">
                Universal Website CMS
              </span>
            </div>
          </div>
        </div>

        {/* Quick Search */}
        <div className="px-4 py-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search admin pages..."
              className="w-full bg-slate-900/80 border border-slate-700/60 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Grouped Navigation Links */}
        <nav className="px-3 py-1 space-y-4">
          {navSections.map((section) => (
            <div key={section.title} className="space-y-1">
              <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {section.title}
              </div>

              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectView(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-xs"
                        : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? "text-cyan-400" : "text-slate-400"
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.badge && (
                        <span
                          className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${item.badgeColor || "bg-slate-800 text-slate-300"}`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Live Site Shortcut */}
        <div className="px-3 py-3 mt-2">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span>Public Site:</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <Link
              href="/"
              target="_blank"
              className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 mt-1 text-xs"
            >
              medicongroupindia.com <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Admin User Profile & Sign Out (Bottom) */}
      <div className="p-4 border-t border-slate-800 bg-[#071322]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">admin@medicon</p>
              <p className="text-[10px] text-cyan-300 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Master CMS Admin
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await logoutAction();
              window.location.href = "/login";
            }}
            className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            title="Log Out to Portal Login"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
