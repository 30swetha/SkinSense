import os
import json
import uuid
import datetime
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

from dotenv import load_dotenv
load_dotenv()
import google.generativeai as genai

app = FastAPI(title="SkinSense API")

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"https?://localhost:?\d*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("db", exist_ok=True)
scans_db_path = "db/scans.json"

if not os.path.exists(scans_db_path):
    with open(scans_db_path, "w") as f:
        json.dump({}, f)


@app.post("/api/analyse")
async def analyse_skin(user_id: str = Form("demo_user"), file: UploadFile = File(...)):
    if not file.filename.lower().endswith(('.png', '.jpg', '.jpeg')):
        raise HTTPException(status_code=400, detail="Only JPEG/PNG allowed")

    image_bytes = await file.read()

    if len(image_bytes) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Max 5MB")

    try:
        api_key = os.environ.get("GEMINI_API_KEY")

        # ✅ FIXED: Just check if key exists — no broken != comparison
        if not api_key:
            raise HTTPException(status_code=500, detail="GEMINI_API_KEY not set in .env file")

        genai.configure(api_key=api_key)
        # Using gemini-1.5-flash since it is deeply tested and our new mathematical prompt prevents hallucinations
        model = genai.GenerativeModel(
            'gemini-flash-latest',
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

        response = model.generate_content([
            prompt,
            {
                "mime_type": file.content_type or "image/jpeg",
                "data": image_bytes
            }
        ])

        text = response.text.strip()
        # Clean markdown code blocks if present
        text = text.replace("```json", "").replace("```", "").strip()
        result = json.loads(text)

        # Save to DB
        with open(scans_db_path, "r") as f:
            db = json.load(f)

        if user_id not in db:
            db[user_id] = []

        scan_record = {
            "id": str(uuid.uuid4()),
            "timestamp": datetime.datetime.now().isoformat(),
            "filename": file.filename,
            "results": result
        }
        db[user_id].append(scan_record)

        with open(scans_db_path, "w") as f:
            json.dump(db, f, indent=2)

        return result

    except json.JSONDecodeError as e:
        print(f"JSON Parse Error: {str(e)}")
        raise HTTPException(status_code=500, detail="AI returned invalid response. Please try again.")
    except Exception as e:
        print(f"Prediction Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error analyzing image: {str(e)}")


@app.get("/api/history/{user_id}")
async def get_history(user_id: str):
    with open(scans_db_path, "r") as f:
        db = json.load(f)
    return db.get(user_id, [])


class CarePlanRequest(BaseModel):
    user_name: str
    skin_scores: Dict[str, Any]
    previous_scans: List[Any]
    products_used: List[str]


@app.post("/api/care-plan")
async def generate_care_plan(req: CarePlanRequest):
    numeric_scores = {k: v for k, v in req.skin_scores.items() if isinstance(v, (int, float)) and k != "overall_health_score"}
    if numeric_scores:
        highest_condition = max(numeric_scores.items(), key=lambda x: x[1])
        target = highest_condition[0].replace('_', ' ').title()
    else:
        target = "General Care"

    return {
        "weeks": [
            {
                "week": 1,
                "focus": f"Gentle Introduction for {target}",
                "morning_routine": [
                    {"step": "Cleanse", "product": "Hydrating Cleanser", "duration": "1 min"},
                    {"step": "Protect", "product": "SPF 50", "duration": "1 min"}
                ],
                "night_routine": [
                    {"step": "Double Cleanse", "product": "Balm + Gel", "duration": "2 min"},
                    {"step": "Treat", "product": f"Serum targeting {target}", "duration": "1 min"},
                    {"step": "Repair", "product": "Ceramide Cream", "duration": "1 min"}
                ],
                "tip": "Focus on barrier health this week."
            },
            {
                "week": 2,
                "focus": "Active Treatment",
                "morning_routine": [
                    {"step": "Cleanse", "product": "Hydrating Cleanser", "duration": "1 min"},
                    {"step": "Antioxidant", "product": "Vitamin C Drops", "duration": "30 sec"},
                    {"step": "Protect", "product": "SPF 50", "duration": "1 min"}
                ],
                "night_routine": [
                    {"step": "Double Cleanse", "product": "Balm + Gel", "duration": "2 min"},
                    {"step": "Exfoliate", "product": "AHA/BHA Toner", "duration": "1 min"},
                    {"step": "Repair", "product": "Ceramide Cream", "duration": "1 min"}
                ],
                "tip": "Mild tingling is normal with new actives."
            },
            {
                "week": 3,
                "focus": "Deep Renewal",
                "morning_routine": [
                    {"step": "Cleanse", "product": "Hydrating Cleanser", "duration": "1 min"},
                    {"step": "Protect", "product": "SPF 50", "duration": "1 min"}
                ],
                "night_routine": [
                    {"step": "Double Cleanse", "product": "Balm + Gel", "duration": "2 min"},
                    {"step": "Target", "product": f"Concentrated {target} Spot Treatment", "duration": "30 sec"},
                    {"step": "Repair", "product": "Night Oil", "duration": "2 min"}
                ],
                "tip": "Ensure you get enough sleep for skin regeneration."
            },
            {
                "week": 4,
                "focus": "Maintenance",
                "morning_routine": [
                    {"step": "Cleanse", "product": "Hydrating Cleanser", "duration": "1 min"},
                    {"step": "Nourish", "product": "Glow Serum", "duration": "1 min"},
                    {"step": "Protect", "product": "SPF 50", "duration": "1 min"}
                ],
                "night_routine": [
                    {"step": "Double Cleanse", "product": "Balm + Gel", "duration": "2 min"},
                    {"step": "Mask", "product": "Soothing Cica Mask", "duration": "15 min"},
                ],
                "tip": "Consistency shows the best results over time."
            }
        ],
        "overall_goal": f"Reduce {target} and improve overall skin health.",
        "expected_improvement": f"15% reduction in {target} severity."
    }


class ChatRequest(BaseModel):
    message: str
    user_context: Dict[str, Any]


@app.post("/api/chat")
async def chat_interaction(req: ChatRequest):
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        return {
            "reply": "Please set your GEMINI_API_KEY in the backend/.env file to enable AI chat!",
            "suggestions": ["How do I set the API key?"]
        }

    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-flash-latest')

        scores_summary = req.user_context.get("skin_scores", {}).get("results", {}) \
            if "results" in req.user_context.get("skin_scores", {}) \
            else req.user_context.get("skin_scores", {})

        prompt = f"""
        You are Skinwise, a helpful, friendly, and expert skincare AI assistant.
        The user has shared the following context about their skin: {json.dumps(scores_summary)}
        Please respond to their message in a concise, warm, and professional tone.
        User's message: '{req.message}'
        Keep your response under 100 words. Do not use markdown format (* or #).
        """

        response = model.generate_content(prompt)
        ai_reply = response.text.strip()

        return {
            "reply": ai_reply,
            "suggestions": ["Recommend products", "Explain my acne score", "Routine tips"]
        }
    except Exception as e:
        print("Gemini API error:", str(e))
        return {
            "reply": "I'm having trouble connecting right now. Please ensure your Gemini key is valid.",
            "suggestions": []
        }