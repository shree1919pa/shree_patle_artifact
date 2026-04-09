/**
 * Example Integration Guide for Admin Panel
 * 
 * This file shows how to integrate the Admin Panel into your existing React app
 * with proper routing, authentication protection, and layout setup.
 */

// ============================================================================
// STEP 1: Update your main App.jsx or Router configuration
// ============================================================================

/*
Example App.jsx setup with routing:

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AdminPanel from './pages/admin/AdminPanel';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Welcome from './pages/Welcome';
import AdminLogin from './pages/admin/AdminLogin';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole'); // 'user' or 'admin'

  return (
    <Router>
      <div className="app">
        {isAuthenticated && <Sidebar />}
        {isAuthenticated && <Header />}
        
        <Routes>
          {/* Public Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/" element={<Welcome />} />
          
          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                userRole={userRole}
                requiredRole="admin"
              >
                <AdminPanel />
              </ProtectedRoute>
            }
          />
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
*/

// ============================================================================
// STEP 2: Create a Protected Route Component
// ============================================================================

/*
Example ProtectedRoute.jsx:

import { Navigate } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated, userRole, requiredRole, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
*/

// ============================================================================
// STEP 3: Update Navigation to Include Admin Link
// ============================================================================

/*
Example Header.jsx addition:

import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');

  return (
    <header className="header">
      {/* ... existing header content ... */}
      
      {userRole === 'admin' && (
        <button 
          onClick={() => navigate('/admin')}
          className="admin-link"
        >
          Admin Panel
        </button>
      )}
    </header>
  );
}

export default Header;
*/

// ============================================================================
// STEP 4: Update Backend Authentication Middleware
// ============================================================================

/*
Example authentication middleware (Node.js/Express):

// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authMiddleware;

// backend/middleware/roleMiddleware.js
const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    if (req.user.role !== requiredRole) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

module.exports = roleMiddleware;
*/

// ============================================================================
// STEP 5: Backend API Endpoints Implementation
// ============================================================================

/*
Example backend routes (Node.js/Express):

// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const adminController = require('../controllers/adminController');

// Protect all admin routes
router.use(authMiddleware);
router.use(roleMiddleware('admin'));

// Artifact management endpoints
router.post('/artifacts/add', adminController.addArtifact);
router.post('/artifacts/upload', adminController.uploadArtifacts);
router.get('/artifacts', adminController.getAllArtifacts);
router.put('/artifacts/update/:id', adminController.updateArtifact);
router.delete('/artifacts/delete/:id', adminController.deleteArtifact);

module.exports = router;

// backend/controllers/adminController.js
const Artifact = require('../models/Artifact');

exports.addArtifact = async (req, res) => {
  try {
    const { name, category, era, description, imageUrl } = req.body;
    
    const artifact = new Artifact({
      name,
      category,
      era,
      description,
      imageUrl,
      createdBy: req.user.id
    });

    await artifact.save();
    res.status(201).json(artifact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.uploadArtifacts = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileType = req.file.originalname.split('.').pop().toLowerCase();
    let artifacts = [];

    if (fileType === 'json') {
      artifacts = JSON.parse(req.file.buffer.toString());
    } else if (fileType === 'csv') {
      // Parse CSV and convert to array
      // Use a CSV parsing library like 'csv-parse'
    }

    const created = await Artifact.insertMany(
      artifacts.map(a => ({ ...a, createdBy: req.user.id })),
      { ordered: false }
    );

    res.json({ 
      message: 'Upload successful', 
      count: created.length 
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllArtifacts = async (req, res) => {
  try {
    const artifacts = await Artifact.find().sort({ createdAt: -1 });
    res.json(artifacts);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateArtifact = async (req, res) => {
  try {
    const artifact = await Artifact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(artifact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteArtifact = async (req, res) => {
  try {
    await Artifact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Artifact deleted' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
*/

// ============================================================================
// STEP 6: Environment Configuration
// ============================================================================

/*
Example .env file (frontend):

VITE_API_URL=http://localhost:5000
VITE_API_TIMEOUT=10000

Example .env file (backend):

PORT=5000
JWT_SECRET=your_jwt_secret_key
DATABASE_URL=mongodb://localhost:27017/museum
NODE_ENV=development
*/

// ============================================================================
// STEP 7: Testing the Admin Panel
// ============================================================================

/*
Manual Testing Checklist:

□ Authentication
  - Login as admin user
  - Verify token stored in localStorage
  - Check token in API headers

□ Add Artifact
  - Fill form and submit
  - Verify success toast
  - Check data appeared in table

□ Bulk Upload
  - Upload JSON file (5 artifacts)
  - Upload CSV file
  - Verify upload progress
  - Check all artifacts added

□ View Artifacts
  - Switch between table and grid views
  - Search by name
  - Search by category
  - Responsive on mobile

□ Edit Artifact
  - Click edit button
  - Update fields
  - Save changes
  - Verify in table/grid

□ Delete Artifact
  - Click delete button
  - Confirm in modal
  - Verify artifact removed
  - Check success toast

□ Error Handling
  - Disconnect Internet
  - Try operations
  - Verify error messages
  - Reconnect and retry

□ UI/UX
  - Test on mobile
  - Check animations smooth
  - Verify colors correct
  - Test accessibility
*/

// ============================================================================
// STEP 8: Advanced Customization
// ============================================================================

/*
Custom Toast Hook (Optional):

// frontend/hooks/useToast.js
import { useState } from 'react';

function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success', duration = 3000) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), duration);
  };

  return { toast, showToast };
}

export default useToast;

// Usage in components:
const { toast, showToast } = useToast();
showToast('Success!', 'success');
*/

/*
Custom Hook for API Calls (Optional):

// frontend/hooks/useAPI.js
import { useState, useCallback } from 'react';

function useAPI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (fn) => {
    setLoading(true);
    setError(null);
    try {
      return await fn();
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, request };
}

export default useAPI;
*/

// ============================================================================
// STEP 9: API Request Examples
// ============================================================================

/*
Using adminService in components:

import adminService from '../services/adminService';

// Add artifact
const handleAdd = async (formData) => {
  try {
    await adminService.addArtifact(formData);
    showToast('Artifact added!', 'success');
  } catch (error) {
    showToast(error.message, 'error');
  }
};

// Upload file
const handleUpload = async (file) => {
  try {
    const result = await adminService.uploadArtifacts(file);
    showToast(`Added ${result.count} artifacts`, 'success');
  } catch (error) {
    showToast(error.message, 'error');
  }
};

// Get all artifacts
const handleFetch = async () => {
  try {
    const artifacts = await adminService.getAllArtifacts();
    setArtifacts(artifacts);
  } catch (error) {
    showToast(error.message, 'error');
  }
};

// Update artifact
const handleUpdate = async (id, data) => {
  try {
    await adminService.updateArtifact(id, data);
    showToast('Updated!', 'success');
  } catch (error) {
    showToast(error.message, 'error');
  }
};

// Delete artifact
const handleDelete = async (id) => {
  try {
    await adminService.deleteArtifact(id);
    showToast('Deleted!', 'success');
  } catch (error) {
    showToast(error.message, 'error');
  }
};
*/

// ============================================================================
// STEP 10: Deployment Considerations
// ============================================================================

/*
Before deploying to production:

1. Security
   - Update API_BASE_URL to production URL
   - Enable HTTPS only
   - Set secure cookies
   - Update CORS settings

2. Performance
   - Build application: npm run build
   - Minimize bundle size
   - Enable gzip compression
   - Add CDN for assets

3. Testing
   - Run unit tests
   - Run integration tests
   - Test on actual target devices
   - Check browser compatibility

4. Monitoring
   - Add error tracking (Sentry)
   - Add analytics
   - Set up logs
   - Monitor performance

5. Documentation
   - Document API changes
   - Update user guide
   - Document deployment process
   - Create troubleshooting guide
*/

console.log('Admin Panel Integration Guide - Refer to this file for setup instructions');
