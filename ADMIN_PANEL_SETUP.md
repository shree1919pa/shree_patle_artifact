# Museum Admin Panel - Complete Documentation

## Overview

A modern, fully-featured React Admin Panel for managing artifacts in the AI-based Museum Artifact System. Built with React functional components, featuring a beautiful museum-themed UI with beige and brown colors, responsive design, and smooth animations.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   └── admin/
│   │       └── AdminPanel.jsx          # Main admin panel component
│   ├── components/
│   │   └── admin/
│   │       ├── AddArtifactForm.jsx     # Add single artifact form
│   │       ├── BulkUpload.jsx          # Bulk upload component
│   │       ├── ArtifactList.jsx        # Display & manage artifacts
│   │       ├── UpdateModal.jsx         # Edit artifact modal
│   │       └── Toast.jsx               # Toast notifications
│   ├── services/
│   │   └── adminService.js             # API service with axios
│   └── styles/
│       ├── AdminPanel.module.css       # Main panel styles
│       ├── AddArtifactForm.module.css  # Form styles
│       ├── BulkUpload.module.css       # Upload styles
│       ├── ArtifactList.module.css     # List & table styles
│       ├── UpdateModal.module.css      # Modal styles
│       └── Toast.module.css            # Toast styles
```

## 🎨 Features

### 1. **Add Artifact (Form)**
- Single artifact entry form
- Fields: Name, Category, Era, Description, Image URL
- Form validation with error messages
- Success toast notification
- Disabled state during submission

### 2. **Bulk Upload**
- Support for JSON and CSV file formats
- File size limit: 5MB
- Upload progress indicator
- Format guidelines displayed
- Error handling and validation

### 3. **Manage Artifacts**
- **Table View**: Professional table with sorting
- **Grid View**: Card-based layout for visual browsing
- Search functionality (by name or category)
- Edit button: Opens update modal
- Delete button: Confirmation dialog before deletion
- Responsive design

### 4. **Update Modal**
- Edit existing artifact details
- Form validation
- Cancel/Save buttons
- Smooth animations

### 5. **UI Enhancements**
- Toast notifications (success/error/warning/info)
- Loading spinners
- Confirmation dialogs for destructive actions
- Keyboard shortcuts support
- Responsive design for all screen sizes

## 🛠️ Installation & Setup

### Prerequisites
- React 19+
- Node.js 16+
- Backend API running on `http://localhost:5000`

### Installation

1. **Copy all files to your project:**
   ```bash
   # Components are already in:
   # frontend/src/pages/admin/
   # frontend/src/components/admin/
   # frontend/src/services/
   # frontend/src/styles/
   ```

2. **Ensure dependencies are installed:**
   ```bash
   cd frontend
   npm install axios
   ```

3. **Update your router (App.jsx or Router config):**
   ```jsx
   import AdminPanel from './pages/admin/AdminPanel';
   
   // Add route
   <Route path="/admin" element={<AdminPanel />} />
   ```

4. **Backend API Endpoints Required:**
   ```
   POST   /api/admin/artifacts/add
   POST   /api/admin/artifacts/upload
   GET    /api/admin/artifacts
   PUT    /api/admin/artifacts/update/:id
   DELETE /api/admin/artifacts/delete/:id
   ```

## 📖 Component API Reference

### AdminPanel.jsx
Main container component managing all sub-components.

**Props:** None (uses localStorage for auth token)

**State:**
- `activeTab`: Current active tab ('add', 'upload', 'manage')
- `artifacts`: Array of all artifacts
- `editingArtifact`: Current artifact being edited
- `showUpdateModal`: Modal visibility state
- `loading`: Loading indicator
- `toast`: Toast notification state

### AddArtifactForm.jsx
Form for adding a single artifact.

**Props:**
```jsx
{
  onSuccess: () => void  // Callback after successful add
}
```

**Fields:**
- `name` (required, string)
- `category` (required, select)
- `era` (required, select)
- `description` (required, textarea)
- `imageUrl` (optional, URL)

### BulkUpload.jsx
File upload component for bulk artifact import.

**Props:**
```jsx
{
  onSuccess: () => void  // Callback after successful upload
}
```

**Supported Formats:**

**JSON:**
```json
[
  {
    "name": "Ancient Vase",
    "category": "Pottery",
    "era": "Ancient",
    "description": "Beautiful ceramic vase",
    "imageUrl": "https://example.com/image.jpg"
  }
]
```

**CSV:**
```
name,category,era,description,imageUrl
Ancient Vase,Pottery,Ancient,Beautiful ceramic vase,https://example.com/image.jpg
```

### ArtifactList.jsx
Display and manage artifacts with table/grid views.

**Props:**
```jsx
{
  artifacts: Array,              // List of artifacts
  onEdit: (artifact) => void,   // Edit button callback
  onDeleteSuccess: () => void   // Delete success callback
}
```

**Features:**
- Search functionality
- View toggle (table/grid)
- Delete confirmation
- Responsive design

### UpdateModal.jsx
Modal for editing artifact details.

**Props:**
```jsx
{
  artifact: Object,           // Artifact to edit
  onClose: () => void,       // Close callback
  onSuccess: () => void      // Save success callback
}
```

### Toast.jsx
Notification component.

**Props:**
```jsx
{
  message: string,           // Toast message
  type: 'success'|'error'|'warning'|'info',  // Toast type
  onClose: () => void        // Close callback
}
```

## 🎯 Usage Example

```jsx
import AdminPanel from './pages/admin/AdminPanel';

function App() {
  return (
    <div>
      <AdminPanel />
    </div>
  );
}

export default App;
```

## 🔑 Key Features & Implementation

### Authentication
- Uses Bearer token from localStorage
- Automatically included in all API requests
- Secure headers management in adminService.js

### API Integration
Service file: `adminService.js`

```jsx
import adminService from '../services/adminService.js';

// Add artifact
await adminService.addArtifact(artifactData);

// Upload file
await adminService.uploadArtifacts(file);

// Get all artifacts
const artifacts = await adminService.getAllArtifacts();

// Update artifact
await adminService.updateArtifact(id, updateData);

// Delete artifact
await adminService.deleteArtifact(id);
```

### Form Validation
All forms include:
- Required field validation
- URL format validation (for image URLs)
- File type validation (JSON/CSV for upload)
- User-friendly error messages

### Error Handling
```jsx
try {
  // API call
} catch (error) {
  showToast(error.message || "An error occurred", "error");
}
```

### Loading States
- Button disabled during submission
- Spinner shown during data fetch
- Progress bar for file upload
- "Deleting..." state during delete operation

## 🎨 Theme & Styling

### Color Palette
- **Beige**: `#f3e1cf` (Primary background)
- **Brown**: `#eab07a` (Primary accent)
- **Dark Brown**: `#5d4037` (Text)
- **Light Brown**: `#8d6e63` (Secondary text)
- **White**: `#ffffff` (Card background)

### CSS Modules Features
- Scoped styling (no global conflicts)
- Responsive breakpoints (768px for mobile)
- Smooth animations and transitions
- Soft shadows and rounded corners
- Gradient backgrounds

### Responsive Design
- Desktop: Full features and layout
- Tablet (768px): Adjusted spacing
- Mobile: Stack layout, optimized buttons

## 🔧 Configuration

### API Endpoint
Change in components:
```jsx
// Current
const API_BASE_URL = "http://localhost:5000/api/admin/artifacts";

// Change to your endpoint
const API_BASE_URL = "https://your-api.com/api/admin/artifacts";
```

### Categories & Eras
Edit in AddArtifactForm.jsx and UpdateModal.jsx:

```jsx
const categories = [
  "Sculpture",
  "Painting",
  "Pottery",
  // Add more...
];

const eras = [
  "Prehistoric",
  "Ancient",
  "Medieval",
  // Add more...
];
```

## 📝 File Upload Specifications

### JSON Format
```json
[
  {
    "name": "string",
    "category": "string",
    "era": "string",
    "description": "string",
    "imageUrl": "string (optional)"
  }
]
```

### CSV Format
```
name,category,era,description,imageUrl
```

### Constraints
- File size: Max 5MB
- All fields required except imageUrl
- Duplicate artifacts automatically skipped

## 🚀 Performance Optimizations

1. **Lazy Loading**: Images load on demand
2. **Memoization**: Components prevent unnecessary re-renders
3. **Event Delegation**: Efficient event handling
4. **CSS Optimization**: Module scoping prevents bloat
5. **File Upload**: Progress tracking for UX

## 🐛 Troubleshooting

### Issue: API calls fail with 401
**Solution:** Ensure token exists in localStorage
```jsx
const token = localStorage.getItem("token");
if (!token) {
  // Redirect to login
}
```

### Issue: Styles not applying
**Solution:** Ensure CSS modules imported correctly
```jsx
import styles from "../../styles/ComponentName.module.css";
```

### Issue: Upload not working
**Solution:** Check file size (<5MB) and format (JSON/CSV)

### Issue: Modal not closing
**Solution:** Ensure onClick handler propagates correctly
```jsx
<div onClick={onClose}>
  <div onClick={(e) => e.stopPropagation()}>
    {/* Modal content */}
  </div>
</div>
```

## 📱 Mobile Support

- Fully responsive design
- Touch-friendly buttons (min 44px height)
- Optimized grid (single column on mobile)
- Horizontal scroll for tables
- Stack layout on small screens

## 🔐 Security Considerations

1. **Authentication**: Always verify token in localStorage
2. **Authorization**: Backend should verify admin role
3. **Input Validation**: Client-side validation + server-side
4. **XSS Protection**: React auto-escapes content
5. **CORS**: Ensure backend allows frontend origin

## 🎓 Best Practices

1. **Always use adminService** for API calls
2. **Handle errors gracefully** with toast notifications
3. **Disable buttons during loading** to prevent double-clicks
4. **Validate data before submission**
5. **Test on mobile devices**
6. **Use semantic HTML** for accessibility

## 📚 Dependencies

```json
{
  "axios": "^1.13.2",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-i18next": "^17.0.2"
}
```

## 🎯 Future Enhancements

- [ ] Batch delete functionality
- [ ] Export artifacts to CSV/JSON
- [ ] Advanced filtering and sorting
- [ ] Image preview before upload
- [ ] Drag and drop file upload
- [ ] Pagination for large lists
- [ ] Dark mode theme
- [ ] Internationalization (i18n)

## 📄 License

Same as your project license.

## 👨‍💻 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the Component API Reference
3. Check browser console for errors
4. Verify backend API endpoints

---

**Created with ❤️ for Museum Artifact Management**
