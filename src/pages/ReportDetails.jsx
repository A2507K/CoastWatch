import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  User,
  ShieldCheck,
  Clock,
  XCircle,
  CheckCircle,
  AlertTriangle,
  Waves,
  MessageSquare,
  RefreshCw,
  Video,
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/reports`;

function ReportDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentText, setCommentText] = useState("");
const [commentLoading, setCommentLoading] = useState(false);
const [commentMessage, setCommentMessage] = useState("");
const [commentError, setCommentError] = useState("");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load report details.");
        }

        const reportData = data.report || data.data || data;

        if (!reportData || !reportData._id) {
          throw new Error("Report details could not be found.");
        }

        setReport(reportData);
      } catch (err) {
        console.error("Report details error:", err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchReport();
  }, [id]);

const handleCommentSubmit = async (e) => {
  e.preventDefault();

  const text = commentText.trim();

  if (!text) {
    setCommentError("Please enter a comment.");
    return;
  }

  const token = localStorage.getItem("coastwatch_token");

  if (!token) {
    setCommentError("Please log in to submit a comment.");
    return;
  }

  try {
    setCommentLoading(true);
    setCommentError("");
    setCommentMessage("");

    const response = await fetch(`${API_URL}/${id}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to submit comment.");
    }

    setReport((previous) => ({
      ...previous,
      comments: data.comments || previous.comments || [],
    }));

    setCommentText("");
    setCommentMessage("Your comment was submitted successfully!");
  } catch (err) {
    console.error("Comment submission error:", err);
    setCommentError(err.message || "Something went wrong.");
  } finally {
    setCommentLoading(false);
  }
};

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "verified":
        return <CheckCircle size={18} />;
      case "rejected":
        return <XCircle size={18} />;
      default:
        return <Clock size={18} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "verified":
        return "#15803d";
      case "rejected":
        return "#dc2626";
      default:
        return "#b45309";
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case "critical":
        return "#dc2626";
      case "high":
        return "#ea580c";
      case "moderate":
        return "#ca8a04";
      default:
        return "#15803d";
    }
  };

  const pageStyle = {
    maxWidth: "1050px",
    margin: "0 auto",
    padding: "35px 24px",
    color: "#173b43",
  };

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e2e8e8",
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
  };

  const labelStyle = {
    color: "#718096",
    fontSize: "13px",
    marginBottom: "7px",
  };

  const valueStyle = {
    color: "#173b43",
    fontSize: "15px",
    fontWeight: "600",
  };

  if (loading) {
    return (
      <div style={{ ...pageStyle, textAlign: "center", paddingTop: "100px" }}>
        <RefreshCw
          size={35}
          style={{ animation: "spin 1s linear infinite" }}
        />
        <h3>Loading observation details...</h3>
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...pageStyle, textAlign: "center", paddingTop: "70px" }}>
        <AlertTriangle size={45} color="#dc2626" />
        <h2>Unable to load report</h2>
        <p style={{ color: "#718096" }}>{error}</p>

        <button
          onClick={() => navigate("/reports")}
          style={{
            padding: "12px 22px",
            background: "#087f8c",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          Back to Observations
        </button>
      </div>
    );
  }

  const location =
    typeof report.location === "string"
      ? report.location
      : report.location?.address || "Location not provided";

  const reporter =
    report.reportedBy?.name ||
    report.reportedBy?.username ||
    "Community member";

  const images = Array.isArray(report.images) ? report.images : [];
  const videos = Array.isArray(report.videos) ? report.videos : [];

  return (
    <div style={pageStyle}>
      <button
        onClick={() => navigate("/reports")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          border: "none",
          background: "transparent",
          color: "#087f8c",
          fontWeight: "600",
          cursor: "pointer",
          marginBottom: "25px",
          fontSize: "15px",
        }}
      >
        <ArrowLeft size={19} />
        Back to Observations
      </button>

      {/* Header */}
      <div style={{ marginBottom: "25px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: "#087f8c",
            fontSize: "13px",
            fontWeight: "700",
            letterSpacing: "1px",
            marginBottom: "12px",
          }}
        >
          <Waves size={18} />
          COASTWATCH OBSERVATION
        </div>

        <h1 style={{ fontSize: "30px", margin: "0 0 12px" }}>
          {report.title}
        </h1>

        <p style={{ color: "#718096", margin: 0 }}>
          Detailed information about this community coastal observation.
        </p>
      </div>

      {/* Status and severity */}
      <div
        style={{
          ...cardStyle,
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          alignItems: "center",
        }}
      >
        <div>
          <div style={labelStyle}>REPORT STATUS</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              color: getStatusColor(report.status),
              fontWeight: "700",
              textTransform: "capitalize",
            }}
          >
            {getStatusIcon(report.status)}
            {report.status || "Pending"}
          </div>
        </div>

        <div>
          <div style={labelStyle}>SEVERITY LEVEL</div>
          <span
            style={{
              color: getSeverityColor(report.severity),
              fontWeight: "700",
              textTransform: "capitalize",
            }}
          >
            {report.severity || "Not specified"}
          </span>
        </div>

        <div>
          <div style={labelStyle}>CATEGORY</div>
          <div style={valueStyle}>
            {report.category || "Not specified"}
          </div>
        </div>
      </div>

      {/* Description */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>Observation Description</h3>
        <p
          style={{
            color: "#53666b",
            lineHeight: "1.8",
            whiteSpace: "pre-wrap",
            marginBottom: 0,
          }}
        >
          {report.description || "No description provided."}
        </p>
      </div>

      {/* Location and reporter */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <MapPin size={23} color="#087f8c" />
          <h3>Location</h3>
          <p style={valueStyle}>{location}</p>

          {report.location?.latitude != null &&
            report.location?.longitude != null && (
              <p style={{ color: "#718096", fontSize: "13px" }}>
                Latitude: {report.location.latitude}
                <br />
                Longitude: {report.location.longitude}
              </p>
            )}
        </div>

        <div style={cardStyle}>
          <User size={23} color="#087f8c" />
          <h3>Reported By</h3>
          <p style={valueStyle}>{reporter}</p>
        </div>

        <div style={cardStyle}>
          <CalendarDays size={23} color="#087f8c" />
          <h3>Reported On</h3>
          <p style={valueStyle}>{formatDate(report.createdAt)}</p>
        </div>
      </div>

      {/* Images */}
      {images.length > 0 && (
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0 }}>Observation Images</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "15px",
            }}
          >
            {images.map((image, index) => {
              const imageUrl =
                typeof image === "string" ? image : image?.url;

              return imageUrl ? (
                <img
                  key={index}
                  src={imageUrl}
                  alt={`Observation ${index + 1}`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
              ) : null;
            })}
          </div>
        </div>
      )}

      {/* Videos */}
      {videos.length > 0 && (
        <div style={cardStyle}>
          <h3
            style={{
              marginTop: 0,
              display: "flex",
              alignItems: "center",
              gap: "9px",
            }}
          >
            <Video size={21} color="#087f8c" />
            Observation Videos
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {videos.map((video, index) => {
              const videoUrl =
                typeof video === "string" ? video : video?.url;

              return videoUrl ? (
                <div key={index}>
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    style={{
                      width: "100%",
                      maxHeight: "350px",
                      background: "#000",
                      borderRadius: "12px",
                    }}
                  >
                    <source src={videoUrl} />
                    Your browser does not support video playback.
                  </video>

                  <p
                    style={{
                      color: "#718096",
                      fontSize: "13px",
                      marginTop: "8px",
                    }}
                  >
                    Observation video {index + 1}
                  </p>
                </div>
              ) : null;
            })}
          </div>
        </div>
      )}

      {/* Comments */}
<div style={cardStyle}>
  <h3
    style={{
      display: "flex",
      alignItems: "center",
      gap: "9px",
      marginTop: 0,
    }}
  >
    <MessageSquare size={20} />
    Comments and Updates ({report.comments?.length || 0})
  </h3>

  {/* Existing comments */}
  {report.comments?.length > 0 ? (
    report.comments.map((comment, index) => (
      <div
        key={comment._id || index}
        style={{
          padding: "15px 0",
          borderBottom: "1px solid #edf1f1",
        }}
      >
        <p style={{ margin: "0 0 7px", fontWeight: "600" }}>
          {comment.user?.name || comment.name || "CoastWatch"}
        </p>

        <p
          style={{
            margin: "0 0 7px",
            color: "#53666b",
            lineHeight: "1.6",
          }}
        >
          {comment.text || comment.message}
        </p>

        {comment.createdAt && (
          <small style={{ color: "#94a3a8" }}>
            {formatDate(comment.createdAt)}
          </small>
        )}
      </div>
    ))
  ) : (
    <p style={{ color: "#718096" }}>
      No comments yet. Be the first to share an update!
    </p>
  )}

  {/* Submit comment form */}
  <form
    onSubmit={handleCommentSubmit}
    style={{ marginTop: "25px" }}
  >
    <h4 style={{ marginBottom: "12px" }}>
      Add a Comment
    </h4>

    <textarea
      value={commentText}
      onChange={(e) => setCommentText(e.target.value)}
      placeholder="Share your observations or updates about this coastal report..."
      rows={4}
      maxLength={1000}
      disabled={commentLoading}
      style={{
        width: "100%",
        padding: "14px",
        border: "1px solid #d5e0e0",
        borderRadius: "10px",
        resize: "vertical",
        fontSize: "14px",
        fontFamily: "inherit",
        boxSizing: "border-box",
        outlineColor: "#087f8c",
      }}
    />

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "8px",
      }}
    >
      <small style={{ color: "#94a3a8" }}>
        {commentText.length}/1000 characters
      </small>

      <button
        type="submit"
        disabled={commentLoading || !commentText.trim()}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "12px 20px",
          background:
            commentLoading || !commentText.trim()
              ? "#94a3a8"
              : "#087f8c",
          color: "#ffffff",
          border: "none",
          borderRadius: "8px",
          cursor:
            commentLoading || !commentText.trim()
              ? "not-allowed"
              : "pointer",
          fontWeight: "600",
          marginTop: "10px",
        }}
      >
        <MessageSquare size={17} />

        {commentLoading ? "Submitting..." : "Submit Comment"}
      </button>
    </div>

    {commentMessage && (
      <p style={{ color: "#15803d", fontSize: "14px" }}>
        {commentMessage}
      </p>
    )}

    {commentError && (
      <p style={{ color: "#dc2626", fontSize: "14px" }}>
        {commentError}
      </p>
    )}
  </form>
</div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#718096",
          fontSize: "13px",
        }}
      >
        <ShieldCheck
          size={19}
          style={{ verticalAlign: "middle", marginRight: "6px" }}
        />
        CoastWatch Community Coastal Observatory
      </div>
    </div>
  );
}

export default ReportDetails;