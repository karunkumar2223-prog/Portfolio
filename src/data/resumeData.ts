export interface Project {
  id: string;
  title: string;
  category: 'AppSec & AI' | 'API Security' | 'Threat Hunting' | 'Automation';
  subtitle: string;
  description: string;
  detailedDescription: string[];
  techStack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
  sampleVulnerabilities?: {
    type: string;
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    cvss: string;
    description: string;
    remediation: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  toolsUsed: string[];
  keyAchievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  badgeType: 'Industry Standard' | 'Ethical Hacking' | 'Hands-on Labs';
  description: string;
  iconName: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    description: string;
    category: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Karun Kumar Sangadi",
  title: "Cybersecurity Engineer",
  subTitle: "Application Security | Web & API Penetration Testing | SOC & Threat Hunting",
  location: "Kakinada, Andhra Pradesh, India",
  email: "karunkumar2223@gmail.com",
  phone: "+91 8309556569",
  linkedin: "https://linkedin.com/in/karunsangadi",
  github: "https://github.com/karunkumar2223",
  experienceYears: "2 Years",
  summary: `Cybersecurity Engineer with 2 years of professional experience in Application Security, Web & API Penetration Testing, Vulnerability Assessment, Security Validation, and SOC operations. Experienced in identifying, validating, and reporting security vulnerabilities using industry-standard methodologies including OWASP Top 10. Hands-on experience with Burp Suite, OWASP ZAP, Nmap, Wireshark, Kali Linux, and Python automation. Strong understanding of network security, threat detection, incident analysis, and secure software development practices. Passionate about offensive security, continuous learning, and helping organizations strengthen their security posture.`
};

export const PROJECTS: Project[] = [
  {
    id: "secure-track",
    title: "SecureTrack – AI-Powered Vulnerability Management Platform",
    category: "AppSec & AI",
    subtitle: "Centralized Vulnerability Tracking & Automated Threat Intelligence",
    description: "Designed and developed a vulnerability management platform using FastAPI and Streamlit. Features RBAC, interactive security team dashboards, and Gemini AI integration for automated CVSS v3.1 scoring and remediation recommendations.",
    detailedDescription: [
      "Architected a multi-tenant vulnerability management system with full RBAC authentication.",
      "Integrated AI capabilities using Gemini LLM to analyze raw security findings, map them to OWASP Top 10 & CWE standards, and generate actionable remediation guidelines.",
      "Built custom analytical dashboards visualizing risk exposure, open vulnerabilities by severity, and mean-time-to-remediate (MTTR) metrics for management.",
      "Implemented automated report generation exporting comprehensive PDF and Executive Briefing documents."
    ],
    techStack: ["Python", "FastAPI", "Streamlit", "Gemini AI", "Docker", "REST API", "SQLite/PostgreSQL"],
    highlights: [
      "Reduced report generation time by 65% through AI-assisted formatting",
      "Role-Based Access Control (Admin, Security Lead, Developer)",
      "Automated CVSS v3.1 Score Calculation Engine",
      "Interactive vulnerability lifecycles (Open -> In Verification -> Resolved)"
    ],
    metrics: [
      { label: "Report Speedup", value: "65%" },
      { label: "OWASP Alignment", value: "100%" },
      { label: "Dashboard Views", value: "4 Custom Views" }
    ],
    codeSnippet: {
      filename: "ai_analyzer.py",
      language: "python",
      code: `import google.generativeai as genai
from pydantic import BaseModel

class VulnerabilityReport(BaseModel):
    title: str
    cvss_score: float
    cwe_id: str
    impact: str
    remediation_code: str

def analyze_vulnerability_with_ai(finding_raw_text: str) -> VulnerabilityReport:
    """Uses Gemini API to extract structured vulnerability insight & fix."""
    prompt = f"""
    You are a Senior Security Engineer. Analyze this raw scan output:
    {finding_raw_text}
    
    Provide CVSS v3.1 rating, CWE alignment, business impact summary, 
    and a developer-friendly code remediation snippet.
    """
    model = genai.GenerativeModel('gemini-2.5-flash')
    response = model.generate_content(prompt)
    return parse_security_response(response.text)`
    },
    sampleVulnerabilities: [
      {
        type: "Broken Access Control (IDOR)",
        severity: "High",
        cvss: "8.5",
        description: "User can access or manipulate other accounts' sensitive records by tempering user_id in endpoint parameters.",
        remediation: "Implement server-side session ownership checks (`auth.user.id == requested_record.owner_id`)."
      },
      {
        type: "SQL Injection in Search Endpoint",
        severity: "Critical",
        cvss: "9.8",
        description: "Unsanitized user parameter appended directly into raw SQL query strings, allowing full database extraction.",
        remediation: "Enforce parameterized queries (Prepared Statements) or standard ORM abstraction."
      }
    ]
  },
  {
    id: "api-sec-lab",
    title: "API Security Assessment Lab",
    category: "API Security",
    subtitle: "Dedicated REST API Testing & Exploitation Sandbox",
    description: "Built a dedicated lab environment for testing REST APIs under real-world vulnerability scenarios including BOLA, IDOR, SQLi, SSRF, XSS, and Broken Access Control using Docker, Burp Suite, and Postman.",
    detailedDescription: [
      "Constructed custom microservices in Docker reproducing the OWASP API Security Top 10 vulnerabilities.",
      "Executed exhaustive authentication & authorization testing including JWT tampering, token leakages, and privilege escalations.",
      "Simulated Server-Side Request Forgery (SSRF) and Insecure Direct Object References (IDOR) with detailed request-response logs.",
      "Developed automated Postman collection test scripts for rapid API security sanity checks."
    ],
    techStack: ["Docker", "Burp Suite Pro", "Postman", "OWASP API Top 10", "Python", "Node.js", "REST APIs"],
    highlights: [
      "Covers OWASP API Security Top 10 test scenarios",
      "Simulated JWT Signature Stripping & Secret Cracking",
      "Replicated BOLA/IDOR scenarios across multi-tier API endpoints",
      "Comprehensive curl command test repository"
    ],
    metrics: [
      { label: "API Test Cases", value: "35+" },
      { label: "OWASP API Coverage", value: "10/10" },
      { label: "Lab Containers", value: "6 Services" }
    ],
    codeSnippet: {
      filename: "jwt_verification_fix.js",
      language: "javascript",
      code: `// Secure API Authentication Middleware
const jwt = require('jsonwebtoken');

function verifyAPIToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or malformed Bearer token' });
  }

  const token = authHeader.split(' ')[1];
  
  // Enforce strict algorithm verification to prevent 'none' algorithm bypass
  jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] }, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}`
    },
    sampleVulnerabilities: [
      {
        type: "BOLA (Broken Object Level Auth)",
        severity: "High",
        cvss: "8.6",
        description: "API endpoint GET /api/v1/orders/{order_id} returns orders belonging to any user without ownership validation.",
        remediation: "Verify `order.customer_id === req.user.id` before serialization."
      },
      {
        type: "Mass Assignment",
        severity: "Medium",
        cvss: "6.5",
        description: "POST /api/v1/users allows clients to pass `is_admin: true` in JSON body during signup.",
        remediation: "Use DTO schemas with strict field allowlists during object binding."
      }
    ]
  },
  {
    id: "threat-hunting-lab",
    title: "Threat Hunting & Detection Lab",
    category: "Threat Hunting",
    subtitle: "Network Monitoring, Log Analysis & Incident Investigation",
    description: "Created a home lab for network monitoring and threat detection. Executed SSH brute-force analysis, port scanning, and suspicious traffic investigations using Wireshark, Zeek logs, and SIEM rule validation.",
    detailedDescription: [
      "Configured virtualized attack-defense network topology using VirtualBox and Linux instances.",
      "Simulated adversary behaviors: Nmap stealth port scans, Hydra SSH brute-force attempts, and reverse shell beacons.",
      "Analyzed raw PCAP packet captures in Wireshark and correlated syslogs to isolate Indicators of Compromise (IOCs).",
      "Authored custom Sigma and Snort rules to flag malicious payloads and unexpected egress connections."
    ],
    techStack: ["Wireshark", "Zeek/Bro", "Kali Linux", "Snort", "VirtualBox", "Bash", "Log Parser"],
    highlights: [
      "Real-time SSH Brute Force Detection & Threshold Alerts",
      "PCAP Analysis & Deep Packet Inspection",
      "IOC Extraction & Threat Intelligence Mapping",
      "Automated Syslog Analysis with Python scripts"
    ],
    metrics: [
      { label: "Log Events Analyzed", value: "100k+" },
      { label: "Detection Rules", value: "15 Custom Rules" },
      { label: "Threat Scenarios", value: "8 Simulated Attacks" }
    ],
    codeSnippet: {
      filename: "ssh_bruteforce_detector.py",
      language: "python",
      code: `import re
from collections import defaultdict

# Regex pattern for failed SSH log entries
FAILED_SSH_PATTERN = re.compile(r"Failed password for (?:invalid user )?(\w+) from (\d+\.\d+\.\d+\.\d+)")

def analyze_auth_logs(log_filepath, threshold=5):
    """Scans auth.log for SSH brute force attempts above threshold."""
    ip_attempts = defaultdict(int)
    
    with open(log_filepath, 'r') as logfile:
        for line in logfile:
            match = FAILED_SSH_PATTERN.search(line)
            if match:
                user, ip = match.groups()
                ip_attempts[ip] += 1
                
    for ip, count in ip_attempts.items():
        if count >= threshold:
            print(f"[ALERT - IOC DETECTED] High SSH Failure Count: {ip} ({count} failed attempts)")`
    }
  },
  {
    id: "security-automation",
    title: "Security Automation Scripts",
    category: "Automation",
    subtitle: "Reconnaissance & HTTP Security Header Scanner Tools",
    description: "Developed a suite of Python scripts to automate surface reconnaissance, HTTP header validation, CORS misconfigurations checks, and basic security sanity checks, saving significant manual effort during initial scoping.",
    detailedDescription: [
      "Built multi-threaded Python CLI utilities for rapid domain reconnaissance and sub-domain enumeration.",
      "Automated HTTP Response Header analysis checking for missing CSP, HSTS, X-Content-Type-Options, and anti-clickjacking headers.",
      "Implemented automated CORS wildcard (`Access-Control-Allow-Origin: *`) and credential leakage detection.",
      "Integrated Nmap port scan parsing to automatically generate structured HTML/JSON findings summaries."
    ],
    techStack: ["Python 3", "Requests", "BeautifulSoup", "Asyncio", "Nmap Library", "Bash Scripting"],
    highlights: [
      "Multi-threaded HTTP Header Scanner",
      "Automated CORS & Security Flag Auditor",
      "Instant HTML & JSON vulnerability output generation",
      "Reduces initial scoping time by ~70%"
    ],
    metrics: [
      { label: "Scan Time Saved", value: "~70%" },
      { label: "Headers Checked", value: "12 Security Flags" },
      { label: "Output Formats", value: "JSON & Clean HTML" }
    ],
    codeSnippet: {
      filename: "security_header_scanner.py",
      language: "python",
      code: `import requests

REQUIRED_HEADERS = {
    'Strict-Transport-Security': 'Protects against MITM & SSL stripping',
    'Content-Security-Policy': 'Mitigates XSS & data injection',
    'X-Frame-Options': 'Prevents Clickjacking attacks',
    'X-Content-Type-Options': 'Prevents MIME-sniffing vulnerabilities',
    'Referrer-Policy': 'Controls referrer information disclosure'
}

def audit_security_headers(target_url):
    """Scans target URL for essential HTTP Security Headers."""
    try:
        response = requests.get(target_url, timeout=5, allow_redirects=True)
        missing_headers = []
        
        for header, description in REQUIRED_HEADERS.items():
            if header not in response.headers:
                missing_headers.append({'header': header, 'impact': description})
                
        return {'url': target_url, 'status': response.status_code, 'missing': missing_headers}
    except Exception as e:
        return {'error': str(e)}`
    }
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "tcs-cybersecurity-engineer",
    role: "Cybersecurity Engineer",
    company: "Tata Consultancy Services (TCS)",
    period: "2022 – Present",
    duration: "2 Years",
    location: "India",
    summary: "Dedicated Cybersecurity Engineer specializing in Application Security (AppSec), Web & API Penetration Testing, Vulnerability Assessment, and SOC Operations for enterprise-grade applications.",
    responsibilities: [
      "Performed Web Application and API Security Assessments on critical enterprise applications using manual and automated techniques.",
      "Conducted thorough vulnerability validation using industry tools including Burp Suite Pro/Community, OWASP ZAP, Nmap, and Postman.",
      "Identified, validated, and documented high-impact security flaws including Broken Access Control, Authentication bypasses, Input Validation issues, Security Misconfigurations, and Business Logic flaws.",
      "Authored detailed vulnerability assessment reports complete with Proof-of-Concept (PoC) exploit steps, CVSS v3.1 scoring, business impact analysis, and tailored remediation recommendations.",
      "Worked in close collaboration with software development and DevOps teams to validate security patches and support secure software development lifecycles (SSDLC).",
      "Assisted in reconnaissance, enumeration, and attack surface mapping during scoping phases for security testing engagements.",
      "Executed static application security testing (SAST) on Android applications using MobSF (Mobile Security Framework).",
      "Supported Security Operations Center (SOC) monitoring by analyzing security logs, triaging alerts, and investigating potential incidents.",
      "Performed deep-dive network traffic analysis using Wireshark for troubleshooting and malicious traffic detection.",
      "Assisted threat hunting teams by identifying Indicators of Compromise (IOCs) and analyzing anomalous network/user behaviors.",
      "Engineered Python scripts to automate repetitive reconnaissance and security verification workflows, improving testing efficiency."
    ],
    toolsUsed: [
      "Burp Suite Professional",
      "OWASP ZAP",
      "Nmap",
      "Wireshark",
      "MobSF",
      "Postman",
      "Kali Linux",
      "Python Automation"
    ],
    keyAchievements: [
      "Successfully delivered AppSec assessments for high-traffic enterprise applications with zero post-release high-severity incidents.",
      "Standardized security reporting templates with automated CVSS v3.1 scoring and tailored remediation code snippets.",
      "Automated repetitive header and API sanity checks, boosting assessment efficiency across testing cycles."
    ]
  }
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Andhra University",
    period: "2024 – 2026",
    details: "Advanced study in Network Security, Software Engineering, Database Systems, and Enterprise Computing."
  },
  {
    degree: "Bachelor’s of Computer Applications (BCA)",
    institution: "Adikavi Nannayya University",
    period: "2021 – 2024",
    details: "Focus on Computer Science fundamentals, Web Technologies, Data Structures, and Programming in Python/C++."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "google-cybersec",
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    badgeType: "Industry Standard",
    description: "In-depth training on Security Information and Event Management (SIEM) tools, intrusion detection systems (IDS), Python for automation, and incident response frameworks.",
    iconName: "ShieldCheck"
  },
  {
    id: "ceh",
    name: "CEH (Certified Ethical Hacker)",
    issuer: "EC-Council",
    badgeType: "Ethical Hacking",
    description: "Offensive security methodologies covering attack vectors, footprinting, system hacking, malware threats, sniffing, social engineering, and evasion techniques.",
    iconName: "Terminal"
  },
  {
    id: "comptia-sec",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    badgeType: "Industry Standard",
    description: "Core cybersecurity knowledge covering risk management, architecture & design, threat analysis, cryptography, identity & access management.",
    iconName: "Lock"
  },
  {
    id: "portswigger",
    name: "PortSwigger Web Security Academy Labs",
    issuer: "PortSwigger",
    badgeType: "Hands-on Labs",
    description: "Practical exploitation of Web & API vulnerabilities including SQLi, XSS, CSRF, SSRF, IDOR, HTTP Request Smuggling, and JWT vulnerabilities.",
    iconName: "Code"
  },
  {
    id: "htb-thm",
    name: "TryHackMe / Hack The Box Labs",
    issuer: "TryHackMe & Hack The Box",
    badgeType: "Hands-on Labs",
    description: "Hands-on penetration testing, active directory exploitation, privilege escalation, and threat hunting in virtual machine lab environments.",
    iconName: "Cpu"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Application Security & Pen Testing",
    skills: [
      { name: "Web App Penetration Testing", level: "Expert", description: "OWASP Top 10 exploitation, business logic testing, and security validation.", category: "AppSec" },
      { name: "API Security Testing", level: "Expert", description: "BOLA/IDOR, JWT flaws, Mass Assignment, and rate limiting validation.", category: "AppSec" },
      { name: "Vulnerability Assessment", level: "Expert", description: "Automated & manual scanning, CVSS v3.1 scoring, and PoC reporting.", category: "AppSec" },
      { name: "OWASP Top 10", level: "Expert", description: "Deep knowledge of vulnerabilities, attack vectors, and secure code fixes.", category: "AppSec" },
      { name: "Auth & Session Testing", level: "Advanced", description: "Session hijacking, broken access control, OAuth & JWT security analysis.", category: "AppSec" },
      { name: "Mobile Security (Android / MobSF)", level: "Advanced", description: "Static application security testing (SAST) on APKs using MobSF.", category: "AppSec" }
    ]
  },
  {
    title: "SOC & Threat Operations",
    skills: [
      { name: "Security Monitoring & Alert Triage", level: "Advanced", description: "Analyzing security event logs, SIEM alerts, and event correlation.", category: "SOC" },
      { name: "Log Analysis & PCAP Traffic", level: "Advanced", description: "Deep packet inspection using Wireshark and HTTP log parsing.", category: "SOC" },
      { name: "Threat Hunting & IOC Analysis", level: "Advanced", description: "Identifying Indicators of Compromise and investigating suspicious activities.", category: "SOC" },
      { name: "Incident Investigation", level: "Proficient", description: "Root cause analysis, attack reconstruction, and mitigation reporting.", category: "SOC" }
    ]
  },
  {
    title: "Security Tools & Environment",
    skills: [
      { name: "Burp Suite Pro / Community", level: "Expert", description: "Interception proxy, Repeater, Intruder, Match & Replace, and extensions.", category: "Tools" },
      { name: "OWASP ZAP", level: "Advanced", description: "Automated vulnerability scanning, spidering, and active scan rules.", category: "Tools" },
      { name: "Nmap & Wireshark", level: "Expert", description: "Network port scanning, script engine (NSE), and packet inspection.", category: "Tools" },
      { name: "MobSF & Postman", level: "Advanced", description: "Mobile SAST testing and REST API endpoint collection testing.", category: "Tools" },
      { name: "Kali Linux / Linux OS", level: "Expert", description: "Offensive security OS environment, CLI tools, and scripting.", category: "Tools" },
      { name: "Docker & VirtualBox", level: "Advanced", description: "Containerizing lab targets and setting up isolated network environments.", category: "Tools" }
    ]
  },
  {
    title: "Programming & Automation",
    skills: [
      { name: "Python Automation", level: "Advanced", description: "Custom security scripts, API parsers, header audit tools, and web scrapers.", category: "Dev" },
      { name: "Bash & Shell Scripting", level: "Proficient", description: "Command-line automation, log grep filters, and environment setup.", category: "Dev" },
      { name: "SQL & Querying", level: "Proficient", description: "Understanding database queries, identifying SQL injection, and database audit.", category: "Dev" },
      { name: "HTML / JavaScript / REST", level: "Proficient", description: "Reading web source code, identifying client-side DOM flaws, and API structure.", category: "Dev" }
    ]
  }
];

export const METHODOLOGIES = [
  { name: "OWASP Testing Guide (OTG v4)", description: "Structured framework for web application security assessments." },
  { name: "OWASP Top 10 (2021/2025)", description: "Standard awareness document for developers and web app security." },
  { name: "OWASP API Security Top 10", description: "Framework targeting API design, authentication, and logic flaws." },
  { name: "Secure SDLC (S-SDLC)", description: "Integrating security requirements & threat modeling into agile sprints." },
  { name: "MITRE ATT&CK Framework", description: "Knowledge base of adversary tactics, techniques, and real-world procedures." }
];

export const OWASP_TOP_10_ITEMS = [
  {
    code: "A01:2021",
    title: "Broken Access Control",
    impact: "High / Critical",
    summary: "Failure to restrict what authenticated users can do. Attackers can view, modify, or delete unauthorized data or escalate privileges.",
    testingApproach: "Manipulate object identifiers (IDOR), test direct URL access without session, tamper parameter values in Burp Suite.",
    remediation: "Enforce server-side authorization checks for every requested resource. Restrict access by default (Deny All)."
  },
  {
    code: "A02:2021",
    title: "Cryptographic Failures",
    impact: "High",
    summary: "Transmission of sensitive data in cleartext or use of weak, legacy cryptographic algorithms.",
    testingApproach: "Verify SSL/TLS configuration, check HTTP headers, inspect storage for cleartext API keys or passwords.",
    remediation: "Use TLS 1.3 with strong ciphers. Encrypt sensitive stored data with AES-256 or bcrypt/Argon2 for passwords."
  },
  {
    code: "A03:2021",
    title: "Injection (SQLi, Command, XSS)",
    impact: "Critical",
    summary: "Untrusted user inputs sent directly to an interpreter as part of a command or query without sanitization.",
    testingApproach: "Inject single quotes `'`, payloads like `' OR '1'='1`, script tags `<script>`, and command operators `; whoami`.",
    remediation: "Use parameterized queries (Prepared Statements) for SQL. Context-aware HTML/JS output encoding for XSS."
  },
  {
    code: "A04:2021",
    title: "Insecure Design",
    impact: "Medium / High",
    summary: "Missing security controls in architecture design, leading to unmitigated business logic flaws.",
    testingApproach: "Analyze business logic flows (e.g., checkout process, discount codes, multi-step verification bypass).",
    remediation: "Implement threat modeling early in design. Integrate secure design patterns and rate limiting."
  },
  {
    code: "A05:2021",
    title: "Security Misconfiguration",
    impact: "Medium / High",
    summary: "Default credentials, enabled debugging endpoints, permissive CORS, or missing security headers.",
    testingApproach: "Scan with Nmap and Nikto/Burp, review HTTP headers (CSP, HSTS), inspect directory listing and error messages.",
    remediation: "Harden default setups, remove unused features/services, mandate HTTP Security Headers, restrict CORS."
  },
  {
    code: "A07:2021",
    title: "Identification & Auth Failures",
    impact: "High",
    summary: "Flaws in session management, weak password policies, missing multi-factor auth, or credential stuffing vulnerability.",
    testingApproach: "Attempt brute force using Hydra/Intruder, test session token predictability, check logout session invalidation.",
    remediation: "Implement MFA, enforce strong password policies, use secure HttpOnly SameSite session cookies."
  }
];
