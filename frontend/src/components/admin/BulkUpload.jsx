import { useState } from "react";
import styles from "../../styles/BulkUpload.module.css";

function BulkUpload({ onSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const fileType = selectedFile.name.split(".").pop().toLowerCase();
      if (!["json", "csv"].includes(fileType)) {
        setError("Please upload a JSON or CSV file");
        setFile(null);
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        setError("File size must be less than 5MB");
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError("");
      setUploadProgress(0);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first");
      return;
    }

    setLoading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + Math.random() * 30, 90));
      }, 500);

      const response = await fetch("http://localhost:5000/api/admin/artifacts/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: formData
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Upload failed");
      }

      const result = await response.json();
      
      // Reset state
      setFile(null);
      setUploadProgress(0);
      document.querySelector('input[type="file"]').value = "";
      
      onSuccess();
    } catch (err) {
      setError(err.message || "An error occurred while uploading");
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Bulk Upload Artifacts</h2>
        <p className={styles.subtitle}>Upload multiple artifacts via JSON or CSV file</p>

        {/* File Format Information */}
        <div className={styles.infoBox}>
          <h3 className={styles.infoTitle}>File Format Guidelines</h3>
          <div className={styles.formatGuide}>
            <div className={styles.format}>
              <strong>JSON Format:</strong>
              <pre className={styles.codeBlock}>{`[
  {
    "name": "Ancient Vase",
    "category": "Pottery",
    "era": "Ancient",
    "description": "Beautiful ceramic vase",
    "imageUrl": "https://example.com/image.jpg"
  }
]`}</pre>
            </div>
            <div className={styles.format}>
              <strong>CSV Format:</strong>
              <pre className={styles.codeBlock}>{`name,category,era,description,imageUrl
Ancient Vase,Pottery,Ancient,Beautiful ceramic vase,https://example.com/image.jpg`}</pre>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <div className={styles.uploadArea}>
          <div className={styles.uploadBox}>
            <span className={styles.uploadIcon}>📁</span>
            <p className={styles.uploadText}>Select a file or drag and drop</p>
            <input
              type="file"
              accept=".json,.csv"
              onChange={handleFileChange}
              className={styles.fileInput}
              disabled={loading}
            />
          </div>

          {file && (
            <div className={styles.fileSelected}>
              <p className={styles.fileName}>
                📄 {file.name} ({(file.size / 1024).toFixed(2)} KB)
              </p>
            </div>
          )}

          {/* Progress Bar */}
          {uploadProgress > 0 && (
            <div className={styles.progressContainer}>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className={styles.progressText}>{Math.round(uploadProgress)}%</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className={styles.errorMessage}>
              ⚠️ {error}
            </div>
          )}

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            className={styles.uploadBtn}
            disabled={!file || loading}
          >
            {loading ? "Uploading..." : "Upload File"}
          </button>
        </div>

        {/* Tips */}
        <div className={styles.tips}>
          <h4 className={styles.tipsTitle}>💡 Tips:</h4>
          <ul className={styles.tipsList}>
            <li>Supported formats: JSON and CSV</li>
            <li>Maximum file size: 5MB</li>
            <li>All fields are required</li>
            <li>Duplicate artifacts will be skipped</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default BulkUpload;
