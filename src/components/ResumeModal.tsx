import React from 'react';
import { X, Download, Printer, Shield, Check, ExternalLink, Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE, PROJECTS, CERTIFICATIONS, EDUCATION, SKILL_CATEGORIES } from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#0b0f19] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-4 max-h-[92vh] flex flex-col">
        
        {/* Top Control Header */}
        <div className="bg-[#0f172a] px-6 py-3.5 border-b border-gray-800 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            <span className="font-mono text-sm font-bold text-white">
              Karun_Kumar_Sangadi_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-mono text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Download PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white bg-gray-800 rounded-lg"
              aria-label="Close Resume Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Paper Document Container */}
        <div className="p-6 sm:p-10 overflow-y-auto font-sans bg-[#0d1322] text-gray-200 leading-relaxed text-sm space-y-6 print:bg-white print:text-black print:p-0">
          
          {/* Header Section */}
          <div className="text-center pb-6 border-b border-gray-800">
            <h1 className="text-3xl font-extrabold text-white tracking-tight font-mono">
              Karun Kumar Sangadi
            </h1>
            <p className="text-sm font-semibold text-emerald-400 mt-1">
              Cybersecurity Engineer | Application Security Specialist
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400 mt-2 font-mono">
              <span>{PERSONAL_INFO.location}</span>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-emerald-400 hover:underline">{PERSONAL_INFO.email}</a>
              <span>•</span>
              <span>{PERSONAL_INFO.phone}</span>
              <span>•</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">LinkedIn</a>
              <span>•</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">GitHub</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider mb-2 border-b border-gray-800 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider mb-2 border-b border-gray-800 pb-1">
              Education
            </h2>
            <div className="space-y-2 text-xs">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="flex justify-between">
                  <div>
                    <strong className="text-white">{edu.degree}</strong>
                    <div className="text-gray-400">{edu.institution}</div>
                  </div>
                  <span className="font-mono text-gray-400">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider mb-2 border-b border-gray-800 pb-1">
              Core Competencies
            </h2>
            <div className="space-y-2 text-xs text-gray-300">
              <div>
                <strong className="text-white">Application Security:</strong> Web Application Penetration Testing, API Security Testing, Vulnerability Assessment, OWASP Top 10, Authentication & Authorization Testing, Session Management, Business Logic Testing, Security Validation.
              </div>
              <div>
                <strong className="text-white">SOC & Threat Hunting:</strong> Security Monitoring, Log Analysis, Threat Hunting, Incident Investigation, IOC Analysis, Network Traffic Analysis, Malware Investigation (Basic), Alert Triage.
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider mb-2 border-b border-gray-800 pb-1">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-xs text-gray-300">
              <div><strong className="text-white">Security Tools:</strong> Burp Suite Pro / Community, OWASP ZAP, Nmap, Wireshark, MobSF, Postman, Metasploit, Git, Docker, VirtualBox</div>
              <div><strong className="text-white">Programming & Scripting:</strong> Python, Bash, SQL, HTML, JavaScript (Basic)</div>
              <div><strong className="text-white">Operating Systems:</strong> Kali Linux, Windows, Linux</div>
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider mb-2 border-b border-gray-800 pb-1">
              Professional Experience
            </h2>
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="space-y-2 text-xs">
                <div className="flex justify-between font-mono font-bold text-white">
                  <span>{exp.role} — {exp.company}</span>
                  <span className="text-emerald-400">{exp.duration} ({exp.period})</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical Projects */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider mb-2 border-b border-gray-800 pb-1">
              Technical Projects
            </h2>
            <div className="space-y-3 text-xs">
              <div>
                <strong className="text-white">SecureTrack – AI-Powered Vulnerability Management Platform:</strong> Designed and developed using FastAPI and Streamlit. Built dashboards for security teams and integrated AI for vulnerability analysis & report generation.
              </div>
              <div>
                <strong className="text-white">API Security Assessment Lab:</strong> Built lab testing REST APIs for authentication, authorization, IDOR, SQL Injection, SSRF, XSS, and BOLA.
              </div>
              <div>
                <strong className="text-white">Threat Hunting & Detection Lab:</strong> Network monitoring, SSH brute-force detection, port scan analysis, and log parsing in Wireshark and Zeek.
              </div>
              <div>
                <strong className="text-white">Security Automation:</strong> Python scripts automating surface reconnaissance, HTTP header validation, and security sanity checks.
              </div>
            </div>
          </div>

          {/* Certifications & Methodologies */}
          <div className="grid grid-cols-2 gap-4 text-xs pt-2">
            <div>
              <h2 className="font-mono font-bold uppercase text-emerald-400 tracking-wider mb-1">
                Certifications
              </h2>
              <ul className="list-disc list-inside space-y-0.5 text-gray-300">
                <li>Google Cybersecurity Professional Certificate</li>
                <li>CEH (Certified Ethical Hacker)</li>
                <li>CompTIA Security+</li>
                <li>PortSwigger Web Security Academy</li>
                <li>TryHackMe / Hack The Box Labs</li>
              </ul>
            </div>
            <div>
              <h2 className="font-mono font-bold uppercase text-emerald-400 tracking-wider mb-1">
                Methodologies
              </h2>
              <ul className="list-disc list-inside space-y-0.5 text-gray-300">
                <li>OWASP Testing Guide (OTG v4)</li>
                <li>OWASP Top 10 / API Top 10</li>
                <li>Secure SDLC (S-SDLC)</li>
                <li>MITRE ATT&CK (Fundamentals)</li>
              </ul>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#0f172a] px-6 py-3 border-t border-gray-800 flex items-center justify-between">
          <span className="text-xs font-mono text-gray-400">
            Karun Kumar Sangadi • Kakinada, Andhra Pradesh, India
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-gray-800 text-gray-200 text-xs font-mono font-bold"
          >
            Close View
          </button>
        </div>

      </div>
    </div>
  );
};
