import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ---------- PUBLIC ---------- */
import Welcome from "./pages/Welcome";

/* ---------- USER ---------- */
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Home from "./pages/user/Home";
import AISearch from "./pages/user/AISearch";
import SearchByName from "./pages/user/SearchByName";
import ExploreGallery from "./pages/user/ExploreGallery";
import ForgotPassword from "./pages/user/ForgotPassword";
import ResetPassword from "./pages/user/ResetPassword";
import Profile from "./pages/user/Profile";
import SearchHistory from "./pages/user/SearchHistory";
import ArtifactDetails from "./pages/user/ArtifactDetails";

/* ---------- ADMIN ---------- */
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMenu from "./pages/admin/AdminMenu";
import AddArtifact from "./pages/admin/AddArtifact";
import UpdateArtifact from "./pages/admin/UpdateArtifact";
import DeleteArtifact from "./pages/admin/DeleteArtifact";
import ViewArtifacts from "./pages/admin/ViewArtifacts";
import ViewUsers from "./pages/admin/ViewUsers";
import BlockUser from "./pages/admin/BlockUser";
import MostSearched from "./pages/admin/MostSearched";
import Feedback from "./pages/admin/Feedback";
import VisitorSummary from "./pages/admin/VisitorSummary";
import MuseumLayout from "./pages/admin/MuseumLayout";

/* ---------- ROUTE GUARDS ---------- */
import { AdminRoute, UserRoute } from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ---------- PUBLIC ---------- */}
        <Route path="/" element={<Welcome />} />

        {/* ---------- USER AUTH ---------- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* ---------- USER PAGES ---------- */}
        <Route path="/home" element={<UserRoute><Home /></UserRoute>} />

        <Route path="/ai-search" element={
          <UserRoute>
            <AISearch />
          </UserRoute>
        } />

        <Route path="/search-name" element={
          <UserRoute>
            <SearchByName />
          </UserRoute>
        } />

        <Route path="/explore-gallery" element={
          <UserRoute>
            <ExploreGallery />
          </UserRoute>
        } />

        <Route path="/artifact/:id" element={
          <UserRoute>
            <ArtifactDetails />
          </UserRoute>
        } />

        {/* ---------- NEW USER PAGES ---------- */}

        <Route path="/profile" element={
          <UserRoute>
            <Profile />
          </UserRoute>
        } />

        <Route path="/history" element={
          <UserRoute>
            <SearchHistory />
          </UserRoute>
        } />

        {/* ---------- ADMIN AUTH ---------- */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ---------- ADMIN PAGES ---------- */}

        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />

        <Route path="/admin/menu" element={
          <AdminRoute>
            <AdminMenu />
          </AdminRoute>
        } />

        <Route path="/admin/add-artifact" element={
          <AdminRoute>
            <AddArtifact />
          </AdminRoute>
        } />

        <Route path="/admin/update-artifact" element={
          <AdminRoute>
            <UpdateArtifact />
          </AdminRoute>
        } />

        <Route path="/admin/delete-artifact" element={
          <AdminRoute>
            <DeleteArtifact />
          </AdminRoute>
        } />

        <Route path="/admin/view-artifacts" element={
          <AdminRoute>
            <ViewArtifacts />
          </AdminRoute>
        } />

        <Route path="/admin/view-users" element={
          <AdminRoute>
            <ViewUsers />
          </AdminRoute>
        } />

        <Route path="/admin/block-user" element={
          <AdminRoute>
            <BlockUser />
          </AdminRoute>
        } />

        <Route path="/admin/most-searched" element={
          <AdminRoute>
            <MostSearched />
          </AdminRoute>
        } />

        <Route path="/admin/feedback" element={
          <AdminRoute>
            <Feedback />
          </AdminRoute>
        } />

        <Route path="/admin/visitor-summary" element={
          <AdminRoute>
            <VisitorSummary />
          </AdminRoute>
        } />

        <Route path="/admin/museum-layout" element={
          <AdminRoute>
            <MuseumLayout />
          </AdminRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;