import { useState } from "react";
import styles from "../../styles/UpdateModal.module.css";

function UpdateModal({ artifact, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: artifact.name,
    category: artifact.category,
    era: artifact.era,
    description: artifact.description,
    imageUrl: artifact.imageUrl || ""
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
      const response = await fetch(`http://localhost:5000/api/admin/artifacts/update/${artifact._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to update artifact");
      }

      onSuccess();
    } catch (err) {
      setError(err.message || "An error occurred while updating the artifact");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Update Artifact</h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            disabled={loading}
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Form */}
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
              className={styles.input}
              disabled={loading}
            />
          </div>

          {/* Category */}
          <div className={styles.formRow}>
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
                {eras.map(e => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </select>
            </div>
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

          {/* Actions */}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateModal;
