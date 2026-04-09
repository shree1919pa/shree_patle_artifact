# Admin Panel - Quick Reference Guide

## 🚀 Quick Start (5 minutes)

### 1. Add to Routes
```jsx
import AdminPanel from './pages/admin/AdminPanel';

<Route path="/admin" element={<AdminPanel />} />
```

### 2. Verify Backend Endpoints
```bash
# Required endpoints:
POST   /api/admin/artifacts/add
POST   /api/admin/artifacts/upload
GET    /api/admin/artifacts
PUT    /api/admin/artifacts/update/:id
DELETE /api/admin/artifacts/delete/:id
```

### 3. Check Authentication
```jsx
// Your backend must verify Bearer token
Authorization: Bearer <token_from_localStorage>
```

## 📋 File Structure

```
✅ Created Files:
├── frontend/src/pages/admin/
│   └── AdminPanel.jsx
├── frontend/src/components/admin/
│   ├── AddArtifactForm.jsx
│   ├── BulkUpload.jsx
│   ├── ArtifactList.jsx
│   ├── UpdateModal.jsx
│   └── Toast.jsx
├── frontend/src/styles/
│   ├── AdminPanel.module.css
│   ├── AddArtifactForm.module.css
│   ├── BulkUpload.module.css
│   ├── ArtifactList.module.css
│   ├── UpdateModal.module.css
│   └── Toast.module.css
├── frontend/src/services/
│   └── adminService.js
│
✅ Documentation:
├── ADMIN_PANEL_SETUP.md
└── ADMIN_PANEL_INTEGRATION.js
```

## 🎨 Theme Colors

```css
/* Museum Theme */
--primary-beige: #f3e1cf;      /* Light background */
--primary-brown: #eab07a;      /* Accent color */
--dark-brown: #5d4037;         /* Text color */
--light-brown: #8d6e63;        /* Secondary text */
--white: #ffffff;              /* Cards */
```

## 📝 Component Quick Reference

### AdminPanel
**Main Container**
- Manages all tabs and state
- Fetches and syncs data
- Shows toast notifications

```jsx
<AdminPanel />
```

### AddArtifactForm
**Single Entry Form**
```jsx
<AddArtifactForm onSuccess={() => {
  // Refresh list
}} />
```

### BulkUpload
**File Upload**
```jsx
<BulkUpload onSuccess={() => {
  // Switch to manage tab
}} />
```

**Supported Files:**
- JSON (array of artifacts)
- CSV (comma-separated values)
- Max size: 5MB

### ArtifactList
**Table/Grid Display**
```jsx
<ArtifactList
  artifacts={artifacts}
  onEdit={(artifact) => {
    // Open edit modal
  }}
  onDeleteSuccess={() => {
    // Refresh list
  }}
/>
```

### UpdateModal
**Edit Modal**
```jsx
{showModal && (
  <UpdateModal
    artifact={selectedArtifact}
    onClose={() => setShowModal(false)}
    onSuccess={() => {
      // Refresh and close
    }}
  />
)}
```

### Toast
**Notifications**
```jsx
{toast && (
  <Toast
    message={toast.message}
    type="success|error|warning|info"
    onClose={() => setToast(null)}
  />
)}
```

## 🔧 API Service Usage

```jsx
import adminService from './services/adminService';

// Add single
await adminService.addArtifact({
  name: "Artifact Name",
  category: "Pottery",
  era: "Ancient",
  description: "Description",
  imageUrl: "https://..."
});

// Bulk upload
await adminService.uploadArtifacts(file);

// Get all
const artifacts = await adminService.getAllArtifacts();

// Update
await adminService.updateArtifact(id, updatedData);

// Delete
await adminService.deleteArtifact(id);

// Search
await adminService.searchArtifacts("vase");

// Category
await adminService.getArtifactsByCategory("Pottery");

// Era
await adminService.getArtifactsByEra("Ancient");
```

## 🎯 Categories & Eras

### Default Categories
- Sculpture
- Painting
- Pottery
- Jewelry
- Artifact
- Textile
- Coin
- Weapon
- Tool
- Other

### Default Eras
- Prehistoric
- Ancient
- Medieval
- Renaissance
- Modern
- Contemporary
- Unknown

**Edit in:**
- `AddArtifactForm.jsx` line 24-35
- `UpdateModal.jsx` line 29-40

## 💾 JSON Upload Format

```json
[
  {
    "name": "Egyptian Vase",
    "category": "Pottery",
    "era": "Ancient",
    "description": "Beautiful ceramic vase from ancient Egypt",
    "imageUrl": "https://example.com/vase.jpg"
  },
  {
    "name": "Roman Coin",
    "category": "Coin",
    "era": "Ancient",
    "description": "Roman silver coin",
    "imageUrl": "https://example.com/coin.jpg"
  }
]
```

## 📊 CSV Upload Format

```
name,category,era,description,imageUrl
Egyptian Vase,Pottery,Ancient,Beautiful ceramic vase from ancient Egypt,https://example.com/vase.jpg
Roman Coin,Coin,Ancient,Roman silver coin,https://example.com/coin.jpg
```

## 🎨 Responsive Breakpoints

```css
/* Mobile: < 768px */
- Single column layout
- Stack buttons vertically
- Horizontal scroll for tables
- Adjusted font sizes

/* Tablet/Desktop: >= 768px */
- Multi-column layout
- Side-by-side buttons
- Full visible tables
- Full font sizes
```

## ⚡ Performance Tips

1. **Pagination** - Add for large datasets
2. **Lazy Loading** - Load images on demand
3. **Memoization** - Use React.memo for list items
4. **Debouncing** - Debounce search input
5. **Caching** - Cache artifact list locally

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| API calls fail | Check token in localStorage |
| Styles not applied | Verify CSS module imports |
| Upload fails | Check file size (<5MB) and format |
| Modal not scrolling | Add `max-height: 90vh` to modal |
| Images broken | Verify imageUrl is valid |
| Delete not working | Confirm backend DELETE endpoint |
| Search not working | Check backend search endpoint |

## 🔐 Security Checklist

```jsx
✓ Token stored in localStorage
✓ Authorization header set
✓ All forms validated
✓ Confirm before delete
✓ Error messages don't expose secrets
✓ API endpoints require auth token
✓ Role-based access control
✓ Input sanitization
```

## 📱 Mobile Testing

```bash
# Test on actual devices
- iPhone (iOS Safari)
- Android (Chrome)
- Tablet (iPad/Android Tab)

# Test gestures
- Touch buttons
- Swipe on lists
- Scrolling modals
- Form input on mobile keyboards
```

## 🚀 Deployment Checklist

- [ ] Update API_BASE_URL to production
- [ ] Test all API endpoints
- [ ] Verify error handling
- [ ] Check responsive design
- [ ] Test authentication flow
- [ ] Enable HTTPS
- [ ] Set up error tracking
- [ ] Configure CORS
- [ ] Test on target devices
- [ ] Create user documentation

## 📚 Additional Customization

### Change Theme Colors
Edit CSS module files, search for:
```css
#f3e1cf   /* Beige - Primary */
#eab07a   /* Brown - Accent */
#5d4037   /* Dark Brown - Text */
#8d6e63   /* Light Brown - Secondary */
```

### Add Custom Categories
```jsx
// AddArtifactForm.jsx
const categories = [
  "Your Category",
  // ...
];
```

### Change Toast Duration
```jsx
// AdminPanel.jsx
setTimeout(() => setToast(null), 5000); // 5 seconds
```

### Customize Grid Columns
```css
/* ArtifactList.module.css */
.gridContainer {
  grid-template-columns: repeat(4, 1fr); /* Change 4 to your preference */
}
```

## 🎓 Learning Resources

- React Docs: https://react.dev
- CSS Modules: https://github.com/css-modules/css-modules
- HTTP Status Codes: https://httpwg.org/specs/rfc9110.html#status.codes
- REST API Design: https://restfulapi.net/

## 🤝 Support

For issues:
1. Check console for errors
2. Review troubleshooting in main documentation
3. Verify API endpoints match
4. Test backend separately
5. Check network tab in DevTools

## 📞 Contact

Issues or questions? Review:
- `ADMIN_PANEL_SETUP.md` - Detailed documentation
- `ADMIN_PANEL_INTEGRATION.js` - Backend examples
- Component JSDoc comments

---

**Last Updated:** 2024
**Version:** 1.0.0
