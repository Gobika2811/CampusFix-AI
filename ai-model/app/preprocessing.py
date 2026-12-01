import io
import numpy as np
from PIL import Image

def preprocess_image(image_bytes: bytes, target_size=(224, 224)) -> np.ndarray:
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    image = image.resize(target_size, Image.Resampling.BILINEAR)
    img_array = np.array(image, dtype=np.float32) / 255.0
    return img_array

def extract_visual_fingerprint(image_bytes: bytes) -> dict:
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB').resize((64, 64))
    arr = np.array(image, dtype=np.float32)
    means = arr.mean(axis=(0, 1)).tolist()
    stds = arr.std(axis=(0, 1)).tolist()
    hist_r, _ = np.histogram(arr[:, :, 0], bins=8, range=(0, 256), density=True)
    hist_g, _ = np.histogram(arr[:, :, 1], bins=8, range=(0, 256), density=True)
    hist_b, _ = np.histogram(arr[:, :, 2], bins=8, range=(0, 256), density=True)
    feature_vector = np.concatenate([hist_r, hist_g, hist_b]).tolist()
    return {'means': means, 'stds': stds, 'vector': feature_vector}