from pathlib import Path
import pickle

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import pandas as pd


# --------------------------------------------------
# Create FastAPI application
# --------------------------------------------------

app = FastAPI(
    title="AI Placement Prediction API",
    description="Backend API for AI-based student placement prediction",
    version="1.0.0"
)


# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# --------------------------------------------------
# Load ML model
# --------------------------------------------------

MODEL_PATH = "placement_model.pkl"

try:

    with open(Path(__file__).resolve().parent / MODEL_PATH, "rb") as file:

        model = pickle.load(file)

    print("ML model loaded successfully.")

except Exception as error:

    print("Error loading ML model:", error)

    model = None


# --------------------------------------------------
# Request Model
# --------------------------------------------------

class PredictionRequest(BaseModel):

    CGPA: float = Field(
        ...,
        ge=0,
        le=10
    )

    AptitudeScore: float = Field(
        ...,
        ge=0,
        le=100
    )

    CommunicationSkills: float = Field(
        ...,
        ge=0,
        le=100
    )

    Internship: int = Field(
        ...,
        ge=0,
        le=1
    )

    Projects: int = Field(
        ...,
        ge=0,
        le=20
    )


# --------------------------------------------------
# Root endpoint
# --------------------------------------------------

@app.get("/")
def home():

    return {
        "message": "AI Placement Prediction API is running",
        "status": "success"
    }


# --------------------------------------------------
# Health check
# --------------------------------------------------

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "model_loaded": model is not None
    }


# --------------------------------------------------
# Prediction endpoint
# --------------------------------------------------

@app.post("/api/predict")
def predict_placement(data: PredictionRequest):

    if model is None:

        raise HTTPException(
            status_code=500,
            detail="ML model is not loaded"
        )


    try:

        # --------------------------------------------------
        # IMPORTANT:
        # Feature order must match model training order
        # --------------------------------------------------

        features = pd.DataFrame([{
            "CGPA": data.CGPA,
            "AptitudeScore": data.AptitudeScore,
            "CommunicationSkills": data.CommunicationSkills,
            "Internship": data.Internship,
            "Projects": data.Projects,
        }])


        # --------------------------------------------------
        # Prediction
        # --------------------------------------------------

        prediction = model.predict(features)[0]


        # --------------------------------------------------
        # Probability
        # --------------------------------------------------

        classes = [int(label) for label in model.classes_]
        placed_class_index = classes.index(1)
        probabilities = model.predict_proba(features)[0]

        placement_probability = float(
            probabilities[placed_class_index] * 100
        )


        # --------------------------------------------------
        # Result
        # --------------------------------------------------

        result = (
            "Placed"
            if prediction == 1
            else "Not Placed"
        )


        return {

            "success": True,

            "prediction": int(prediction),

            "result": result,

            "probability": round(
                placement_probability,
                2
            ),

            "input": {

                "CGPA": data.CGPA,

                "AptitudeScore": data.AptitudeScore,

                "CommunicationSkills":
                    data.CommunicationSkills,

                "Internship":
                    data.Internship,

                "Projects":
                    data.Projects
            }
        }


    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )