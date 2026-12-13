import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  CalendarDays,
  AlertTriangle,
  RefreshCw,
  Waves,
} from "lucide-react";

import "./CommunityReports.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/reports`;

function CommunityReports() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("");

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (search.trim()) params.append("search", search.trim());
      if (category) params.append("category", category);
      if (severity) params.append("severity", severity);

      const response = await fetch(`${API_URL}?${params.toString()}`);

      if (!response.ok) {
        throw new Error("Unable to load community observations.");
      }

      const data = await response.json();

      setReports(data.reports || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchReports, 350);

    return () => clearTimeout(timer);
  }, [search, category, severity]);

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

  const getImageUrl = (images) => {
    if (!Array.isArray(images) || images.length === 0) return null;

    const firstImage = images[0];

    return typeof firstImage === "string"
      ? firstImage
      : firstImage?.url || null;
  };

  return (
    <div className="community-reports">

      <div className="reports-header">
        <div>
          <h1>Community Observations</h1>
          <p>
            Explore coastal issues and observations reported by the community.
          </p>
        </div>

        <div className="reports-count">
          <Waves size={18} />
          <span>{reports.length} Observations</span>
        </div>
      </div>

      <div className="reports-filters">

        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search observations or locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Coastal Erosion">Coastal Erosion</option>
          <option value="Coastal Flooding">Coastal Flooding</option>
          <option value="Shoreline Change">Shoreline Change</option>
          <option value="High Waves">High Waves</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        >
          <option value="">All Severity Levels</option>
          <option value="Low">Low</option>
          <option value="Moderate">Moderate</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

      </div>

      {loading && (
        <div className="reports-message">
          <RefreshCw size={25} className="loading-icon" />
          <p>Loading community observations...</p>
        </div>
      )}

      {!loading && error && (
        <div className="reports-message error-message">
          <AlertTriangle size={28} />
          <p>{error}</p>
          <button onClick={fetchReports}>Try Again</button>
        </div>
      )}

      {!loading && !error && reports.length === 0 && (
        <div className="reports-message">
          <Waves size={35} />
          <h3>No observations found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}

      {!loading && !error && reports.length > 0 && (
        <div className="reports-grid">

          {reports.map((report) => {
            const imageUrl = getImageUrl(report.images);

            return (
              <article className="report-card" key={report._id}>

                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={report.title || "Coastal observation"}
                    className="report-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextElementSibling.style.display = "flex";
                    }}
                  />
                ) : null}

                <div
                  className="report-image report-image-placeholder"
                  style={{ display: imageUrl ? "none" : "flex" }}
                >
                  <Waves size={42} />
                  <span>CoastWatch Observation</span>
                </div>

                <div className="report-content">

                  <div className="report-tags">
                    <span className="report-tag">
                      {report.category}
                    </span>

                    <span
                      className={`report-status status-${getClassName(
                        report.status
                      )}`}
                    >
                      {report.status || "Pending"}
                    </span>
                  </div>

                  <h3>{report.title}</h3>

                  <p className="report-description">
                    {report.description}
                  </p>

                  <div className="report-meta">

                    <span>
                      <MapPin size={15} />
                      {report.location?.address || "Location unavailable"}
                    </span>

                    <span>
                      <CalendarDays size={15} />
                      {formatDate(report.createdAt)}
                    </span>

                  </div>

                  <div className="report-footer">

                    <span className="report-reporter">
                      Reported by:{" "}
                      {report.reportedBy?.name || "Community Member"}
                    </span>

                    <span
                      className={`report-status severity-${getClassName(
                        report.severity
                      )}`}
                    >
                      {report.severity}
                    </span>

                  </div>

                  <button
                    className="view-details-btn"
                    onClick={() => navigate(`/reports/${report._id}`)}
                  >
                    View Details →
                  </button>

                </div>

              </article>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default CommunityReports;