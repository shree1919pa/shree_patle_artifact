import { useState } from "react";
import styles from "../../styles/AddArtifactForm.module.css";

function AddArtifactForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    era: "",
    description: "",
    imageUrl: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const categories = [
    "Sculpture",
    "Painting",
    "Pottery",
    "Jewelry",
    "Artifact",
    "Textile",
    "Coin",
    "Weapon",
    "Tool",
    "Other"
  ];

  const eras = [
    "Prehistoric",
    "Ancient",
    "Medieval",
    "Renaissance",
    "Modern",
    "Contemporary",
    "Unknown"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError("Artifact name is required");
      return false;
    }
    if (!formData.category) {
      setError("Category is required");
      return false;
    }
    if (!formData.era) {
      setError("Era is required");
      return false;
    }
    if (!formData.description.trim()) {
      setError("Description is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/admin/artifacts/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to add artifact");
      }

      // Reset form
      setFormData({
        name: "",
        category: "",
        era: "",
        description: "",
        imageUrl: ""
      });
      
      onSuccess();
    } catch (err) {
      setError(err.message || "An error occurred while adding the artifact");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Add New Artifact</h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Name */}
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Artifact Name <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter artifact name"
              className={styles.input}
              disabled={loading}
            />
          </div>

          {/* Category */}
          <div className={styles.formGroup}>
            <label htmlFor="category" className={styles.label}>
              Category <span className={styles.required}>*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={styles.select}
              disabled={loading}
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Era */}
          <div className={styles.formGroup}>
            <label htmlFor="era" className={styles.label}>
              Era <span className={styles.required}>*</span>
            </label>
            <select
              id="era"
              name="era"
              value={formData.era}
              onChange={handleChange}
              className={styles.select}
              disabled={loading}
            >
              <option value="">Select an era</option>
              {eras.map(e => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className={styles.formGroup}>
            <label htmlFor="description" className={styles.label}>
              Description <span className={styles.required}>*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter artifact description"
              className={styles.textarea}
              rows="4"
              disabled={loading}
            />
          </div>

          {/* Image URL */}
          <div className={styles.formGroup}>
            <label htmlFor="imageUrl" className={styles.label}>
              Image URL
            </label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Enter image URL (optional)"
              className={styles.input}
              disabled={loading}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className={styles.errorMessage}>
              ⚠️ {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Artifact"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddArtifactForm;
