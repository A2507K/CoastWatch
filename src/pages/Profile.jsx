import { useEffect, useState } from "react";
import {
  User,
  Mail,
  MapPin,
  ShieldCheck,
  FileText,
  Edit3,
  Save,
  X,
  RefreshCw,
  Waves,
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import "./Profile.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const AUTH_URL = `${API_URL}/auth`;
const REPORT_URL = `${API_URL}/reports`;

function Profile() {
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    name: "",
    location: "",
    bio: "",
  });

  const token = localStorage.getItem("coastwatch_token");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        throw new Error("Please sign in to view your profile.");
      }

      const response = await fetch(`${AUTH_URL}/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load profile.");
      }

      const currentUser = data.user;

      setUser(currentUser);

      setForm({
        name: currentUser.name || "",
        location: currentUser.location || "",
        bio: currentUser.bio || "",
      });

      const reportResponse = await fetch(
        `${REPORT_URL}/my-reports`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const reportData = await reportResponse.json();

      if (!reportResponse.ok) {
        throw new Error(
          reportData.message || "Unable to load observations."
        );
      }

      const myReports = Array.isArray(reportData)
        ? reportData
        : reportData.reports || [];

      setReports(
        myReports.sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await fetch(`${AUTH_URL}/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      setUser(data.user);

      localStorage.setItem(
        "coastwatch_user",
        JSON.stringify(data.user)
      );

      setForm({
        name: data.user.name || "",
        location: data.user.location || "",
        bio: data.user.bio || "",
      });

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getClassName = (value) =>
    value?.toLowerCase().replace(/\s+/g, "-") || "";

  const getReportLocation = (location) => {
    if (typeof location === "string") {
      return location || "Location unavailable";
    }

    return location?.address || "Location unavailable";
  };

  const pendingCount = reports.filter(
    (report) => report.status?.toLowerCase() === "pending"
  ).length;

  const verifiedCount = reports.filter(
    (report) => report.status?.toLowerCase() === "verified"
  ).length;

  const rejectedCount = reports.filter(
    (report) => report.status?.toLowerCase() === "rejected"
  ).length;

  const statusGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "12px",
    width: "100%",
    margin: "24px 0",
  };

  const statusItemStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    padding: "18px 8px",
    minWidth: 0,
    borderRadius: "12px",
    background: "#eff9f6",
    color: "#167f75",
    textAlign: "center",
    boxSizing: "border-box",
  };

  const statusNumberStyle = {
    fontSize: "23px",
    fontWeight: "700",
    lineHeight: "1.2",
  };

  const statusLabelStyle = {
    fontSize: "13px",
    fontWeight: "600",
    color: "#687e7a",
  };

  if (loading) {
    return (
      <div className="profile-message">
        <RefreshCw size={28} className="loading-icon" />
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="profile-message profile-error">
        <p>{error}</p>
        <button onClick={fetchProfile}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <span className="profile-eyebrow">
            COASTWATCH ACCOUNT
          </span>

          <h1>My Profile</h1>

          <p>Manage your account and coastal contributions.</p>
        </div>

        {!editing && (
          <button
            className="profile-edit-btn"
            onClick={() => {
              setError("");
              setSuccess("");
              setEditing(true);
            }}
          >
            <Edit3 size={17} />
            Edit Profile
          </button>
        )}
      </div>

      {error && (
        <div className="profile-alert error">{error}</div>
      )}

      {success && (
        <div className="profile-alert success">{success}</div>
      )}

      <div className="profile-layout">
        {/* PROFILE INFORMATION */}

        <section className="profile-card profile-main-card">
          <div className="profile-cover">
            <Waves size={38} />
          </div>

          <div className="profile-avatar">
            {user?.profileImage ? (
              <img src={user.profileImage} alt={user.name} />
            ) : (
              <User size={42} />
            )}
          </div>

          <div className="profile-identity">
            <h2>{user?.name}</h2>

            <span className="profile-role">
              <ShieldCheck size={15} />
              {user?.role || "citizen"}
            </span>
          </div>

          {editing ? (
            <form className="profile-form" onSubmit={handleSave}>
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>

              <input
                type="email"
                value={user?.email || ""}
                disabled
              />

              <label>Location</label>

              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter your city or district"
              />

              <label>About Me</label>

              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Tell us something about yourself..."
                rows={4}
              />

              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={() => {
                    setEditing(false);

                    setForm({
                      name: user?.name || "",
                      location: user?.location || "",
                      bio: user?.bio || "",
                    });

                    setError("");
                  }}
                >
                  <X size={17} />
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="profile-detail">
                <Mail size={19} />

                <div>
                  <span>Email Address</span>
                  <p>{user?.email}</p>
                </div>
              </div>

              <div className="profile-detail">
                <MapPin size={19} />

                <div>
                  <span>Location</span>
                  <p>{user?.location || "Not provided"}</p>
                </div>
              </div>

              <div className="profile-detail">
                <User size={19} />

                <div>
                  <span>About Me</span>
                  <p>{user?.bio || "No bio added yet."}</p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* CONTRIBUTION ACTIVITY */}

        <section className="profile-card contribution-card">
          <div className="contribution-heading">
            <div>
              <span className="profile-eyebrow">
                YOUR ACTIVITY
              </span>

              <h2>My Observations</h2>

              <p>Coastal reports submitted by you.</p>
            </div>

            <div className="contribution-icon">
              <FileText size={24} />
            </div>
          </div>

          <div className="contribution-stat">
            <strong>{reports.length}</strong>
            <span>Total Observations</span>
          </div>

          {/* OBSERVATION STATUS CARDS */}

          <div style={statusGridStyle}>
            <div style={statusItemStyle}>
              <Clock size={21} />

              <strong style={statusNumberStyle}>
                {pendingCount}
              </strong>

              <span style={statusLabelStyle}>
                Pending
              </span>
            </div>

            <div style={statusItemStyle}>
              <CheckCircle size={21} />

              <strong style={statusNumberStyle}>
                {verifiedCount}
              </strong>

              <span style={statusLabelStyle}>
                Verified
              </span>
            </div>

            <div style={statusItemStyle}>
              <XCircle size={21} />

              <strong style={statusNumberStyle}>
                {rejectedCount}
              </strong>

              <span style={statusLabelStyle}>
                Rejected
              </span>
            </div>
          </div>

          {/* CONTRIBUTION HISTORY */}

          <div className="contribution-heading history-heading">
            <div>
              <h2>Contribution History</h2>
              <p>Your latest submitted observations.</p>
            </div>
          </div>

          {reports.length === 0 ? (
            <div className="no-contributions">
              <Waves size={35} />

              <h3>No observations yet</h3>

              <p>
                Your submitted coastal observations will appear here.
              </p>
            </div>
          ) : (
            <div className="my-reports-list">
              {reports.map((report) => (
                <article
                  className="my-report-item"
                  key={report._id}
                >
                  <div className="my-report-icon">
                    <Waves size={21} />
                  </div>

                  <div className="my-report-info">
                    <h3>{report.title}</h3>

                    <p>
                      <MapPin size={14} />
                      {getReportLocation(report.location)}
                    </p>

                    <span className="my-report-date">
                      <CalendarDays size={14} />
                      {formatDate(report.createdAt)}
                    </span>
                  </div>

                  <div className="my-report-tags">
                    <span
                      className={`report-status status-${getClassName(
                        report.status
                      )}`}
                    >
                      {report.status || "Pending"}
                    </span>

                    <span
                      className={`report-status severity-${getClassName(
                        report.severity
                      )}`}
                    >
                      {report.severity || "Not specified"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Profile;