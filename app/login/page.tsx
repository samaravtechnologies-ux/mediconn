"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  User, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ExternalLink, 
  HelpCircle,
  Check,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction } from "@/app/actions/auth";
import { MediconLogo } from "@/components/MediconLogo";
import { SupportModal } from "@/components/SupportModal";
import { ForgotPasswordModal } from "@/components/ForgotPasswordModal";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin@medicon");
  const [password, setPassword] = useState("medicon@2026!!");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Modals
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!username.trim()) {
      setErrorMessage("Please enter your username or hospital ID");
      return;
    }
    if (!password.trim()) {
      setErrorMessage("Please enter your password");
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginAction(username, password);
      if (!res.success) {
        setIsLoading(false);
        setErrorMessage(res.error || "Invalid username or password");
        return;
      }

      // Successfully authenticated -> Redirect straight to admin panel
      const destination = 
        (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from")) || 
        "/admin";
      
      router.push(destination);
      router.refresh();
    } catch {
      setIsLoading(false);
      setErrorMessage("An unexpected authentication error occurred.");
    }
  };

  const handleFillDemo = () => {
    setUsername("admin@medicon");
    setPassword("medicon@2026!!");
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white selection:bg-cyan-100 selection:text-cyan-900 font-sans">
      {/* ========================================================= */}
      {/* LEFT COLUMN: Login Form Area                             */}
      {/* ========================================================= */}
      <div className="w-full lg:w-[48%] xl:w-[46%] min-h-screen flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-14 xl:px-20 py-8 lg:py-12 bg-white relative z-10">
        
        {/* Top Header Bar */}
        <header className="flex items-center justify-between w-full">
          {/* Medicon Logo */}
          <MediconLogo />

          {/* Hospital Portal Indicator Badge */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00bcd4] shadow-[0_0_8px_rgba(0,188,212,0.6)]"></span>
            <span className="text-[11px] font-bold text-slate-600 tracking-[0.16em] uppercase">
              Hospital Portal
            </span>
          </div>
        </header>

        {/* Center Login Form */}
        <main className="my-auto py-8 sm:py-12 max-w-[420px] w-full mx-auto">
          {/* Kicker */}
          <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#009bb0] mb-2.5">
            Welcome Back
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-[38px] font-bold text-[#0c1e38] tracking-tight leading-[1.15] mb-2.5">
            Sign in to TPA Desk
          </h1>

          {/* Subtitle */}
          <p className="text-slate-500 text-sm sm:text-[15px] leading-relaxed mb-8">
            Access claims, pre-authorisations and hospital operations in one place.
          </p>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center justify-between">
              <span>{errorMessage}</span>
              <button 
                type="button" 
                onClick={() => setErrorMessage("")}
                className="text-red-500 hover:text-red-700 font-bold ml-2"
              >
                ×
              </button>
            </div>
          )}

          {/* Authentication Form */}
          <form onSubmit={handleSignIn} className="space-y-5">
            {/* Username Input */}
            <div>
              <label 
                htmlFor="username" 
                className="text-xs font-bold text-slate-800 mb-2 block"
              >
                Username
              </label>
              <div className="relative flex items-center rounded-xl border border-slate-200 bg-white hover:border-slate-300 focus-within:border-[#00bcd4] focus-within:ring-4 focus-within:ring-[#00bcd4]/15 transition-all duration-200">
                <User className="w-4 h-4 text-slate-400 ml-4 pointer-events-none flex-shrink-0" />
                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin@medicon"
                  className="w-full py-3.5 pl-3 pr-4 text-sm text-slate-800 placeholder:text-slate-400 font-normal bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label 
                  htmlFor="password" 
                  className="text-xs font-bold text-slate-800 block"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPasswordModal(true)}
                  className="text-xs font-semibold text-[#009bb0] hover:text-[#008394] hover:underline transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative flex items-center rounded-xl border border-slate-200 bg-white hover:border-slate-300 focus-within:border-[#00bcd4] focus-within:ring-4 focus-within:ring-[#00bcd4]/15 transition-all duration-200">
                <Lock className="w-4 h-4 text-slate-400 ml-4 pointer-events-none flex-shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full py-3.5 pl-3 pr-11 text-sm text-slate-800 placeholder:text-slate-400 font-normal bg-transparent outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 p-1 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Keep me signed in Checkbox */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                role="checkbox"
                aria-checked={keepSignedIn}
                onClick={() => setKeepSignedIn(!keepSignedIn)}
                className={`w-4 h-4 rounded flex items-center justify-center transition-all cursor-pointer ${
                  keepSignedIn 
                    ? "bg-[#009bb0] text-white border border-[#009bb0]" 
                    : "bg-white border border-slate-300 hover:border-slate-400"
                }`}
              >
                {keepSignedIn && <Check className="w-3 h-3 stroke-[3]" />}
              </button>
              <span 
                onClick={() => setKeepSignedIn(!keepSignedIn)}
                className="text-xs sm:text-[13px] text-slate-600 font-normal cursor-pointer select-none"
              >
                Keep me signed in on this device
              </span>
            </div>

            {/* Primary Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-4 py-3.5 px-6 rounded-xl bg-[#0b1c33] hover:bg-[#122847] active:bg-[#071322] text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:opacity-75 group"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign in securely</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill Hint */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Hospital Partner testing?</span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="font-medium text-[#009bb0] hover:text-[#008394] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> Auto-fill credentials
            </button>
          </div>
        </main>

        {/* Footer info */}
        <footer className="pt-4 text-center sm:text-left text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-100/80">
          <span>© 2026 Medicon Group India. All rights reserved.</span>
          <div className="flex items-center gap-3">
            <Link 
              href="/dashboard"
              className="text-[#009bb0] hover:text-[#008394] font-semibold transition-colors cursor-pointer"
            >
              Analytics ↗
            </Link>
            <span>•</span>
            <Link 
              href="/admin"
              className="text-cyan-700 hover:text-cyan-800 font-semibold transition-colors cursor-pointer"
            >
              Services Admin ↗
            </Link>
            <span>•</span>
            <button 
              onClick={() => setShowSupportModal(true)}
              className="hover:text-slate-600 transition-colors cursor-pointer"
            >
              Support Desk
            </button>
            <span>•</span>
            <a 
              href="https://www.medicongroupindia.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-slate-600 transition-colors"
            >
              Terms & Privacy
            </a>
          </div>
        </footer>
      </div>

      {/* ========================================================= */}
      {/* RIGHT COLUMN: Brand Showcase & Doctor Visual (Ultra Sharp)*/}
      {/* ========================================================= */}
      <div className="w-full lg:w-[52%] xl:w-[54%] relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#781b1c] select-none min-h-screen">
        {/* High-Resolution Doctor Portrait Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/doctor-hero-sharp.jpg"
            alt="Doctor - Medicon TPA Desk"
            fill
            priority
            className="object-cover object-[center_20%]"
          />
          {/* Subtle contrast gradient so white text stands out with razor sharpness */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 pointer-events-none"></div>
        </div>

        {/* Top Header Bar */}
        <div className="relative z-10 p-8 xl:p-10 flex items-center justify-between">
          {/* Left Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-black/30 backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff] animate-pulse"></span>
            <span className="text-[11px] font-bold text-white tracking-[0.16em] uppercase">
              Claims Operations, Simplified
            </span>
          </div>

          {/* Right: Visit Website Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs xl:text-sm font-medium text-white/90 hover:text-white transition-colors group cursor-pointer bg-black/25 hover:bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15"
          >
            <span>Visit website</span>
            <span className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </Link>
        </div>

        {/* Bottom Headline & Description (Razor-Sharp Live Typography) */}
        <div className="relative z-10 p-8 xl:p-10 pb-12 max-w-xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold tracking-[0.2em] uppercase mb-3">
            <span className="w-5 h-[1.5px] bg-cyan-300/80"></span>
            <span>Made for Hospital Teams</span>
            <span className="w-5 h-[1.5px] bg-cyan-300/80"></span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl xl:text-[42px] font-bold text-white leading-[1.18] tracking-tight mb-4 drop-shadow-md">
            Less time chasing claims. More time focused on care.
          </h2>

          {/* Subtext */}
          <p className="text-sm xl:text-base text-white/90 leading-relaxed drop-shadow-sm font-normal max-w-lg">
            A secure workspace to manage the complete TPA journey with the support of Medicon&apos;s experienced claims team.
          </p>
        </div>

        {/* Floating Support Button in Bottom-Right Corner */}
        <button
          type="button"
          onClick={() => setShowSupportModal(true)}
          className="absolute bottom-6 right-6 z-20 w-9 h-9 rounded-full bg-white text-slate-800 shadow-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all flex items-center justify-center font-bold text-sm cursor-pointer group"
          title="Medicon Claims Support Desk"
          aria-label="Help and Support"
        >
          <span>?</span>
        </button>
      </div>

      {/* Modals */}
      <SupportModal 
        isOpen={showSupportModal} 
        onClose={() => setShowSupportModal(false)} 
      />
      <ForgotPasswordModal 
        isOpen={showForgotPasswordModal} 
        onClose={() => setShowForgotPasswordModal(false)} 
      />
    </div>
  );
}
