import os
from dotenv import load_dotenv
import google.generativeai as genai
import traceback

load_dotenv("c:\\Users\\SWETHA.S\\Skinsense\\backend\\.env")
api_key = os.environ.get("GEMINI_API_KEY")

with open("out.txt", "w") as f:
    try:
        f.write(f"Key loaded: {api_key[:5]}...{api_key[-5:]}\n" if api_key else "No key found\n")
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content("Hello! Are you working?")
        f.write("Success: " + response.text + "\n")
    except Exception as e:
        f.write("Error: " + str(e) + "\n")
        f.write(traceback.format_exc())
