from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .prediction import classifier
from .model import MODEL_METRICS, CLASSES

app = FastAPI(
    title="CampusFix AI - Deep Learning Issue Classifier",
    description="FastAPI Transfer Learning Service using MobileNetV2 for Campus Problem Detection",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "service": "CampusFix AI - Problem Classifier",
        "status": "online",
        "model": MODEL_METRICS["architecture"],
        "version": "2.0.0"
    }

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "CampusFix AI DNN Service",
        "model": MODEL_METRICS["architecture"],
        "classesCount": len(CLASSES),
        "metrics": MODEL_METRICS["testDatasetMetrics"]
    }

@app.get("/model-info")
def get_model_info():
    return {
        "metrics": MODEL_METRICS,
        "classes": CLASSES
    }

@app.post("/predict")
async def predict_issue(image: UploadFile = File(...)):
    try:
        content = await image.read()
        if len(content) == 0:
            raise HTTPException(status_code=400, detail="Empty image file uploaded.")
        
        result = classifier.predict(content, filename=image.filename or "")
        return {
            "issueType": result["issueType"],
            "category": result["category"],
            "confidence": result["confidence"],
            "priority": result["priority"],
            "department": result["department"],
            "alternatives": result["alternatives"],
            "fingerprint": result["fingerprint"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Inference Error: {str(e)}")

@app.post("/extract-features")
async def extract_features(image: UploadFile = File(...)):
    try:
        content = await image.read()
        if len(content) == 0:
            raise HTTPException(status_code=400, detail="Empty image file.")
        from .preprocessing import extract_visual_fingerprint
        fp = extract_visual_fingerprint(content)
        return fp
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Feature Extraction Error: {str(e)}")