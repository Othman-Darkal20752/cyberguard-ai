#2. The security_analyzer.py file
# This is currently the most important file, as it contains the security analysis logic.
from urllib.parse import urlparse
import re


SUSPICIOUS_URL_KEYWORDS = [
    "login", "verify", "secure", "update", "bank",
    "password", "account", "confirm", "free", "gift"
]

PHISHING_KEYWORDS = [
    "urgent", "verify your account", "password expired",
    "click here", "account suspended", "login immediately",
    "confirm your identity", "limited time", "bank account",
    "security alert", "unusual activity"
]


def calculate_risk_level(score: int) -> str: #This function takes the risk rating and returns it as a classification.

    if score >= 60:                       #0-29 → LOW
        return "HIGH"                     #30-59 → MEDIUM
    elif score >= 30:                     #60-100 → HIGH
        return "MEDIUM"
    return "LOW"


def analyze_url(url: str) -> dict: #This function analyzes the URL and returns a risk score, risk level, reasons, and summary.
    score = 0
    reasons = []

    parsed = urlparse(url)

    if not parsed.scheme:
        url = "http://" + url
        parsed = urlparse(url)

    if parsed.scheme != "https":
        score += 25
        reasons.append("The URL does not use HTTPS.")

    if len(url) > 80:
        score += 15
        reasons.append("The URL is unusually long.")

    if "@" in url:
        score += 25
        reasons.append("The URL contains '@', which may hide the real destination.")

    if "-" in parsed.netloc:
        score += 10
        reasons.append("The domain contains hyphens, which can be suspicious.")

    if re.search(r"\d+\.\d+\.\d+\.\d+", url):
        score += 25
        reasons.append("The URL uses an IP address instead of a domain name.")

    for keyword in SUSPICIOUS_URL_KEYWORDS:
        if keyword in url.lower():
            score += 10
            reasons.append(f"The URL contains suspicious keyword: {keyword}")

    score = min(score, 100)
    risk_level = calculate_risk_level(score)

    summary = f"This URL has a {risk_level} risk level with a score of {score}/100."

    return {
        "risk_score": score,
        "risk_level": risk_level,
        "reasons": reasons,
        "summary": summary,
    }


def check_password_strength(password: str) -> dict: #This function checks the password strength and returns a risk score, risk level, reasons, and summary.
    strength_score = 0
    reasons = []

    if len(password) >= 12:
        strength_score += 25
    elif len(password) >= 8:
        strength_score += 15
    else:
        reasons.append("Password is shorter than 8 characters.")

    if any(c.isupper() for c in password):
        strength_score += 20
    else:
        reasons.append("Password does not contain uppercase letters.")

    if any(c.islower() for c in password):
        strength_score += 20
    else:
        reasons.append("Password does not contain lowercase letters.")

    if any(c.isdigit() for c in password):
        strength_score += 20
    else:
        reasons.append("Password does not contain numbers.")

    if any(c in "!@#$%^&*()-_=+[]{};:,.<>?/" for c in password):
        strength_score += 15
    else:
        reasons.append("Password does not contain special characters.")

    common_passwords = ["password", "123456", "qwerty", "admin", "welcome"]

    if password.lower() in common_passwords:
        strength_score = 0
        reasons.append("Password is commonly used and easy to guess.")

    risk_score = 100 - min(strength_score, 100)
    risk_level = calculate_risk_level(risk_score)

    summary = f"This password has a {risk_level} risk level with a risk score of {risk_score}/100."

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "reasons": reasons,
        "summary": summary,
    }


def analyze_text_phishing(text: str) -> dict: #This function analyzes the text/email for phishing indicators and returns a risk score, risk level, reasons, and summary.
    score = 0
    reasons = []
    lower_text = text.lower()

    for keyword in PHISHING_KEYWORDS:
        if keyword in lower_text:
            score += 12
            reasons.append(f"The message contains phishing indicator: {keyword}")

    urls = re.findall(r"https?://\S+|www\.\S+", text)

    if urls:
        score += 20
        reasons.append("The message contains one or more links.")

    if "!" in text:
        score += 5
        reasons.append("The message uses urgent punctuation.")

    if re.search(r"\b(password|credit card|otp|pin|ssn)\b", lower_text):
        score += 25
        reasons.append("The message asks for sensitive information.")

    score = min(score, 100)
    risk_level = calculate_risk_level(score)

    summary = f"This text/email has a {risk_level} phishing risk with a score of {score}/100."

    return {
        "risk_score": score,
        "risk_level": risk_level,
        "reasons": reasons,
        "summary": summary,
    }

# The security_analyzer.py file contains the core logic for analyzing URLs, passwords, and text for potential security risks. Each function calculates a risk score based on various heuristics and returns a risk level, reasons for the score, and a summary. This allows us to provide users with actionable insights into the security of their inputs.
# The function doesn't rely directly on AI at this stage; instead, it uses simple security rules. Each rule adds a risk score. Finally, we calculate a score and classify the link as LOW, MEDIUM, or HIGH.