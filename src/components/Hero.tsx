import React, { useState } from 'react';
import { Shield, Terminal as TerminalIcon, CheckCircle2, ArrowRight, Download, Mail, ExternalLink, Cpu, Lock, Bug } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';

interface HeroProps {
  onOpenResume: () => void;
  onExploreProjects: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onExploreProjects, onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<'appsec' | 'nmap' | 'python' | 'soc'>('appsec');

  return (
    <section id="overview" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#0a0a0a]">
      {/* Background Grid & Minimal Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-zinc-800/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Core Pitch */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-emerald" />
              <span>Cybersecurity Engineer @ TCS | 2 Years Exp</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter text-zinc-100 font-sans leading-none">
                Karun Kumar <span className="font-semibold text-zinc-100 italic">Sangadi</span>
              </h1>
              <p className="text-lg sm:text-xl font-normal text-zinc-400 tracking-tight">
                Application Security & Penetration Testing Specialist
              </p>
            </div>

            {/* Short Paragraph Summary */}
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl font-sans">
              Experienced in <strong className="text-zinc-200 font-medium">Web & API Penetration Testing</strong>, OWASP Top 10 security validation, vulnerability assessments, and <strong className="text-zinc-200 font-medium">SOC threat hunting</strong>. Proven track record at Tata Consultancy Services (TCS) delivering high-assurance security reports and Python automation.
            </p>

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
              <span className="px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-zinc-400" /> Web & API PenTesting
              </span>
              <span className="px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center gap-1.5">
                <Bug className="w-3.5 h-3.5 text-zinc-400" /> OWASP Top 10 & BOLA/IDOR
              </span>
              <span className="px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" /> Burp Suite Pro & OWASP ZAP
              </span>
              <span className="px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-zinc-400" /> Python Automation
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onExploreProjects}
                className="px-6 py-2.5 rounded-sm bg-zinc-100 hover:bg-white text-[#0a0a0a] font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-md"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onOpenResume}
                className="px-6 py-2.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resume View</span>
              </button>

              <button
                onClick={onOpenContact}
                className="px-4 py-2.5 rounded-sm text-zinc-400 hover:text-zinc-100 font-medium text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact</span>
              </button>
            </div>

            {/* Direct Contact Pills */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-zinc-500 font-mono">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-zinc-200 transition-colors">
                📧 {PERSONAL_INFO.email}
              </a>
              <span>•</span>
              <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-zinc-200 transition-colors">
                📞 {PERSONAL_INFO.phone}
              </a>
              <span>•</span>
              <span className="text-zinc-500">📍 Kakinada, AP, India</span>
            </div>

          </div>

          {/* Right Column: Interactive Terminal Preview */}
          <div className="lg:col-span-5">
            <div className="cyber-card rounded-lg overflow-hidden shadow-2xl border border-zinc-800">
              {/* Terminal Title Bar */}
              <div className="bg-[#0c0c0e] px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="ml-2 font-mono text-xs text-zinc-400 flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
                    karun@sec-lab:~
                  </span>
                </div>
                <div className="flex items-center space-x-1 font-mono text-[11px]">
                  <button
                    onClick={() => setActiveTab('appsec')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'appsec' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-500'
                    }`}
                  >
                    Burp/AppSec
                  </button>
                  <button
                    onClick={() => setActiveTab('nmap')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'nmap' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-500'
                    }`}
                  >
                    Nmap
                  </button>
                  <button
                    onClick={() => setActiveTab('python')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'python' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-500'
                    }`}
                  >
                    Python
                  </button>
                  <button
                    onClick={() => setActiveTab('soc')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'soc' ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' : 'text-zinc-500'
                    }`}
                  >
                    SOC/Wireshark
                  </button>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="p-4 bg-[#08080a] font-mono text-xs text-zinc-300 min-h-[280px] space-y-3 leading-relaxed">
                {activeTab === 'appsec' && (
                  <div className="space-y-2">
                    <p className="text-emerald-400">$ burpsuite --project enterprise_app_sec_audit</p>
                    <p className="text-zinc-500">[+] Proxy listener active on 127.0.0.1:8080</p>
                    <p className="text-zinc-500">[+] Target: https://api.enterprise.domain/v1</p>
                    <p className="text-yellow-400/90">[!] Testing OWASP A01: Broken Access Control (IDOR)</p>
                    <div className="bg-zinc-900/90 p-2.5 rounded border border-zinc-800 text-[11px] text-zinc-300 space-y-1">
                      <p className="text-zinc-500">// Request Payload Intercepted:</p>
                      <p className="text-amber-300/90">GET /api/v1/user/account?id=10492 HTTP/1.1</p>
                      <p className="text-zinc-500">Authorization: Bearer eyJhbGciOiJIUzI1NiI...</p>
                      <p className="text-emerald-400">[VALIDATED] IDOR Flaw Confirmed -&gt; CVSS 8.5 (High)</p>
                      <p className="text-zinc-500">PoC & Remediation Report generated for Dev Team.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'nmap' && (
                  <div className="space-y-2">
                    <p className="text-emerald-400">$ nmap -sC -sV -p 22,80,443,8080,8443 192.168.1.105</p>
                    <p className="text-zinc-500">Starting Nmap 7.94 ( https://nmap.org )</p>
                    <p className="text-zinc-500">Nmap scan report for target.lab.internal (192.168.1.105)</p>
                    <div className="text-[11px] space-y-1 text-zinc-300">
                      <p className="text-emerald-400">PORT     STATE SERVICE  VERSION</p>
                      <p>22/tcp   open  ssh      OpenSSH 8.9p1 Ubuntu</p>
                      <p>80/tcp   open  http     nginx 1.18.0</p>
                      <p>443/tcp  open  ssl/http nginx 1.18.0 (TLS 1.3)</p>
                      <p className="text-amber-300/90">8080/tcp open  http-alt FastAPI 0.104.1 (SecureTrack Platform)</p>
                    </div>
                    <p className="text-emerald-400">[+] Enumeration complete. 0 critical host exposures.</p>
                  </div>
                )}

                {activeTab === 'python' && (
                  <div className="space-y-2">
                    <p className="text-emerald-400">$ python3 security_header_scanner.py --target https://app.tcs.com</p>
                    <p className="text-zinc-500">[+] Initiating automated security header inspection...</p>
                    <div className="bg-zinc-900/90 p-2 rounded border border-zinc-800 text-[11px] space-y-1">
                      <p className="text-emerald-400">[PASS] Strict-Transport-Security: max-age=31536000</p>
                      <p className="text-emerald-400">[PASS] Content-Security-Policy: default-src 'self'</p>
                      <p className="text-emerald-400">[PASS] X-Frame-Options: DENY</p>
                      <p className="text-emerald-400">[PASS] X-Content-Type-Options: nosniff</p>
                    </div>
                    <p className="text-emerald-400">[SUCCESS] Score: 100/100 Security Hardening Compliance.</p>
                  </div>
                )}

                {activeTab === 'soc' && (
                  <div className="space-y-2">
                    <p className="text-emerald-400">$ tshark -r attack_traffic.pcap -Y "ssh.auth_method == password"</p>
                    <p className="text-zinc-500">[+] Packet Capture Analysis Active...</p>
                    <div className="text-[11px] space-y-1">
                      <p className="text-rose-400">[ALERT] High SSH Fail Rate from 198.51.100.42 (142 attempts/min)</p>
                      <p className="text-amber-300/90">[IOC ISOLATED] Threat Vector: SSH Brute Force / Hydra</p>
                      <p className="text-emerald-400">[ACTION] Generated Fail2ban rule & SIEM triage ticket #SOC-8821</p>
                    </div>
                  </div>
                )}

                {/* Footer badge */}
                <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Status: Operational
                  </span>
                  <span>Methodology: OWASP / MITRE ATT&CK</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
