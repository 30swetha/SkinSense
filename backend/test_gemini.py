import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv("c:\\Users\\SWETHA.S\\Skinsense\\backend\\.env")
api_key = os.environ.get("GEMINI_API_KEY")

try:
    print(f"Key loaded: {api_key[:5]}...{api_key[-5:]}" if api_key else "No key found")
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("Hello! Are you working?")
    print("Success:", response.text)
except Exception as e:
    import traceback
    traceback.print_exc()
