import { useState } from "react";
import styles from "../../styles/ArtifactList.module.css";

function ArtifactList({ artifacts, onEdit, onDeleteSuccess }) {
  const [viewMode, setViewMode] = useState("table"); // 'table' or 'grid'
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredArtifacts = artifacts.filter(artifact =>
    artifact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artifact.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteClick = (id) => {
    setConfirmDelete(id);
  };

  const handleConfirmDelete = async (id) => {
    setDeletingId(id);
    try {
      const response = await fetch(`http://localhost:5000/api/admin/artifacts/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (!response.ok) {
        throw new Error("Failed to delete artifact");
      }

      setConfirmDelete(null);
      onDeleteSuccess();
    } catch (error) {
      alert(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header with Search and View Toggle */}
      <div className={styles.header}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search artifacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${viewMode === "table" ? styles.active : ""}`}
            onClick={() => setViewMode("table")}
            title="Table view"
          >
            📋 Table
          </button>
          <button
            className={`${styles.viewBtn} ${viewMode === "grid" ? styles.active : ""}`}
            onClick={() => setViewMode("grid")}
            title="Grid view"
          >
            🎨 Grid
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredArtifacts.length === 0 && (
        <div className={styles.emptyState}>
          <p className={styles.emptyIcon}>📭</p>
          <p className={styles.emptyText}>
            {artifacts.length === 0 ? "No artifacts yet. Add one to get started!" : "No artifacts match your search."}
          </p>
        </div>
      )}

      {/* Table View */}
      {viewMode === "table" && filteredArtifacts.length > 0 && (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Era</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredArtifacts.map(artifact => (
                <tr key={artifact._id} className={styles.tableRow}>
                  <td className={styles.nameCell}>
                    {artifact.imageUrl && (
                      <img
                        src={artifact.imageUrl}
                        alt={artifact.name}
                        className={styles.thumbnail}
                      />
                    )}
                    <span>{artifact.name}</span>
                  </td>
                  <td>{artifact.category}</td>
                  <td>{artifact.era}</td>
                  <td className={styles.descCell}>
                    {artifact.description.substring(0, 50)}...
                  </td>
                  <td className={styles.actions}>
                    <button
                      className={styles.editBtn}
                      onClick={() => onEdit(artifact)}
                      disabled={deletingId === artifact._id}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleDeleteClick(artifact._id)}
                      disabled={deletingId === artifact._id}
                    >
                      {deletingId === artifact._id ? "..." : "🗑️ Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Grid View */}
      {viewMode === "grid" && filteredArtifacts.length > 0 && (
        <div className={styles.gridContainer}>
          {filteredArtifacts.map(artifact => (
            <div key={artifact._id} className={styles.card}>
              {artifact.imageUrl && (
                <div className={styles.cardImage}>
                  <img
                    src={artifact.imageUrl}
                    alt={artifact.name}
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{artifact.name}</h3>
                <div className={styles.cardMeta}>
                  <span className={styles.badge}>{artifact.category}</span>
                  <span className={styles.badge}>{artifact.era}</span>
                </div>
                <p className={styles.cardDesc}>
                  {artifact.description.substring(0, 100)}...
                </p>
              </div>
              <div className={styles.cardActions}>
                <button
                  className={styles.editBtn}
                  onClick={() => onEdit(artifact)}
                  disabled={deletingId === artifact._id}
                >
                  ✏️ Edit
                </button>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDeleteClick(artifact._id)}
                  disabled={deletingId === artifact._id}
                >
                  {deletingId === artifact._id ? "..." : "🗑️ Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className={styles.modalOverlay}>
          <div className={styles.confirmModal}>
            <p className={styles.confirmIcon}>⚠️</p>
            <h3 className={styles.confirmTitle}>Delete Artifact?</h3>
            <p className={styles.confirmText}>
              This action cannot be undone. Are you sure you want to delete this artifact?
            </p>
            <div className={styles.confirmActions}>
              <button
                className={styles.cancelBtn}
                onClick={() => setConfirmDelete(null)}
                disabled={deletingId === confirmDelete}
              >
                Cancel
              </button>
              <button
                className={styles.confirmDeleteBtn}
                onClick={() => handleConfirmDelete(confirmDelete)}
                disabled={deletingId === confirmDelete}
              >
                {deletingId === confirmDelete ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArtifactList;
