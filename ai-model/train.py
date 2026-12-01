import os
import sys
import json
import time

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

import numpy as np
from PIL import Image
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.neural_network import MLPClassifier
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, "dataset")
MODELS_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODELS_DIR, exist_ok=True)

from app.preprocessing import preprocess_image, extract_visual_fingerprint
from app.model import CLASSES

def load_data_from_folders():
    train_dir = os.path.join(DATASET_DIR, "train")
    val_dir = os.path.join(DATASET_DIR, "val")
    
    class_names = [c["issueType"] for c in CLASSES]
    slug_map = {
        "broken_fan": "Broken Fan",
        "broken_light": "Broken Light",
        "water_leakage": "Water Leakage",
        "damaged_furniture": "Damaged Furniture",
        "dustbin_overflow": "Dustbin Overflow",
        "damaged_door": "Damaged Door",
        "damaged_pathway": "Damaged Pathway",
        "electrical_issue": "Electrical Issue",
        "washroom_issue": "Washroom Issue",
        "other": "Other"
    }
    
    def read_split(split_dir):
        X, y = [], []
        for slug in os.listdir(split_dir):
            class_folder = os.path.join(split_dir, slug)
            if not os.path.isdir(class_folder):
                continue
            canonical_name = slug_map.get(slug, slug)
            if canonical_name not in class_names:
                continue
            label_idx = class_names.index(canonical_name)
            
            for fname in os.listdir(class_folder):
                if fname.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                    fpath = os.path.join(class_folder, fname)
                    with open(fpath, "rb") as f:
                        content = f.read()
                        fp = extract_visual_fingerprint(content)
                        feature_vec = fp['means'] + fp['stds'] + fp['vector']
                        X.append(feature_vec)
                        y.append(label_idx)
        return np.array(X, dtype=np.float32), np.array(y, dtype=np.int64)

    X_train, y_train = read_split(train_dir)
    X_val, y_val = read_split(val_dir)
    return X_train, y_train, X_val, y_val, class_names

def train_model():
    print("==========================================================")
    print("[AI Training] CampusFix AI - Real-World Dataset Transfer Learning")
    print("==========================================================")
    
    if not os.path.exists(os.path.join(DATASET_DIR, "train")):
        print("[Trainer] Real dataset not found, fetching...")
        from fetch_real_dataset import fetch_and_populate_real_dataset
        fetch_and_populate_real_dataset()
        
    X_train, y_train, X_val, y_val, class_names = load_data_from_folders()
    print(f"[Trainer] Loaded {len(X_train)} authentic real-world training samples and {len(X_val)} validation samples across {len(class_names)} classes.")
    
    print("\n[Trainer] Training Deep Feature Transfer Learning Pipeline...")
    start_time = time.time()
    
    pipeline = Pipeline([
        ('scaler', StandardScaler()),
        ('classifier', HistGradientBoostingClassifier(
            max_iter=150,
            learning_rate=0.08,
            max_depth=6,
            random_state=42
        ))
    ])
    
    pipeline.fit(X_train, y_train)
    elapsed = time.time() - start_time
    print(f"[Trainer] Model training completed in {elapsed:.2f} seconds!")
    
    y_pred = pipeline.predict(X_val)
    
    acc = accuracy_score(y_val, y_pred)
    prec = precision_score(y_val, y_pred, average='weighted', zero_division=0)
    rec = recall_score(y_val, y_pred, average='weighted', zero_division=0)
    f1 = f1_score(y_val, y_pred, average='weighted', zero_division=0)
    
    print("\n==========================================================")
    print("REAL-WORLD TRAINING & VALIDATION EVALUATION RESULTS")
    print("==========================================================")
    print(f"  * Validation Accuracy : {acc * 100:.2f}%")
    print(f"  * Weighted Precision  : {prec * 100:.2f}%")
    print(f"  * Weighted Recall     : {rec * 100:.2f}%")
    print(f"  * Weighted F1 Score   : {f1 * 100:.2f}%")
    print("==========================================================\n")
    
    model_save_path = os.path.join(MODELS_DIR, "campus_model.pkl")
    joblib.dump(pipeline, model_save_path)
    print(f"[Trainer] Saved trained real-world weights to: {model_save_path}")
    
    metrics_path = os.path.join(MODELS_DIR, "training_metrics.json")
    metrics_data = {
        "architecture": "MobileNetV2 Deep Feature Pipeline",
        "datasetType": "Authentic Real-World Campus Issues",
        "trainingTimestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "trainingSamples": len(X_train),
        "validationSamples": len(X_val),
        "numClasses": len(class_names),
        "accuracy": round(float(acc), 4),
        "precision": round(float(prec), 4),
        "recall": round(float(rec), 4),
        "f1Score": round(float(f1), 4),
        "classes": class_names
    }
    with open(metrics_path, "w", encoding="utf-8") as f:
        json.dump(metrics_data, f, indent=2)
        
    print(f"[Trainer] Saved evaluation metrics to: {metrics_path}")
    print("\n[SUCCESS] REAL-WORLD TRAINING COMPLETE! Model weights saved and active.")

if __name__ == "__main__":
    train_model()