"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle, 
  ExternalLink, 
  ArrowUpRight,
  ShieldCheck,
  Building,
  Navigation
} from "lucide-react";
import { SCHOOL_CONFIG } from "@/data/schoolData";
import MESLogo from "@/components/MESLogo";
import SplitText from "@/components/motion/SplitText";
import MagneticButton from "@/components/motion/MagneticButton";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    stream: "Higher Secondary (Bio-Science / CS / Commerce / Humanities)",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", stream: "Higher Secondary (Bio-Science / CS / Commerce / Humanities)", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden bg-slate-50 dark:bg-[#030509] transition-colors duration-500">
      {/* Blueprint Ambient Lighting */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start max-w-3xl mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono uppercase tracking-widest mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Section 06 • Official Administration & Admissions</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-[1.02]">
            <SplitText>Connect with Administration.</SplitText>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 block leading-tight pb-1">
              <SplitText delay={0.2}>Begin Your Journey Here.</SplitText>
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            Whether inquiring about High School or Higher Secondary admissions under the Kerala HSCAP system, requesting academic verification, or planning a campus visit, our administration office is at your service.
          </p>
        </motion.div>

        {/* 2-Column Contact Architecture: Verified Info & Direct Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          {/* Left Column: Verified Details & Maps */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Campus Address Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-sm hover:border-blue-500/40 transition-colors">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                Campus Location
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {SCHOOL_CONFIG.institution.fullName}
                <br />
                {SCHOOL_CONFIG.institution.location.town}, {SCHOOL_CONFIG.institution.location.district} District
                <br />
                Kerala, India — PIN {SCHOOL_CONFIG.institution.location.pincode}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span>Mannarkkad Municipality</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">5-Acre Campus</span>
              </div>
            </div>

            {/* Direct Telephone Access */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-sm flex flex-col gap-4 hover:border-blue-500/40 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Direct Phone Lines
                  </h3>
                  <div className="mt-2 space-y-1.5">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-mono">
                        High School Section:
                      </span>
                      <a
                        href={`tel:${SCHOOL_CONFIG.institution.contact.phoneHs}`}
                        className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline font-mono"
                      >
                        {SCHOOL_CONFIG.institution.contact.phoneHs}
                      </a>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-mono">
                        Higher Secondary (HSE) Section:
                      </span>
                      <a
                        href={`tel:${SCHOOL_CONFIG.institution.contact.phoneHse}`}
                        className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline font-mono"
                      >
                        {SCHOOL_CONFIG.institution.contact.phoneHse}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Electronic Mail */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 shadow-sm flex items-start gap-4 hover:border-blue-500/40 transition-colors">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-sky-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Official Correspondence
                </h3>
                <div className="mt-2 space-y-1 text-xs font-mono">
                  <a
                    href={`mailto:${SCHOOL_CONFIG.institution.contact.emailPrimary}`}
                    className="block font-medium text-slate-700 dark:text-slate-300 hover:text-blue-500"
                  >
                    {SCHOOL_CONFIG.institution.contact.emailPrimary}
                  </a>
                  <a
                    href={`mailto:${SCHOOL_CONFIG.institution.contact.emailSecondary}`}
                    className="block font-medium text-slate-700 dark:text-slate-300 hover:text-blue-500"
                  >
                    {SCHOOL_CONFIG.institution.contact.emailSecondary}
                  </a>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-white/[0.02] border border-blue-100 dark:border-white/10 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-mono">
              <Clock className="w-4 h-4 text-blue-500 shrink-0" />
              <span>{SCHOOL_CONFIG.institution.contact.officeHours}</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Inquiry Form & Verified Map */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Form */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#060c18] border border-blue-900/10 dark:border-blue-500/20 shadow-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-1 font-mono">
                Admissions & General Desk
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Send an Inquiry Message
              </h3>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-900 dark:text-blue-200 flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 shrink-0 mt-0.5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <h4 className="font-bold text-sm">Inquiry Transmitted Successfully</h4>
                    <p className="text-xs mt-1 leading-relaxed">
                      Thank you for contacting MES HSS Mannarkkad. Our academic administrative team will review your inquiry and connect via your provided contact details.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-4 text-xs font-bold underline hover:no-underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider font-mono">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Fadhil Rahman"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider font-mono">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider font-mono">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider font-mono">
                        Curriculum Stream
                      </label>
                      <select
                        value={formData.stream}
                        onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      >
                        <option value="Higher Secondary (Bio-Science / CS / Commerce / Humanities)">
                          HSE Plus One / Plus Two
                        </option>
                        <option value="Secondary High School (Grades 8 - 10)">
                          High School (Grades 8 to 10)
                        </option>
                        <option value="Transfer / TC / Certificates">
                          Academic Certificates / TC
                        </option>
                        <option value="General Query">Other General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider font-mono">
                      Message / Inquiry Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please enter your specific inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                    />
                  </div>

                  <MagneticButton as="div" strength={0.2} className="w-full">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-blue-600/25 transition-all duration-200"
                    >
                      <span>Submit Official Inquiry</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </MagneticButton>
                </form>
              )}
            </div>

            {/* Verified Location Card with Google Maps Integration */}
            <div className="rounded-3xl p-6 sm:p-8 bg-[#060c18] border border-blue-500/20 shadow-xl flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-[10px] font-bold uppercase tracking-wider border border-blue-500/30">
                    Geographic Coordinates
                  </span>
                  <span className="text-xs font-mono text-slate-400">Palakkad District</span>
                </div>

                <h4 className="text-xl font-bold text-white mb-2">
                  10.9892° N, 76.4586° E
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                  M.E.S. Higher Secondary School, Mannarkkad Municipality, Palakkad District, Kerala - 678583.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">
                  5-Acre Eco Campus
                </span>
                <MagneticButton as="div" strength={0.25}>
                  <a
                    href={SCHOOL_CONFIG.institution.location.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md shadow-blue-600/25"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Portals & External References */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-100/70 dark:bg-white/[0.02] border border-blue-900/10 dark:border-blue-500/20 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Official Portals & Public Verification
              </span>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Government & Educational Repositories
              </h4>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Authentic Kerala State Education Databases
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="https://schoolwiki.in/%E0%B4%8E%E0%B4%82.%E0%B4%87.%E0%B4%8E%E0%B4%B8%E0%B5%8D.%E0%B4%8E%E0%B4%9A%E0%B5%8D%E0%B4%9A%E0%B5%8D.%E0%B4%8E%E0%B4%B8%E0%B5%8D.%E0%B4%8E%E0%B4%B8%E0%B5%8D._%E0%B4%AE%E0%B4%A3%E0%B5%8D%E0%B4%A3%E0%B4%BE%E0%B4%B0%E0%B5%8D%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B4%BE%E0%B4%9F%E0%B5%8D"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">SchoolWiki Kerala</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">School Code: 21104</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
            </a>

            <a
              href="https://sametham.kite.kerala.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Sametham KITE</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">Kerala School Data Bank</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
            </a>

            <a
              href="https://hscap.kerala.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">HSCAP Admission</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">HSE Code: 9055</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
            </a>

            <a
              href="http://meskerala.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">MES Apex Body</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">The Muslim Educational Society</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
            </a>
          </div>
        </div>

        {/* Premium Institutional Footer */}
        <footer className="pt-12 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <MESLogo size="md" showInstitutionText={false} />
            <div>
              <div className="font-extrabold text-sm text-slate-900 dark:text-white tracking-tight">
                MES HIGHER SECONDARY SCHOOL, MANNARKKAD
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                School Code: {SCHOOL_CONFIG.institution.schoolCode} • HSE Code: {SCHOOL_CONFIG.institution.hseCode} • U-DISE: {SCHOOL_CONFIG.institution.udiseCode}
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 text-center md:text-right font-mono">
            <div>
              &copy; {new Date().getFullYear()} {SCHOOL_CONFIG.institution.shortName}. All rights reserved.
            </div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 font-serif italic">
              &ldquo;{SCHOOL_CONFIG.institution.tagline}&rdquo;
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
