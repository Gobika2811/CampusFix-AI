import os
import sys
import json
import time

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

import numpy as np
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.preprocessing.image import ImageDataGenerator

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, "dataset")
MODELS_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODELS_DIR, exist_ok=True)

def train_mobilenet():
    print("==========================================================")
    print("[TensorFlow/Keras] MobileNetV2 Transfer Learning Pipeline")
    print("==========================================================")
    
    IMG_SIZE = (224, 224)
    BATCH_SIZE = 16
    NUM_CLASSES = 10
    
    train_dir = os.path.join(DATASET_DIR, "train")
    val_dir = os.path.join(DATASET_DIR, "val")
    
    if not os.path.exists(train_dir):
        print("[Dataset] Building training samples...")
        from dataset_builder import build_dataset
        build_dataset()
        
    train_datagen = ImageDataGenerator(
        rescale=1.0 / 255.0,
        rotation_range=20,
        width_shift_range=0.1,
        height_shift_range=0.1,
        shear_range=0.1,
        zoom_range=0.1,
        horizontal_flip=True,
        fill_mode='nearest'
    )
    
    val_datagen = ImageDataGenerator(rescale=1.0 / 255.0)
    
    train_generator = train_datagen.flow_from_directory(
        train_dir,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )
    
    val_generator = val_datagen.flow_from_directory(
        val_dir,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )
    
    print("\n[Model] Loading MobileNetV2 Base with ImageNet Pre-trained weights...")
    base_model = MobileNetV2(
        input_shape=(224, 224, 3),
        include_top=False,
        weights='imagenet'
    )
    base_model.trainable = False
    
    # Custom Transfer Learning Top Head
    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dense(128, activation='relu')(x)
    x = Dropout(0.3)(x)
    predictions = Dense(NUM_CLASSES, activation='softmax')(x)
    
    model = Model(inputs=base_model.input, outputs=predictions)
    
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss='categorical_crossentropy',
        metrics=['accuracy', tf.keras.metrics.Precision(name='precision'), tf.keras.metrics.Recall(name='recall')]
    )
    
    print("\n[Training] Fine-tuning Transfer Learning Head (Epochs: 5)...")
    history = model.fit(
        train_generator,
        epochs=5,
        validation_data=val_generator,
        verbose=1
    )
    
    # Save Model
    model_save_path = os.path.join(MODELS_DIR, "mobilenet_campusfix.keras")
    model.save(model_save_path)
    print(f"\n[Saved] Keras MobileNetV2 model saved to: {model_save_path}")
    
    val_acc = float(history.history['val_accuracy'][-1])
    val_prec = float(history.history['val_precision'][-1])
    val_rec = float(history.history['val_recall'][-1])
    
    print("\n==========================================================")
    print("MOBILENETV2 EVALUATION BENCHMARK")
    print("==========================================================")
    print(f"  * Validation Accuracy : {val_acc * 100:.2f}%")
    print(f"  * Validation Precision: {val_prec * 100:.2f}%")
    print(f"  * Validation Recall   : {val_rec * 100:.2f}%")
    print("==========================================================")

if __name__ == "__main__":
    train_mobilenet()