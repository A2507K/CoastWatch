import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  FileText,
  ShieldCheck,
  Clock,
  XCircle,
  CheckCircle,
  Trash2,
  RefreshCw,
  Search,
  Waves,
} from "lucide-react";

import "./AdminPanel.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function AdminPanel() {
  const [activeTab, setActiveTab] = useState("overview");

  const [stats, setStats] = useState({
    totalReports: 0,
    pendingReports: 0,
    verifiedReports: 0,
    rejectedReports: 0,
  });

  const [reports, setReports] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("coastwatch_token");

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResponse, reportsResponse, usersResponse] =
        await Promise.all([
          fetch(`${API_URL}/reports/stats`, { headers }),
          fetch(`${API_URL}/reports`, { headers }),
          fetch(`${API_URL}/auth/users`, { headers }),
        ]);

      const statsData = await statsResponse.json();
      const reportsData = await reportsResponse.json();
      const usersData = await usersResponse.json();

      if (!statsResponse.ok) {
        throw new Error(statsData.message || "Unable to load statistics.");
      }

      if (!reportsResponse.ok) {
        throw new Error(reportsData.message || "Unable to load reports.");
      }

      if (!usersResponse.ok) {
        throw new Error(usersData.message || "Unable to load users.");
      }

      setStats({
        totalReports: statsData.totalReports ?? statsData.stats?.totalReports ?? 0,
        pendingReports: statsData.pendingReports ?? statsData.stats?.pendingReports ?? 0,
        verifiedReports: statsData.verifiedReports ?? statsData.stats?.verifiedReports ?? 0,
        rejectedReports: statsData.rejectedReports ?? statsData.stats?.rejectedReports ?? 0,
      });

      setReports(
        Array.isArray(reportsData)
          ? reportsData
          : reportsData.reports || []
      );

      setUsers(
        Array.isArray(usersData)
          ? usersData
          : usersData.users || []
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateReportStatus = async (reportId, status) => {
    try {
      setMessage("");
      setError("");

      const response = await fetch(
        `${API_URL}/reports/${reportId}/status`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to update report status.");
      }

      setMessage(`Report ${status.toLowerCase()} successfully.`);
      await fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteReport = async (reportId) => {
    try {
      setMessage("");
      setError("");

      const response = await fetch(`${API_URL}/reports/${reportId}`, {
        method: "DELETE",
        headers,
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to delete report.");
      }

      setMessage("Report deleted successfully.");
      await fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase();

    return (
      user.name?.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search) ||
      user.role?.toLowerCase().includes(search)
    );
  });

  const filteredReports = reports.filter((report) => {
    const search = searchTerm.toLowerCase();

    return (
      report.title?.toLowerCase().includes(search) ||
      report.category?.toLowerCase().includes(search) ||
      report.location?.address?.toLowerCase().includes(search) ||
      report.status?.toLowerCase().includes(search)
    );
  });

  const getReporterName = (report) => {
    if (typeof report.reportedBy === "object") {
      return report.reportedBy?.name || "Unknown user";
    }

    return "Unknown user";
  };

  const getLocation = (report) => {
    if (typeof report.location === "object") {
      return report.location?.address || "Location unavailable";
    }

    return report.location || "Location unavailable";
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "verified":
        return "verified";

      case "rejected":
        return "rejected";

      default:
        return "pending";
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <RefreshCw size={28} className="admin-spinner" />
        <p>Loading CoastWatch Admin Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <div className="admin-heading">
            <Waves size={28} />
            <h1>Admin Dashboard</h1>
          </div>

          <p>Manage coastal observations and community users.</p>
        </div>

        <button className="admin-refresh" onClick={fetchData}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {message && (
        <div className="admin-success-message">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="admin-error-message">
          <XCircle size={18} />
          {error}
        </div>
      )}

      <div className="admin-tabs">
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => {
            setActiveTab("overview");
            setSearchTerm("");
          }}
        >
          <LayoutDashboard size={18} />
          Overview
        </button>

        <button
          className={activeTab === "reports" ? "active" : ""}
          onClick={() => {
            setActiveTab("reports");
            setSearchTerm("");
          }}
        >
          <FileText size={18} />
          Reports
        </button>

        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => {
            setActiveTab("users");
            setSearchTerm("");
          }}
        >
          <Users size={18} />
          Users
        </button>
      </div>

      {activeTab === "overview" && (
        <section className="admin-overview">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-icon">
                <FileText />
              </div>
              <p>Total Reports</p>
              <h2>{stats.totalReports}</h2>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon pending-icon">
                <Clock />
              </div>
              <p>Pending Reports</p>
              <h2>{stats.pendingReports}</h2>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon verified-icon">
                <ShieldCheck />
              </div>
              <p>Verified Reports</p>
              <h2>{stats.verifiedReports}</h2>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon rejected-icon">
                <XCircle />
              </div>
              <p>Rejected Reports</p>
              <h2>{stats.rejectedReports}</h2>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon users-icon">
                <Users />
              </div>
              <p>Registered Users</p>
              <h2>{users.length}</h2>
            </div>
          </div>

          <div className="admin-section">
            <div className="admin-section-heading">
              <div>
                <h2>Recent Observations</h2>
                <p>Latest community-submitted coastal reports.</p>
              </div>

              <button
                className="admin-view-all"
                onClick={() => setActiveTab("reports")}
              >
                View All
              </button>
            </div>

            {reports.length === 0 ? (
              <div className="admin-empty">
                <FileText size={35} />
                <p>No observations available.</p>
              </div>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Observation</th>
                      <th>Location</th>
                      <th>Reported By</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {reports.slice(0, 5).map((report) => (
                      <tr key={report._id}>
                        <td>{report.title}</td>
                        <td>{getLocation(report)}</td>
                        <td>{getReporterName(report)}</td>
                        <td>
                          <span
                            className={`admin-status ${getStatusClass(
                              report.status
                            )}`}
                          >
                            {report.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === "reports" && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Manage Observations</h2>
              <p>Review, verify, reject or delete community reports.</p>
            </div>

            <div className="admin-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {filteredReports.length === 0 ? (
            <div className="admin-empty">
              <FileText size={35} />
              <p>No reports found.</p>
            </div>
          ) : (
            <div className="admin-report-list">
              {filteredReports.map((report) => (
                <div className="admin-report-card" key={report._id}>
                  <div className="admin-report-info">
                    <div className="admin-report-title">
                      <h3>{report.title}</h3>

                      <span
                        className={`admin-status ${getStatusClass(
                          report.status
                        )}`}
                      >
                        {report.status || "Pending"}
                      </span>
                    </div>

                    <p>
                      <strong>Category:</strong>{" "}
                      {report.category || "Not specified"}
                    </p>

                    <p>
                      <strong>Location:</strong> {getLocation(report)}
                    </p>

                    <p>
                      <strong>Severity:</strong>{" "}
                      {report.severity || "Not specified"}
                    </p>

                    <p>
                      <strong>Reported by:</strong>{" "}
                      {getReporterName(report)}
                    </p>

                    <p className="admin-report-description">
                      {report.description}
                    </p>
                  </div>

                  <div className="admin-report-actions">
                    {report.status !== "Verified" && (
                      <button
                        className="admin-verify-btn"
                        onClick={() =>
                          updateReportStatus(report._id, "Verified")
                        }
                      >
                        <CheckCircle size={16} />
                        Verify
                      </button>
                    )}

                    {report.status !== "Rejected" && (
                      <button
                        className="admin-reject-btn"
                        onClick={() =>
                          updateReportStatus(report._id, "Rejected")
                        }
                      >
                        <XCircle size={16} />
                        Reject
                      </button>
                    )}

                    <button
                      className="admin-delete-btn"
                      onClick={() => deleteReport(report._id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "users" && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Registered Users</h2>
              <p>View community members and administrator accounts.</p>
            </div>

            <div className="admin-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="admin-empty">
              <Users size={35} />
              <p>No users found.</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span
                          className={`admin-role ${
                            user.role === "admin" ? "admin-role-admin" : ""
                          }`}
                        >
                          {user.role || "citizen"}
                        </span>
                      </td>
                      <td>
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default AdminPanel;