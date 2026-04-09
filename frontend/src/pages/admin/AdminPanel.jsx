import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import AddArtifactForm from "../../components/admin/AddArtifactForm";
import BulkUpload from "../../components/admin/BulkUpload";
import ArtifactList from "../../components/admin/ArtifactList";
import UpdateModal from "../../components/admin/UpdateModal";
import FeedbackDisplay from "../../components/admin/FeedbackDisplay";
import Toast from "../../components/admin/Toast";
import styles from "../../styles/AdminPanel.module.css";

function AdminPanel() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("add");
  const [artifacts, setArtifacts] = useState([]);
  const [editingArtifact, setEditingArtifact] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Fetch all artifacts
  const fetchArtifacts = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/admin/artifacts", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      const data = await response.json();
      setArtifacts(data);
    } catch (error) {
      showToast("Failed to fetch artifacts", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtifacts();
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddSuccess = () => {
    showToast("Artifact added successfully!", "success");
    fetchArtifacts();
  };

  const handleUploadSuccess = () => {
    showToast("Artifacts uploaded successfully!", "success");
    fetchArtifacts();
    setActiveTab("manage");
  };

  const handleEditArtifact = (artifact) => {
    setEditingArtifact(artifact);
    setShowUpdateModal(true);
  };

  const handleUpdateSuccess = () => {
    showToast("Artifact updated successfully!", "success");
    setShowUpdateModal(false);
    setEditingArtifact(null);
    fetchArtifacts();
  };

  const handleDeleteSuccess = () => {
    showToast("Artifact deleted successfully!", "success");
    fetchArtifacts();
  };

  return (
    <div className={styles.adminPanel}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Museum Admin Panel</h1>
        <p className={styles.subtitle}>Manage your artifact collection</p>
      </div>

      {/* Tab Navigation */}
      <div className={styles.tabContainer}>
        <button
          className={`${styles.tab} ${activeTab === "add" ? styles.active : ""}`}
          onClick={() => setActiveTab("add")}
        >
          <span className={styles.tabIcon}>➕</span> Add Artifact
        </button>
        <button
          className={`${styles.tab} ${activeTab === "upload" ? styles.active : ""}`}
          onClick={() => setActiveTab("upload")}
        >
          <span className={styles.tabIcon}>📤</span> Bulk Upload
        </button>
        <button
          className={`${styles.tab} ${activeTab === "manage" ? styles.active : ""}`}
          onClick={() => setActiveTab("manage")}
        >
          <span className={styles.tabIcon}>📋</span> Manage Artifacts
        </button>
        <button
          className={`${styles.tab} ${activeTab === "feedback" ? styles.active : ""}`}
          onClick={() => setActiveTab("feedback")}
        >
          <span className={styles.tabIcon}>⭐</span> Feedback & Ratings
        </button>
      </div>

      {/* Tab Content */}
      <div className={styles.content}>
        {activeTab === "add" && (
          <div className={styles.tabContent}>
            <AddArtifactForm onSuccess={handleAddSuccess} />
          </div>
        )}

        {activeTab === "upload" && (
          <div className={styles.tabContent}>
            <BulkUpload onSuccess={handleUploadSuccess} />
          </div>
        )}

        {activeTab === "manage" && (
          <div className={styles.tabContent}>
            {loading ? (
              <div className={styles.spinner}>Loading artifacts...</div>
            ) : (
              <ArtifactList
                artifacts={artifacts}
                onEdit={handleEditArtifact}
                onDeleteSuccess={handleDeleteSuccess}
              />
            )}
          </div>
        )}

        {activeTab === "feedback" && (
          <div className={styles.tabContent}>
            <FeedbackDisplay />
          </div>
        )}
      </div>

      {/* Update Modal */}
      {showUpdateModal && editingArtifact && (
        <UpdateModal
          artifact={editingArtifact}
          onClose={() => setShowUpdateModal(false)}
          onSuccess={handleUpdateSuccess}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default AdminPanel;
