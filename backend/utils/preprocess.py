import cv2
import numpy as np
from PIL import Image
import io

def preprocess_image(image_bytes):
    # Load image using PIL
    image = Image.open(io.BytesIO(image_bytes))
    image = image.convert('RGB')
    
    # Optional: OpenCV Face Detection (Mock implementation constraint)
    # For a real implementation, you'd load Haar cascade here
    # face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    # cv_img = np.array(image)
    # faces = face_cascade.detectMultiScale(cv_img, 1.1, 4)
    # if len(faces) == 0:
    #     raise Exception("No face detected. Please use a clear facial photo.")
    
    # Resize and normalize for MobileNetV2
    image = image.resize((224, 224))
    img_array = np.array(image, dtype=np.float32)
    img_array = img_array / 255.0
    
    # Expand dims for batch size
    img_array = np.expand_dims(img_array, axis=0)
    return img_array
