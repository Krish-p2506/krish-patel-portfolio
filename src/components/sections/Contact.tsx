import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Copy, Check, MessageSquare, User, AtSign, FileQuestion, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { profileData } from '../../data/profile';
import { socialsData } from '../../data/socials';
import { SectionHeading } from '../common/SectionHeading';
import { Magnetic } from '../common/Magnetic';
import { DynamicIcon } from '../../utils/icons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);

    // Simulate sending form (frontend-only portfolio, ready for EmailJS/Formspree integration)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#6366f1', '#06b6d4', '#d946ef', '#10b981'],
        });
      } catch (err) {
        // Fallback gracefully
      }
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Get In Touch"
          title="Let's Build Something"
          titleAccent="Exceptional Together"
          subtitle="Whether you have an internship opportunity, a project to collaborate on, or just want to discuss tech — my inbox is always open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Left Column: Direct Info, Copy Email, Socials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-7 sm:p-8 rounded-3xl bg-surface-100/70 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Feel free to reach out directly via email or connect with me through professional networks.
                </p>
              </div>

              {/* Copy Email Box */}
              <div className="p-4 rounded-2xl bg-[#090a12] border border-white/10 flex items-center justify-between gap-3 group hover:border-brand-cyan/40 transition-colors">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-brand-violet/10 border border-brand-violet/30 flex items-center justify-center text-brand-violet shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="truncate">
                    <p className="text-[10px] uppercase font-mono text-slate-400">Direct Email</p>
                    <p className="text-sm font-semibold text-white truncate font-mono">
                      {profileData.contactEmail}
                    </p>
                  </div>
                </div>

                <Magnetic strength={20}>
                  <button
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all shrink-0"
                  >
                    {copied ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </Magnetic>
              </div>

              {/* Social Channels */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">
                  Professional Profiles
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {socialsData.map((social) => (
                    <Magnetic key={social.name} strength={15}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-violet/40 flex items-center gap-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-all shadow-sm group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-surface-100 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                          <DynamicIcon name={social.icon} size={15} />
                        </div>
                        <span>{social.name}</span>
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Modern Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="p-7 sm:p-9 rounded-3xl bg-surface-100/70 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-2xl font-extrabold text-white">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you for reaching out. I have received your message and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white uppercase tracking-wider transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    Send a Direct Message
                  </h3>

                  {/* Name Input */}
                  <div className="relative">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <User size={13} className="text-brand-cyan" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#090a12] border border-white/10 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <AtSign size={13} className="text-brand-cyan" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#090a12] border border-white/10 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all"
                    />
                  </div>

                  {/* Subject Input */}
                  <div className="relative">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <FileQuestion size={13} className="text-brand-cyan" />
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Internship Opportunity / Project Inquiry"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#090a12] border border-white/10 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all"
                    />
                  </div>

                  {/* Message Area */}
                  <div className="relative">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <MessageSquare size={13} className="text-brand-cyan" />
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder={`Hi ${profileData.name}, I'd love to connect regarding...`}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#090a12] border border-white/10 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Magnetic strength={20} className="w-full">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-brand-violet via-indigo-500 to-brand-cyan text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          <span>Dispatching Message...</span>
                        </div>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
