import os
from dotenv import load_dotenv #This module is used to load environment variables from a .env file, allowing us to securely manage sensitive information like API keys without hardcoding them in the codebase.
from google import genai


load_dotenv()


def build_security_prompt( #This function constructs a prompt for the AI model based on the scan results. It includes the scan type, risk score, risk level, reasons for the score, and the user input (if applicable). The prompt is designed to instruct the AI to generate a clear and concise report for the user, explaining the security implications of the scan results and providing recommendations.
    scan_type: str,
    risk_score: int,
    risk_level: str,
    reasons: list,
    input_text: str | None = None,
) -> str:
    safe_input = input_text if input_text else "Not provided for security/privacy reasons." # For password scans, we do not include the actual password in the prompt for security reasons. Instead, we provide a generic message indicating that the input is not shown.

    reasons_text = "\n".join([f"- {reason}" for reason in reasons])

    return f"""
You are a cybersecurity assistant.

Analyze the following security scan result and write a clear, short report for a normal user.

Scan Type: {scan_type}
Risk Score: {risk_score}/100
Risk Level: {risk_level}

User Input:
{safe_input}

Detected Reasons:
{reasons_text}

Write the report with these sections:
1. Summary
2. Why this may be risky
3. Recommended action

Rules:
- Keep the explanation simple.
- Do not exaggerate beyond the provided evidence.
- Do not claim the URL/message is definitely malicious unless the risk level is HIGH.
- Use professional cybersecurity language but make it understandable.
"""


def generate_ai_report( #This function takes the scan results and generates an AI report using the Gemini API. If the API key is not available or if there is an error during the API call, it falls back to generating a simple report based on the scan results without AI analysis. This ensures that users still receive useful information even if the AI service is unavailable.
    scan_type: str,
    risk_score: int,
    risk_level: str,
    reasons: list,
    input_text: str | None = None,
) -> str:
    api_key = os.getenv("GEMINI_API_KEY") #This retrieves the Gemini API key from the environment variables. If the API key is not set, we will generate a fallback report instead of calling the AI model. This allows the application to function even if the AI service is unavailable or if the API key is not configured, ensuring that users still receive useful information based on the scan results.

    if not api_key: #If the API key is not available, we cannot call the AI model, so we generate a fallback report based on the scan results. This ensures that users still receive a report with the available information, even if the AI analysis cannot be performed.
        return generate_fallback_report(scan_type, risk_score, risk_level, reasons)

    prompt = build_security_prompt(
        scan_type=scan_type,
        risk_score=risk_score,
        risk_level=risk_level,
        reasons=reasons,
        input_text=input_text,
    )

    try:
        client = genai.Client(api_key=api_key) #This initializes the Gemini API client using the provided API key. We will use this client to send the constructed prompt to the AI model and receive the generated report. If there is an issue with the API key or if the API call fails, we will catch the exception and generate a fallback report instead.

        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=prompt,
        )

        return response.text #This returns the generated report text from the AI model. The response from the Gemini API contains the generated content based on the prompt we provided, which includes the scan results and analysis. If the API call is successful, we return this generated report to be stored in the database and potentially displayed to the user. If there is an error during this process, we will catch it and return a fallback report instead.

    except Exception as error:
        return (
            f"AI report generation failed. Error: {type(error).__name__}: {error}. "
            "Fallback report: "
            + generate_fallback_report(scan_type, risk_score, risk_level, reasons)
        )


def generate_fallback_report(
    scan_type: str,
    risk_score: int,
    risk_level: str,
    reasons: list,
) -> str:
    reasons_text = " ".join(reasons)

    return (
        f"This {scan_type.lower()} scan was classified as {risk_level} risk "
        f"with a score of {risk_score}/100. "
        f"The main detected indicators were: {reasons_text} "
        "The user should review the result carefully and avoid interacting with suspicious content."
    )