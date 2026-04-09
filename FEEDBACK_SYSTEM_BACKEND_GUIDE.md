# Feedback System - Backend Implementation Guide

## Overview
This guide provides complete backend implementation for the user feedback system. Users can submit feedback and ratings for artifacts, and admins can view and manage all feedback in the admin panel.

## Database Models

### Feedback Schema
```javascript
// models/Feedback.js
const feedbackSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  
  // Artifact Information
  artifactId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artifact',
    required: true,
    index: true
  },
  artifactName: {
    type: String,
    required: true
  },

  // User Information
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    sparse: true,  // Optional if not authenticated
  },
  userName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },

  // Feedback Content
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    index: true
  },
  feedback: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },

  // Metadata
  date: {
    type: Date,
    default: Date.now,
    index: true  // For sorting
  },
  ipAddress: String,  // Optional: for tracking
  userAgent: String   // Optional: for device tracking

}, { timestamps: true });

// Create indexes for efficient queries
feedbackSchema.index({ artifactId: 1, date: -1 });
feedbackSchema.index({ rating: 1 });

const Feedback = mongoose.model('Feedback', feedbackSchema);
module.exports = Feedback;
```

## API Endpoints

### 1. Submit Feedback (User)
```javascript
// POST /api/feedback/submit
// Headers: Authorization: Bearer {token}

REQUEST:
{
  "artifactId": "artifact_id_here",
  "artifactName": "Egyptian Vase",
  "rating": 5,
  "feedback": "Amazing artifact! Really well preserved.",
  "userName": "John Doe"
}

RESPONSE (201):
{
  "_id": "feedback_id_here",
  "artifactId": "artifact_id_here",
  "artifactName": "Egyptian Vase",
  "userName": "John Doe",
  "rating": 5,
  "feedback": "Amazing artifact! Really well preserved.",
  "date": "2026-04-01T10:30:00Z",
  "message": "Feedback submitted successfully"
}

ERROR (400):
{
  "message": "Missing required fields: rating, feedback, userName"
}

ERROR (401):
{
  "message": "Unauthorized"
}
```

**Controller Implementation:**
```javascript
// controllers/feedbackController.js
const Feedback = require('../models/Feedback');
const Artifact = require('../models/Artifact');

exports.submitFeedback = async (req, res) => {
  try {
    const { artifactId, artifactName, rating, feedback, userName } = req.body;

    // Validation
    if (!artifactId || !artifactName || !rating || !feedback || !userName) {
      return res.status(400).json({
        message: 'Missing required fields: artifactId, artifactName, rating, feedback, userName'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5'
      });
    }

    if (feedback.trim().length === 0 || feedback.length > 500) {
      return res.status(400).json({
        message: 'Feedback must be between 1 and 500 characters'
      });
    }

    // Check if artifact exists
    const artifact = await Artifact.findById(artifactId);
    if (!artifact) {
      return res.status(404).json({
        message: 'Artifact not found'
      });
    }

    // Create feedback
    const newFeedback = new Feedback({
      artifactId,
      artifactName,
      rating,
      feedback: feedback.trim(),
      userName: userName.trim(),
      userId: req.user?.id || null,  // Optional if authenticated
      date: new Date(),
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    await newFeedback.save();

    // Optional: Update artifact average rating in Artifact model
    await updateArtifactRating(artifactId);

    res.status(201).json({
      _id: newFeedback._id,
      artifactId: newFeedback.artifactId,
      artifactName: newFeedback.artifactName,
      userName: newFeedback.userName,
      rating: newFeedback.rating,
      feedback: newFeedback.feedback,
      date: newFeedback.date,
      message: 'Feedback submitted successfully'
    });
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({
      message: 'Error submitting feedback',
      error: error.message
    });
  }
};

// Helper function to update artifact rating
async function updateArtifactRating(artifactId) {
  try {
    const feedbacks = await Feedback.find({ artifactId });
    const avgRating = feedbacks.length > 0
      ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length
      : 0;

    await Artifact.findByIdAndUpdate(
      artifactId,
      {
        averageRating: avgRating,
        feedbackCount: feedbacks.length
      }
    );
  } catch (error) {
    console.error('Error updating artifact rating:', error);
  }
}
```

### 2. Get All Feedback (Admin)
```javascript
// GET /api/feedback/all
// Headers: Authorization: Bearer {admin_token}
// Query params: ?sort=newest&limit=50&page=1

RESPONSE (200):
[
  {
    "_id": "feedback_id_1",
    "artifactId": "artifact_id_1",
    "artifactName": "Egyptian Vase",
    "userName": "John Doe",
    "rating": 5,
    "feedback": "Amazing artifact!",
    "date": "2026-04-01T10:30:00Z"
  },
  {
    "_id": "feedback_id_2",
    "artifactId": "artifact_id_2",
    "artifactName": "Roman Coin",
    "userName": "Jane Smith",
    "rating": 4,
    "feedback": "Very interesting piece of history.",
    "date": "2026-04-02T14:20:00Z"
  }
]

ERROR (401):
{
  "message": "Unauthorized - Admin access required"
}
```

**Controller Implementation:**
```javascript
exports.getAllFeedback = async (req, res) => {
  try {
    // Check admin authorization (you may have middleware for this)
    if (!req.user?.isAdmin) {
      return res.status(401).json({
        message: 'Unauthorized - Admin access required'
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    // Determine sort order
    let sortOrder = { date: -1 }; // Default: newest first
    if (req.query.sort === 'oldest') {
      sortOrder = { date: 1 };
    } else if (req.query.sort === 'highestRating') {
      sortOrder = { rating: -1, date: -1 };
    } else if (req.query.sort === 'lowestRating') {
      sortOrder = { rating: 1, date: -1 };
    }

    const feedbacks = await Feedback.find()
      .sort(sortOrder)
      .skip(skip)
      .limit(limit)
      .select('-ipAddress -userAgent'); // Don't send sensitive data

    const total = await Feedback.countDocuments();

    res.status(200).json({
      feedback: feedbacks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get all feedback error:', error);
    res.status(500).json({
      message: 'Error fetching feedback',
      error: error.message
    });
  }
};
```

### 3. Get Feedback by Artifact
```javascript
// GET /api/feedback/artifact/:artifactId
// Headers: Authorization: Bearer {token}
// Query params: ?limit=10

RESPONSE (200):
[
  {
    "_id": "feedback_id_1",
    "artifactId": "artifact_id",
    "artifactName": "Egyptian Vase",
    "userName": "John Doe",
    "rating": 5,
    "feedback": "Amazing!",
    "date": "2026-04-01T10:30:00Z"
  }
]
```

**Controller Implementation:**
```javascript
exports.getFeedbackByArtifact = async (req, res) => {
  try {
    const { artifactId } = req.params;
    const limit = parseInt(req.query.limit) || 10;

    const feedbacks = await Feedback.find({ artifactId })
      .sort({ date: -1 })
      .limit(limit)
      .select('-ipAddress -userAgent');

    res.status(200).json(feedbacks);
  } catch (error) {
    console.error('Get feedback by artifact error:', error);
    res.status(500).json({
      message: 'Error fetching feedback',
      error: error.message
    });
  }
};
```

### 4. Delete Feedback (Admin)
```javascript
// DELETE /api/feedback/delete/:feedbackId
// Headers: Authorization: Bearer {admin_token}

RESPONSE (200):
{
  "message": "Feedback deleted successfully"
}

ERROR (404):
{
  "message": "Feedback not found"
}

ERROR (401):
{
  "message": "Unauthorized - Admin access required"
}
```

**Controller Implementation:**
```javascript
exports.deleteFeedback = async (req, res) => {
  try {
    // Check admin authorization
    if (!req.user?.isAdmin) {
      return res.status(401).json({
        message: 'Unauthorized - Admin access required'
      });
    }

    const { feedbackId } = req.params;

    const deletedFeedback = await Feedback.findByIdAndDelete(feedbackId);

    if (!deletedFeedback) {
      return res.status(404).json({
        message: 'Feedback not found'
      });
    }

    // Update artifact rating after deletion
    await updateArtifactRating(deletedFeedback.artifactId);

    res.status(200).json({
      message: 'Feedback deleted successfully'
    });
  } catch (error) {
    console.error('Delete feedback error:', error);
    res.status(500).json({
      message: 'Error deleting feedback',
      error: error.message
    });
  }
};
```

## Routes Setup

```javascript
// routes/feedbackRoutes.js
const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Public - Submit feedback (but requires token)
router.post('/submit', authMiddleware, feedbackController.submitFeedback);

// Admin - Get all feedback
router.get('/all', authMiddleware, roleMiddleware('admin'), feedbackController.getAllFeedback);

// Public - Get feedback for specific artifact
router.get('/artifact/:artifactId', feedbackController.getFeedbackByArtifact);

// Admin - Delete feedback
router.delete('/delete/:feedbackId', authMiddleware, roleMiddleware('admin'), feedbackController.deleteFeedback);

module.exports = router;
```

**Register route in app.js:**
```javascript
// app.js or server.js
const feedbackRoutes = require('./routes/feedbackRoutes');
app.use('/api/feedback', feedbackRoutes);
```

## Additional Features

### Optional: Update Artifact with Average Rating
**Extend Artifact Model:**
```javascript
const artifactSchema = new mongoose.Schema({
  // ... existing fields ...
  
  // Feedback statistics
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  feedbackCount: {
    type: Number,
    default: 0
  }
});
```

### Optional: Get Artifact with Feedback Stats
```javascript
// GET /api/artifacts/:id/with-feedback

exports.getArtifactWithFeedback = async (req, res) => {
  try {
    const artifact = await Artifact.findById(req.params.id);
    const feedbacks = await Feedback.find({ artifactId: req.params.id })
      .limit(5)
      .sort({ date: -1 });

    const avgRating = feedbacks.length > 0
      ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length
      : 0;

    res.status(200).json({
      artifact,
      feedback: {
        count: feedbacks.length,
        averageRating: avgRating,
        recent: feedbacks
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error', error: error.message });
  }
};
```

## Deployment Checklist

✅ Create Feedback model in MongoDB  
✅ Create feedbackController with all 4 methods  
✅ Create feedbackRoutes  
✅ Register routes in main app.js  
✅ Add admin authorization middleware check  
✅ Test all endpoints with Postman or similar  
✅ Add input validation and error handling  
✅ Add logging for debugging  
✅ Update Artifact model with feedback stats (optional)  
✅ Add CORS headers for feedback endpoints  

## Testing Endpoints

### 1. Test Submit Feedback
```bash
curl -X POST http://localhost:5000/api/feedback/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "artifactId": "artifact_id",
    "artifactName": "Egyptian Vase",
    "rating": 5,
    "feedback": "Excellent artifact!",
    "userName": "Test User"
  }'
```

### 2. Test Get All Feedback
```bash
curl -X GET http://localhost:5000/api/feedback/all \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

### 3. Test Get Feedback by Artifact
```bash
curl -X GET http://localhost:5000/api/feedback/artifact/artifact_id \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4. Test Delete Feedback
```bash
curl -X DELETE http://localhost:5000/api/feedback/delete/feedback_id \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

## Security Considerations

1. **Authentication:** Require token for submitting feedback
2. **Authorization:** Only admins can view all feedback and delete
3. **Input Validation:** Validate all inputs on server side
4. **Rate Limiting:** Consider limiting feedback submissions per user
5. **Spam Prevention:** Implement cooldown period between submissions
6. **Data Privacy:** Don't expose IP/user-agent to frontend
7. **SQL Injection:** Use parameterized queries (Mongoose prevents this)

## Performance Tips

1. **Indexes:** Add database indexes on frequently queried fields
2. **Pagination:** Implement pagination for large feedback lists
3. **Caching:** Cache average ratings and display updates periodically
4. **Archiving:** Archive old feedback after set period
5. **Cleanup:** Implement background job to clean spammy feedback

---

**All endpoints are now ready for backend implementation!**
