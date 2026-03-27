from flask import Flask, request, jsonify
import cv2
import numpy as np
from PIL import Image

app = Flask(__name__)

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image received"}), 400

    file = request.files["image"]
    img = Image.open(file.stream).convert("RGB")
    img = np.array(img)

    # Convert to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)

    # Simple AI logic (placeholder)
    mean_pixel = gray.mean()

    if mean_pixel < 100:
        artifact = "Ancient Coin"
    else:
        artifact = "Stone Sculpture"

    return jsonify({
        "predicted_artifact": artifact,
        "confidence": round(abs(128 - mean_pixel) / 128, 2)
    })

if __name__ == "__main__":
    app.run(port=8000, debug=True)
