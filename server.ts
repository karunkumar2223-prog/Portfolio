import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Initialize Gemini lazily if API key exists
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({ apiKey });
  };

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      engineer: "Karun Kumar Sangadi",
      title: "Cybersecurity Engineer"
    });
  });

  // Contact API route
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      console.log(`[Contact Form Received] From: ${name} (${email}) | Subject: ${subject}`);

      let aiReply = null;
      const ai = getGeminiClient();

      if (ai) {
        try {
          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are an AI assistant representing Karun Kumar Sangadi, a Cybersecurity Engineer with 2 years of experience at TCS specializing in Application Security, Web & API Penetration Testing, and OWASP Top 10 validation.
Draft a brief, professional email acknowledgment to ${name} who sent this inquiry:
Subject: ${subject || "General Inquiry"}
Message: ${message}

Keep it crisp, polite, professional, and express interest in discussing security opportunities or technical inquiries.`
          });
          aiReply = response.text;
        } catch (genErr) {
          console.warn("Gemini auto-reply note generation failed:", genErr);
        }
      }

      if (!aiReply) {
        aiReply = `Hello ${name},\n\nThank you for reaching out regarding "${subject || 'Security Consultation'}". I have received your message and will review your inquiry shortly. Feel free to connect directly via email at karunkumar2223@gmail.com or call +91 8309556569.\n\nBest regards,\nKarun Kumar Sangadi\nCybersecurity Engineer`;
      }

      res.json({
        success: true,
        message: "Message received successfully!",
        receiptId: `KKS-SEC-${Date.now().toString(36).toUpperCase()}`,
        autoAcknowledgment: aiReply
      });
    } catch (err) {
      console.error("Contact handler error:", err);
      res.status(500).json({ error: "Internal server error processing message." });
    }
  });

  // Vulnerability Analysis Simulator API route
  app.post("/api/ai-analyze-vuln", async (req, res) => {
    try {
      const { vulnerabilityInput, targetType } = req.body;

      if (!vulnerabilityInput) {
        return res.status(400).json({ error: "Vulnerability input is required." });
      }

      const ai = getGeminiClient();

      if (ai) {
        try {
          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are Karun Kumar Sangadi's SecureTrack AI Vulnerability Analysis Engine.
Analyze this security finding or target input:
Input: "${vulnerabilityInput}"
Target Type: "${targetType || 'Web Application / REST API'}"

Respond STRICTLY with valid JSON in this exact structure without markdown backticks:
{
  "vulnerabilityName": "string name",
  "severity": "Critical" | "High" | "Medium" | "Low",
  "cvssScore": "number as string like 8.8",
  "cwe": "CWE string e.g. CWE-89",
  "threatVector": "short string",
  "businessImpact": "2 sentence description of business risk",
  "remediationCode": "valid code block fixing the vulnerability",
  "mitigationSteps": ["step 1", "step 2", "step 3"]
}`
          });

          let rawText = response.text || "";
          rawText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
          const parsed = JSON.parse(rawText);
          return res.json({ success: true, analysis: parsed, source: "Gemini AI Engine" });
        } catch (aiError) {
          console.warn("Gemini API call failed, using deterministic security fallback:", aiError);
        }
      }

      // Fallback deterministic analysis if Gemini key isn't provided or errors
      const inputLower = vulnerabilityInput.toLowerCase();
      let vulnName = "Unsanitized User Input & Logic Flaw";
      let severity: "Critical" | "High" | "Medium" | "Low" = "High";
      let cvss = "8.1";
      let cwe = "CWE-20: Improper Input Validation";
      let impact = "Allows unvalidated client input to reach backend data layers, potentially leaking internal session state or execution parameters.";
      let code = `// Secure Input Validation Example\nfunction sanitizeAndValidate(input) {\n  if (typeof input !== 'string') return '';\n  return input.replace(/[^a-zA-Z0-9_.-]/g, '');\n}`;
      let steps = [
        "Enforce strict server-side schema validation.",
        "Implement context-aware encoding prior to data execution.",
        "Audit access control checks for target resource."
      ];

      if (inputLower.includes("sql") || inputLower.includes("select") || inputLower.includes("union")) {
        vulnName = "SQL Injection (SQLi)";
        severity = "Critical";
        cvss = "9.8";
        cwe = "CWE-89: SQL Injection";
        impact = "Unsanitized input allows unauthorized database read/write access, administrative bypass, and potential remote command execution.";
        code = `// Secure SQL Parameterization\nconst query = "SELECT id, email, role FROM users WHERE user_id = $1 AND tenant_id = $2";\nconst result = await db.query(query, [userId, tenantId]);`;
        steps = [
          "Replace dynamic SQL string concatenation with Parameterized Queries (Prepared Statements).",
          "Apply principle of least privilege to database service accounts.",
          "Perform automated static code analysis (SAST) in CI/CD pipeline."
        ];
      } else if (inputLower.includes("idor") || inputLower.includes("bola") || inputLower.includes("access control")) {
        vulnName = "Insecure Direct Object Reference (IDOR / BOLA)";
        severity = "High";
        cvss = "8.6";
        cwe = "CWE-639: Authorization Bypass via User-Controlled Key";
        impact = "Attackers can manipulate resource IDs in API requests to view or modify other users' sensitive personal records.";
        code = `// Secure Server-side Authorization Check\nif (record.ownerId !== req.user.id && req.user.role !== 'admin') {\n  return res.status(403).json({ error: 'Unauthorized access to resource' });\n}`;
        steps = [
          "Validate session context against requested resource owner ID on every backend route.",
          "Use indirect, cryptographically random GUIDs/UUIDs instead of sequential integer IDs.",
          "Implement unit tests asserting cross-account data isolation."
        ];
      } else if (inputLower.includes("script") || inputLower.includes("xss") || inputLower.includes("cross-site")) {
        vulnName = "Cross-Site Scripting (XSS)";
        severity = "Medium";
        cvss = "6.1";
        cwe = "CWE-79: Cross-site Scripting";
        impact = "Allows attackers to execute malicious JavaScript in victims' browsers, stealing session cookies or impersonating legitimate users.";
        code = `<!-- Secure React/DOM Context Encoding -->\n<div>{DOMPurify.sanitize(userInput)}</div>\n<!-- Enforce Content Security Policy -->\nHeader set Content-Security-Policy "default-src 'self'; script-src 'self';"`;
        steps = [
          "Apply context-aware HTML entity encoding on all reflected and stored inputs.",
          "Implement HttpOnly and SameSite flags on session cookies.",
          "Deploy strict Content Security Policy (CSP) headers."
        ];
      }

      res.json({
        success: true,
        analysis: {
          vulnerabilityName: vulnName,
          severity,
          cvssScore: cvss,
          cwe,
          threatVector: targetType || "Web API / Application Layer",
          businessImpact: impact,
          remediationCode: code,
          mitigationSteps: steps
        },
        source: "Karun's AppSec Heuristic Engine"
      });
    } catch (err) {
      console.error("Vulnerability analysis error:", err);
      res.status(500).json({ error: "Failed to analyze vulnerability." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
