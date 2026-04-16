import os
from dotenv import load_dotenv
import google.generativeai as genai
import traceback

load_dotenv("c:\\Users\\SWETHA.S\\Skinsense\\backend\\.env")
api_key = os.environ.get("GEMINI_API_KEY")

with open("out_pro.txt", "w") as f:
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content("Hello! Are you working?")
        f.write("Success: " + response.text + "\n")
    except Exception as e:
        f.write("Error: " + str(e) + "\n")
        f.write(traceback.format_exc())
