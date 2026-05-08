export function normalizeLevel(level) {
  return String(level || "LOW").toUpperCase();
}

export function riskTone(level) {
  const normalized = normalizeLevel(level);

  if (normalized === "HIGH") {
    return {
      text: "text-red-300",
      bg: "bg-red-500/10",
      border: "border-red-500/30",
      accent: "bg-red-400",
      glow: "shadow-red-500/10",
      label: "HIGH",
    };
  }

  if (normalized === "MEDIUM") {
    return {
      text: "text-amber-300",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      accent: "bg-amber-400",
      glow: "shadow-amber-500/10",
      label: "MEDIUM",
    };
  }

  return {
    text: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    accent: "bg-emerald-400",
    glow: "shadow-emerald-500/10",
    label: normalized || "LOW",
  };
}

export function getRecommendedAction(level, scanType = "SCAN") {
  const normalized = normalizeLevel(level);
  const type = String(scanType || "SCAN").toUpperCase();

  if (normalized === "HIGH") {
    if (type === "PASSWORD") {
      return "Change this password immediately and use a longer password with mixed character types. Enable MFA where possible.";
    }
    return "Treat this as unsafe. Do not click links, enter credentials, download files, or reply with sensitive information.";
  }

  if (normalized === "MEDIUM") {
    if (type === "PASSWORD") {
      return "Improve this password before using it on important accounts. Add length, symbols, numbers, and mixed case.";
    }
    return "Review the indicators carefully and verify the source through an official channel before interacting.";
  }

  if (type === "PASSWORD") {
    return "Password appears stronger, but keep it unique and avoid reusing it across services.";
  }

  return "Result appears safer, but always verify the sender, domain, and destination before entering credentials.";
}

export function previewInput(scan) {
  if (!scan) return "";
  if (String(scan.scan_type).toUpperCase() === "PASSWORD") return "Hidden for privacy";
  return scan.input_text || "No input stored";
}

export function truncateText(value, length = 72) {
  const text = String(value || "");
  if (text.length <= length) return text;
  return `${text.slice(0, length)}...`;
}

export function formatDate(value) {
  if (!value) return "Unknown time";
  return new Date(value).toLocaleString();
}

export function safeStats(stats) {
  return {
    total_scans: stats?.total_scans || 0,
    risk_levels: {
      high: stats?.risk_levels?.high || 0,
      medium: stats?.risk_levels?.medium || 0,
      low: stats?.risk_levels?.low || 0,
    },
    scan_types: {
      url: stats?.scan_types?.url || 0,
      text: stats?.scan_types?.text || 0,
      password: stats?.scan_types?.password || 0,
    },
  };
}

export function passwordChecklist(password) {
  const common = ["password", "123456", "12345678", "qwerty", "admin", "letmein"];

  return [
    { label: "12+ Characters", passed: password.length >= 12 },
    { label: "Lowercase Letter", passed: /[a-z]/.test(password) },
    { label: "Special Character", passed: /[^A-Za-z0-9]/.test(password) },
    { label: "Uppercase Letter", passed: /[A-Z]/.test(password) },
    { label: "Number", passed: /\d/.test(password) },
    { label: "Not Common", passed: !common.includes(password.toLowerCase()) && password.length > 0 },
  ];
}

export function passwordStrength(password) {
  const checks = passwordChecklist(password);
  const passed = checks.filter((item) => item.passed).length;
  const score = password ? Math.round((passed / checks.length) * 100) : 0;

  if (score >= 80) return { score, label: "Strong", level: "LOW" };
  if (score >= 45) return { score, label: "Moderate", level: "MEDIUM" };
  return { score, label: password ? "Weak" : "No Input", level: "HIGH" };
}
