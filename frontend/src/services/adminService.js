/**
 * Admin Service - API calls for artifact management
 */

const API_BASE_URL = "http://localhost:5000/api/admin/artifacts";

const getAuthHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`
});

const adminService = {
  /**
   * Add a single artifact
   * @param {Object} artifactData - { name, category, era, description, imageUrl }
   * @returns {Promise<Object>} - Created artifact
   */
  async addArtifact(artifactData) {
    const response = await fetch(`${API_BASE_URL}/add`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(artifactData)
    });

    if (!response.ok) {
      throw new Error("Failed to add artifact");
    }

    return response.json();
  },

  /**
   * Upload bulk artifacts from file
   * @param {File} file - JSON or CSV file
   * @returns {Promise<Object>} - Response with count of added artifacts
   */
  async uploadArtifacts(file) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: formData
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Upload failed");
    }

    return response.json();
  },

  /**
   * Fetch all artifacts
   * @returns {Promise<Array>} - List of artifacts
   */
  async getAllArtifacts() {
    const response = await fetch(API_BASE_URL, {
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to fetch artifacts");
    }

    return response.json();
  },

  /**
   * Update an artifact
   * @param {string} artifactId - Artifact ID
   * @param {Object} updateData - Updated fields
   * @returns {Promise<Object>} - Updated artifact
   */
  async updateArtifact(artifactId, updateData) {
    const response = await fetch(`${API_BASE_URL}/update/${artifactId}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(updateData)
    });

    if (!response.ok) {
      throw new Error("Failed to update artifact");
    }

    return response.json();
  },

  /**
   * Delete an artifact
   * @param {string} artifactId - Artifact ID
   * @returns {Promise<Object>} - Success response
   */
  async deleteArtifact(artifactId) {
    const response = await fetch(`${API_BASE_URL}/delete/${artifactId}`, {
      method: "DELETE",
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to delete artifact");
    }

    return response.json();
  },

  /**
   * Search artifacts by name
   * @param {string} searchTerm - Search query
   * @returns {Promise<Array>} - Matching artifacts
   */
  async searchArtifacts(searchTerm) {
    const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(searchTerm)}`, {
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Search failed");
    }

    return response.json();
  },

  /**
   * Get artifacts by category
   * @param {string} category - Category name
   * @returns {Promise<Array>} - Artifacts in category
   */
  async getArtifactsByCategory(category) {
    const response = await fetch(`${API_BASE_URL}/category/${category}`, {
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to fetch artifacts by category");
    }

    return response.json();
  },

  /**
   * Get artifacts by era
   * @param {string} era - Era name
   * @returns {Promise<Array>} - Artifacts in era
   */
  async getArtifactsByEra(era) {
    const response = await fetch(`${API_BASE_URL}/era/${era}`, {
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to fetch artifacts by era");
    }

    return response.json();
  },

  /**
   * Submit feedback about an artifact (User)
   * @param {Object} feedbackData - { artifactId, artifactName, rating, feedback, userName }
   * @returns {Promise<Object>} - Created feedback
   */
  async submitFeedback(feedbackData) {
    const response = await fetch("http://localhost:5000/api/feedback/submit", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(feedbackData)
    });

    if (!response.ok) {
      throw new Error("Failed to submit feedback");
    }

    return response.json();
  },

  /**
   * Get all feedback (Admin)
   * @returns {Promise<Array>} - List of all feedback
   */
  async getAllFeedback() {
    const response = await fetch("http://localhost:5000/api/feedback/all", {
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to fetch feedback");
    }

    return response.json();
  },

  /**
   * Get feedback for specific artifact
   * @param {string} artifactId - Artifact ID
   * @returns {Promise<Array>} - Feedback for artifact
   */
  async getFeedbackByArtifact(artifactId) {
    const response = await fetch(`http://localhost:5000/api/feedback/artifact/${artifactId}`, {
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to fetch feedback for artifact");
    }

    return response.json();
  },

  /**
   * Delete feedback (Admin)
   * @param {string} feedbackId - Feedback ID
   * @returns {Promise<Object>} - Success response
   */
  async deleteFeedback(feedbackId) {
    const response = await fetch(`http://localhost:5000/api/feedback/delete/${feedbackId}`, {
      method: "DELETE",
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error("Failed to delete feedback");
    }

    return response.json();
  }
};

export default adminService;
