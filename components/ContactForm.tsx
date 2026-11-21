"use client";

import { useState } from "react";
import { Send, CheckCircle2, ShieldCheck, Clock, Phone, Building2 } from "lucide-react";
import { createContactSubmission } from "@/app/actions/contact";

export default function ContactForm() {
  const [senderName, setSenderName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("TPA Desk Management");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!senderName || !organization || !email || !phone || !message) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await createContactSubmission({
        senderName,
        organization,
        email,
        phone,
        topic,
        message,
      });

      setLoading(false);
      if (res.success) {
        setSuccess(true);
      } else {
        setErrorMsg(res.error || "Failed to submit inquiry. Please try again.");
      }
    } catch {
      setLoading(false);
      setErrorMsg("An unexpected network error occurred. Please try again.");
    }
  };

  return (
    <section className="bg-white border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-350 px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context */}
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow">Direct Hospital Inquiry</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              Schedule a consultation with our hospital operations desk.
            </h2>
            <p className="text-base text-ink-soft leading-relaxed">
              Whether you need to streamline cashless admissions, recover trapped insurance receivables, or empanel with CGHS/ECHS, tell us about your facility.
            </p>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-mist text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink">Fast Turnaround</h4>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Our team reviews submissions and responds within 2 business hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-mist text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink">Confidential Review</h4>
                  <p className="text-xs text-ink-muted mt-0.5">
                    All bed volumes, tariff rates, and claims metrics remain strictly confidential.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-sand/40 border border-border rounded-2xl p-6 sm:p-10 shadow-soft">
              {success ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-ink">Inquiry Submitted Successfully!</h3>
                  <p className="text-sm text-ink-soft max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{senderName}</strong>. Your consultation request for <strong>{organization}</strong> has been received by our operations cell.
                  </p>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setSenderName("");
                      setOrganization("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-ink text-white text-xs font-bold hover:bg-accent transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-ink mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Alok Nath"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-sm text-ink outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-ink mb-1.5">
                        Hospital / Healthcare Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. City Care Multispeciality"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-sm text-ink outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-ink mb-1.5">
                        Official Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="management@hospital.org"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-sm text-ink outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-ink mb-1.5">
                        Phone / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98110 00000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-sm text-ink outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5">
                      Service / Discussion Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-sm text-ink outline-none focus:border-accent cursor-pointer"
                    >
                      <option value="TPA Desk Management">TPA Desk Management & Pre-Auth</option>
                      <option value="Payment Recovery">Payment Recovery & Aged Receivables</option>
                      <option value="Hospital Empanelment">Hospital Empanelment (CGHS/ECHS/PSU)</option>
                      <option value="NABH Accreditation">NABH Accreditation Consulting</option>
                      <option value="Hospital Operations">Hospital Performance Transformation</option>
                      <option value="Corporate Health">Corporate Health Management</option>
                      <option value="General">Other Consulting Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5">
                      Inquiry Details & Hospital Requirements *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your facility bed size, current challenges with claims or payer queries..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-border rounded-xl text-sm text-ink outline-none focus:border-accent resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-ink hover:bg-accent text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-75"
                  >
                    {loading ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Consultation Request</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
