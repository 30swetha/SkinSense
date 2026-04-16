# SkinSense AI Skincare Platform

A premium full-stack AI-powered skin analysis and e-commerce platform built with React, Vite, TailwindCSS, Framer Motion, and FastAPI.

## Features
- **AI Face Scanning**: Upload or use webcam to scan your face.
- **Computer Vision Model**: MobileNetV2 backend built with TensorFlow to detect Acne, Dark Circles, and Hyperpigmentation.
- **Beauty Passport Dashboard**: Tracks your skin history over time with Recharts.
- **AI Care Plan Generator**: Generates a 4-week personalized routine based on your skin condition.
- **Antigravity Glassmorphism UI**: Beautiful, fully responsive UI with complex CSS animations and floating layout.
- **E-commerce**: Product recommendations, Cart, Checkout, and Wishlist context.

## How to Run

### 1. Start the Backend (FastAPI + AI Model)
Open a terminal in the `backend` directory:
```bash
cd backend
pip install -r requirements.txt

# (Optional) Train the model - generates synthetic data and saves weights to model/model_weights.h5
python model/train.py

# Start the API server
uvicorn main:app --reload --port 8000
```
*Note: If `train.py` is not run, the backend will gracefully fallback to random predictions, and if the backend is not started at all, the React app will gracefully fallback to local mock data.*

### 2. Start the Frontend (React + Vite)
Open a new terminal in the `skinsense` directory:
```bash
cd skinsense
npm install
npm run dev
```

### 3. Demo Walkthrough
1. Go to `http://localhost:5173`
2. **Register/Login** to track your data.
3. Click "Seed Demo Data (Dev)" on the Dashboard sidebar to populate history charts visually.
4. Go to **Analysis**, upload a face photo or use the webcam, and wait for the AI summary.
5. Save the results to your **Beauty Passport**.
6. View your charts in the **Dashboard**.
7. Go to **Care Plan** and generate your AI timeline.
8. Go to **Products** to browse items and check out.


*HERE IS MY DEMO VEDIO OF THIS PROJECT* 

https://youtu.be/88PAfw0gQvo


