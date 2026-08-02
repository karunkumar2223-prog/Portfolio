import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Copy, Shield, Linkedin, Github, RefreshCw, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Application Security Inquiry',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all required fields.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        setSuccessResponse(data);
        setFormData({
          name: '',
          email: '',
          subject: 'Application Security Inquiry',
          message: ''
        });
      } else {
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Contact submission error:", err);
      setError("Network error occurred. Please try contacting via direct email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#0a0a0a] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5 text-emerald-400" />
            <span>Direct Channel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-zinc-100 font-sans tracking-tight">
            Get In Touch
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
            Interested in discussing Application Security roles, Penetration Testing consultations, or technical security inquiries? Send a direct message or connect below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="cyber-card p-6 rounded-lg border border-zinc-800 space-y-6 bg-[#121215]">
              <h3 className="text-base font-normal text-zinc-100 font-sans flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                Contact Details
              </h3>

              {/* Email Card */}
              <div className="p-4 rounded-md bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Email Address</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-200 font-mono">{PERSONAL_INFO.email}</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 text-zinc-400 hover:text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-sm transition-all"
                  title="Copy Email"
                >
                  {copiedEmail ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-md bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Phone Number</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-200 font-mono">{PERSONAL_INFO.phone}</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2 text-zinc-400 hover:text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-sm transition-all"
                  title="Copy Phone"
                >
                  {copiedPhone ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-md bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Base Location</div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-200 font-mono">{PERSONAL_INFO.location}</div>
                </div>
              </div>

              {/* Professional Links */}
              <div className="pt-4 border-t border-zinc-800 flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-3.5 h-3.5 text-emerald-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Linkedin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>LinkedIn</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Integrated Form */}
          <div className="lg:col-span-7">
            <div className="cyber-card p-6 sm:p-8 rounded-lg border border-zinc-800 space-y-6 bg-[#121215]">
              
              <div className="border-b border-zinc-800 pb-4">
                <h3 className="text-lg font-normal text-zinc-100 font-sans tracking-tight">
                  Send a Secure Inquiry
                </h3>
                <p className="text-xs text-zinc-400 mt-1 font-sans">
                  Fill in your details below to send a message directly to Karun's inbox.
                </p>
              </div>

              {/* Success Notification Box */}
              {successResponse && (
                <div className="p-4 rounded-md bg-emerald-950/40 border border-emerald-800/60 text-emerald-200 font-mono text-xs space-y-2">
                  <div className="flex items-center justify-between font-bold text-emerald-400">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" /> Message Delivered
                    </span>
                    <span>Receipt: {successResponse.receiptId}</span>
                  </div>
                  <p className="text-zinc-300 font-sans">{successResponse.message}</p>
                  
                  {successResponse.autoAcknowledgment && (
                    <div className="mt-2 pt-2 border-t border-emerald-900/60 text-[11px] text-emerald-300">
                      <strong>AI Assistant Auto-Reply Preview:</strong>
                      <div className="mt-1 bg-[#08080a] p-3 rounded-sm border border-emerald-900/40 whitespace-pre-line text-zinc-300 font-sans">
                        {successResponse.autoAcknowledgment}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setSuccessResponse(null)}
                    className="mt-2 px-3 py-1 rounded-sm bg-zinc-100 text-[#0a0a0a] font-bold text-[11px] uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              )}

              {error && (
                <div className="p-3.5 rounded-sm bg-rose-950/60 border border-rose-800/60 text-rose-300 font-mono text-xs">
                  {error}
                </div>
              )}

              {!successResponse && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-400">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-sm bg-[#08080a] border border-zinc-800 text-xs font-mono text-zinc-100 focus:border-zinc-700 focus:outline-none"
                        placeholder="e.g. Alex Morgan"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-400">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-sm bg-[#08080a] border border-zinc-800 text-xs font-mono text-zinc-100 focus:border-zinc-700 focus:outline-none"
                        placeholder="alex@company.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">Inquiry Type / Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-sm bg-[#08080a] border border-zinc-800 text-xs font-mono text-zinc-100 focus:border-zinc-700 focus:outline-none"
                    >
                      <option value="Application Security Role">Full-Time Cybersecurity Engineer Role</option>
                      <option value="Penetration Testing Consultation">Web & API Security Assessment Consultation</option>
                      <option value="Threat Hunting & SOC Operations">Threat Hunting & SOC Operations</option>
                      <option value="General Technical Inquiry">General Technical Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">Message Content *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-4 rounded-sm bg-[#08080a] border border-zinc-800 text-xs font-mono text-zinc-100 focus:border-zinc-700 focus:outline-none leading-relaxed font-sans"
                      placeholder="Specify your organization, project scope, or opportunity details..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-sm bg-zinc-100 hover:bg-white text-[#0a0a0a] font-bold font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-sm"
                  >
                    {loading ? <RefreshCw className="w-4 h-4 animate-spin text-zinc-900" /> : <Send className="w-4 h-4" />}
                    <span>{loading ? 'Transmitting Message...' : 'Submit Contact Inquiry'}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
