import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("profile");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordUpdating, setPasswordUpdating] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
        setUser(res.data);
      } catch (err) {
        console.error("Profile fetch failed", err);
        setError(t("Failed to load profile. Please check your connection or login again."));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChangePassword = async () => {
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage(t("Please fill all fields."));
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage(t("New password and confirm password should match."));
      return;
    }

    setPasswordUpdating(true);

    try {
      await axios.post(
        "http://localhost:5000/api/auth/change-password",
        {
          currentPassword,
          newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      setPasswordMessage(t("Password updated successfully."));
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordMessage(err?.response?.data?.message || t("Password update failed."));
    } finally {
      setPasswordUpdating(false);
    }
  };

  if (loading) return <div style={loadingContainer}>{t("Loading profile...")}</div>;

  if (error) return <div style={errorContainer}>{error}</div>;

  if (!user) return <div style={errorContainer}>{t("No profile data available.")}</div>;

  return (
    <div style={container}>
      <div style={card}>
        <div style={header}>
          <h2 style={title}>👤 {t("User Profile")}</h2>
          <span style={badge}>{user.role ? user.role.toUpperCase() : "VISITOR"}</span>
        </div>

        <div style={tabMenu}>
          <button
            style={{ ...tabButton, ...(activeTab === "profile" ? activeTabButton : {}) }}
            onClick={() => setActiveTab("profile")}
          >
            {t("Profile")}
          </button>
          <button
            style={{ ...tabButton, ...(activeTab === "security" ? activeTabButton : {}) }}
            onClick={() => setActiveTab("security")}
          >
            {t("Change Password")}
          </button>
        </div>

        {activeTab === "profile" ? (
          <>
            <div style={infoGrid}>
              <div style={infoItem}>
                <small style={label}>{t("Username")}</small>
                <strong>{user.name || "N/A"}</strong>
              </div>
              <div style={infoItem}>
                <small style={label}>{t("Email")}</small>
                <strong>{user.email || "N/A"}</strong>
              </div>
              <div style={infoItem}>
                <small style={label}>{t("Member Since")}</small>
                <strong>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Unknown"}</strong>
              </div>
              <div style={infoItem}>
                <small style={label}>{t("Searches")}</small>
                <strong>{user.searchCount ?? "--"}</strong>
              </div>
            </div>

            <p style={description}>
              {t("Welcome back, {{name}}. Your latest museum artifact search history and personalization settings are stored here for a faster discovery experience.", { name: user.name || "museum guest" })}
            </p>
          </>
        ) : (
          <div style={passwordCard}>
            <p style={description}>{t("Update your password securely to keep your account protected.")}</p>

            <input
              style={input}
              type="password"
              placeholder={t("Current password")}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <input
              style={input}
              type="password"
              placeholder={t("New password")}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              style={input}
              type="password"
              placeholder={t("Confirm new password")}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button style={saveBtn} onClick={handleChangePassword} disabled={passwordUpdating}>
              {passwordUpdating ? t("Updating...") : t("Save Password")}
            </button>
            {passwordMessage && <div style={statusMsg}>{passwordMessage}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;

const container = {
  minHeight: "100vh",
  padding: "28px",
  background: "linear-gradient(135deg, #f8ede4 0%, #f3e1cf 100%)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const card = {
  width: "100%",
  maxWidth: "660px",
  background: "#fff",
  boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
  borderRadius: "20px",
  padding: "24px",
  border: "1px solid #e6d3bf"
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "16px"
};

const title = {
  margin: 0,
  color: "#5b3a29",
  fontSize: "1.8rem"
};

const badge = {
  background: "#eab07a",
  color: "#5b3a29",
  padding: "6px 12px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "0.8rem"
};

const infoGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "12px",
  marginBottom: "16px"
};

const infoItem = {
  background: "#f8f0e6",
  borderRadius: "12px",
  padding: "12px 14px"
};

const label = {
  color: "#8f684f",
  fontSize: "0.78rem",
  textTransform: "uppercase",
  letterSpacing: "0.04em"
};

const description = {
  color: "#5a3f2f",
  lineHeight: 1.55,
  marginTop: "8px"
};

const tabMenu = {
  display: "flex",
  gap: "10px",
  marginBottom: "18px"
};

const tabButton = {
  flex: 1,
  border: "1px solid #d6bda7",
  borderRadius: "12px",
  padding: "10px 14px",
  background: "#f7ede5",
  color: "#5b3a29",
  cursor: "pointer",
  fontWeight: 600,
  transition: "all 0.15s ease"
};

const activeTabButton = {
  background: "#eab07a",
  color: "#422a1a",
  boxShadow: "0 8px 16px rgba(0,0,0,0.12)"
};

const passwordCard = {
  display: "flex",
  flexDirection: "column",
  gap: "10px"
};

const input = {
  width: "100%",
  border: "1px solid #d6bda7",
  borderRadius: "10px",
  padding: "12px",
  fontSize: "0.95rem"
};

const saveBtn = {
  border: "none",
  borderRadius: "12px",
  padding: "11px 14px",
  background: "#5b3a29",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 700,
  marginTop: "8px"
};

const statusMsg = {
  marginTop: "10px",
  color: "#5b3a29"
};

const errorContainer = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3e1cf",
  color: "#a32f26",
  fontWeight: 700,
  padding: "20px",
  textAlign: "center"
};

const loadingContainer = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3e1cf",
  color: "#5b3a29",
  fontWeight: 700
};