import os
from dotenv import load_dotenv
load_dotenv()
import google.generativeai as genai

api_key = os.environ.get("GEMINI_API_KEY")
genai.configure(api_key=api_key)

model = genai.GenerativeModel(
    'gemini-1.5-flash',
    generation_config={"response_mime_type": "application/json"}
)

prompt = """
Analyze this facial image strictly and return a JSON object with scores representing the severity of skin conditions.

Use this EXACT scale for 'dark_circles', 'acne', and 'hyperpigmentation':
0: Zero condition present (perfectly clear).
1 to 15: Extremely mild/Normal skin (tiny pores, fine lines, or barely visible spots).
16 to 40: Moderate (clearly visible spots but not severe).
41 to 100: Severe (highly infected, extremely red, widespread breakout).

CRITICAL RULES:
1. If the skin is generally healthy, your scores MUST be between 0 and 15.
2. Do NOT hallucinate severe acne or dark circles just because you see normal skin pores or lighting shadows.
3. overall_health_score MUST be 100 minus the highest severity score. For example, if the worst condition is a 10, the health is 90.

Return ONLY a JSON block like this:
{
    "dark_circles": 0,
    "acne": 5,
    "hyperpigmentation": 2,
    "overall_health_score": 95,
    "dominant_condition": "Healthy Skin",
    "recommendations": ["Use gentle cleanser.", "Wear SPF daily.", "Stay hydrated."]
}
"""

try:
    response = model.generate_content(prompt) # Text-only for a quick check if model is loaded and working
    print("SUCCESS")
    print(response.text)
except Exception as e:
    print("ERROR:")
    print(e)
