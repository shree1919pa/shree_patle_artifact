import { useState, useEffect } from 'react';
import styles from '../styles/FeedbackDisplay.module.css';

function FeedbackDisplay() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [filteredFeedback, setFilteredFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchArtifact, setSearchArtifact] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Fetch all feedback
  const fetchFeedback = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/feedback/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch feedback');
      }

      const data = await response.json();
      setFeedbackList(data);
      filterAndSort(data, searchArtifact, sortBy);
    } catch (err) {
      setError(err.message || 'Error loading feedback');
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort feedback
  const filterAndSort = (list, search, sort) => {
    let filtered = list;

    // Filter by artifact name or ID
    if (search.trim()) {
      filtered = list.filter(item =>
        item.artifactName?.toLowerCase().includes(search.toLowerCase()) ||
        item.artifactId?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'newest':
          return new Date(b.date) - new Date(a.date);
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'highestRating':
          return b.rating - a.rating;
        case 'lowestRating':
          return a.rating - b.rating;
        default:
          return 0;
      }
    });

    setFilteredFeedback(sorted);
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  // Handle search change
  const handleSearch = (value) => {
    setSearchArtifact(value);
    filterAndSort(feedbackList, value, sortBy);
  };

  // Handle sort change
  const handleSort = (value) => {
    setSortBy(value);
    filterAndSort(feedbackList, searchArtifact, value);
  };

  // Delete feedback
  const handleDelete = async (feedbackId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/feedback/delete/${feedbackId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete feedback');
      }

      // Remove from list
      const updated = feedbackList.filter(f => f._id !== feedbackId);
      setFeedbackList(updated);
      filterAndSort(updated, searchArtifact, sortBy);
      setDeleteConfirm(null);
    } catch (err) {
      alert('Error deleting feedback: ' + err.message);
    }
  };

  // Calculate statistics
  const stats = {
    total: feedbackList.length,
    avgRating: feedbackList.length > 0
      ? (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(1)
      : 0
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>📋 Feedback & Ratings</h2>

      {/* Statistics */}
      <div className={styles.statsContainer}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{stats.total}</div>
          <div className={styles.statLabel}>Total Feedback</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{stats.avgRating} ★</div>
          <div className={styles.statLabel}>Avg Rating</div>
        </div>
      </div>

      {error && (
        <div className={styles.errorMessage}>
          ✕ {error}
          <button onClick={fetchFeedback} className={styles.retryBtn}>Retry</button>
        </div>
      )}

      {/* Search and Sort Controls */}
      <div className={styles.controls}>
        <input
          type="text"
          placeholder="🔍 Search by artifact name..."
          value={searchArtifact}
          onChange={(e) => handleSearch(e.target.value)}
          className={styles.searchInput}
        />
        <select
          value={sortBy}
          onChange={(e) => handleSort(e.target.value)}
          className={styles.sortSelect}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="highestRating">Highest Rating</option>
          <option value="lowestRating">Lowest Rating</option>
        </select>
        <button onClick={fetchFeedback} className={styles.refreshBtn}>
          🔄 Refresh
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Loading feedback...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredFeedback.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📭</div>
          <p className={styles.emptyText}>
            {feedbackList.length === 0
              ? 'No feedback yet. Users will see feedback form when they open artifacts.'
              : 'No feedback matches your search.'}
          </p>
        </div>
      )}

      {/* Feedback List */}
      {!loading && filteredFeedback.length > 0 && (
        <div className={styles.feedbackList}>
          {filteredFeedback.map((item) => (
            <div key={item._id} className={styles.feedbackItem}>
              {/* Header */}
              <div className={styles.itemHeader}>
                <div className={styles.artifactInfo}>
                  <h4 className={styles.artifactName}>{item.artifactName}</h4>
                  <span className={styles.userName}>By {item.userName}</span>
                </div>
                <button
                  className={styles.deleteBtn}
                  onClick={() => setDeleteConfirm(item._id)}
                  title="Delete feedback"
                >
                  🗑
                </button>
              </div>

              {/* Rating */}
              <div className={styles.ratingSection}>
                <span className={styles.stars}>
                  {'★'.repeat(item.rating)}
                  {'☆'.repeat(5 - item.rating)}
                </span>
                <span className={styles.ratingCount}>
                  {item.rating} / 5
                </span>
              </div>

              {/* Feedback Text */}
              <p className={styles.feedbackText}>{item.feedback}</p>

              {/* Date */}
              <span className={styles.date}>
                {new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString()}
              </span>

              {/* Delete Confirmation */}
              {deleteConfirm === item._id && (
                <div className={styles.confirmDelete}>
                  <p>Are you sure you want to delete this feedback?</p>
                  <div className={styles.confirmButtons}>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className={styles.confirmDeleteBtn}
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(null)}
                      className={styles.cancelDeleteBtn}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FeedbackDisplay;
