import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Waves,
  MapPin,
  Navigation,
  Send,
  ArrowLeft,
  ImagePlus,
  Video,
  X,
} from "lucide-react";
import "./SubmitReport.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/reports`;

function SubmitReport() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Coastal Erosion",
    severity: "Moderate",
    address: "",
    latitude: "",
    longitude: "",
  });

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [videoPreviews, setVideoPreviews] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Generate image previews
  useEffect(() => {
    const urls = images.map((image) =>
      URL.createObjectURL(image)
    );

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Generate video previews
  useEffect(() => {
    const urls = videos.map((video) =>
      URL.createObjectURL(video)
    );

    setVideoPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [videos]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Select images
  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    setError("");

    if (images.length + selectedFiles.length > 5) {
      setError("You can upload a maximum of 5 images.");
      e.target.value = "";
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    for (const file of selectedFiles) {
      if (!allowedTypes.includes(file.type)) {
        setError("Only JPG, JPEG, PNG and WEBP images are allowed.");
        e.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Each image must be smaller than 5 MB.");
        e.target.value = "";
        return;
      }
    }

    setImages((prev) => [...prev, ...selectedFiles]);
    e.target.value = "";
  };

  // Select videos
  const handleVideoChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    setError("");

    if (videos.length + selectedFiles.length > 2) {
      setError("You can upload a maximum of 2 videos.");
      e.target.value = "";
      return;
    }

    const allowedTypes = [
      "video/mp4",
      "video/quicktime",
      "video/webm",
    ];

    for (const file of selectedFiles) {
      if (!allowedTypes.includes(file.type)) {
        setError("Only MP4, MOV and WEBM videos are allowed.");
        e.target.value = "";
        return;
      }

      if (file.size > 50 * 1024 * 1024) {
        setError("Each video must be smaller than 50 MB.");
        e.target.value = "";
        return;
      }
    }

    setVideos((prev) => [...prev, ...selectedFiles]);
    e.target.value = "";
  };

  // Remove selected image
  const removeImage = (index) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Remove selected video
  const removeVideo = (index) => {
    setVideos((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString(),
        }));

        setError("");
      },
      () => {
        setError("Unable to get your location. Please enter it manually.");
      }
    );
  };

  // Submit observation
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("coastwatch_token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("severity", form.severity);

      formData.append(
        "location",
        JSON.stringify({
          address: form.address,
          latitude: Number(form.latitude),
          longitude: Number(form.longitude),
        })
      );

      // Append images
      images.forEach((image) => {
        formData.append("images", image);
      });

      // Append videos
      videos.forEach((video) => {
        formData.append("videos", video);
      });

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit observation.");
      }

      setSuccess("Your coastal observation was submitted successfully!");

      setTimeout(() => {
        navigate("/reports");
      }, 1500);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submit-page">
      <div className="submit-container">

        <Link to="/" className="submit-back">
          <ArrowLeft size={17} />
          Back to Overview
        </Link>

        <div className="submit-heading">
          <div className="submit-icon">
            <Waves size={28} />
          </div>

          <span className="section-kicker">
            COMMUNITY CONTRIBUTION
          </span>

          <h1>Submit a Coastal Observation</h1>

          <p>
            Share what you observe along the coastline.
            Your contribution helps document environmental changes.
          </p>
        </div>

        <form className="submit-form" onSubmit={handleSubmit}>

          <div className="submit-section-title">
            <h2>Observation Details</h2>
            <p>Tell us what you noticed.</p>
          </div>

          <label>Observation Title</label>
          <input
            type="text"
            name="title"
            placeholder="Example: Coastal erosion at Juhu Beach"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option>Coastal Erosion</option>
            <option>Coastal Flooding</option>
            <option>Shoreline Change</option>
            <option>High Waves</option>
            <option>Other</option>
          </select>

          <label>Severity Level</label>
          <select
            name="severity"
            value={form.severity}
            onChange={handleChange}
            required
          >
            <option>Low</option>
            <option>Moderate</option>
            <option>High</option>
            <option>Critical</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe what you observed..."
            rows="5"
            value={form.description}
            onChange={handleChange}
            required
          />

          {/* Image Upload */}
          <div className="submit-section-title">
            <h2>Observation Images</h2>
            <p>Upload photographs of the coastal changes you noticed.</p>
          </div>

          <label className="image-upload-label">
            <ImagePlus size={20} />
            Choose Images (Maximum 5)
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleImageChange}
              hidden
            />
          </label>

          <div className="image-preview-grid">
            {previews.map((preview, index) => (
              <div className="image-preview-item" key={preview}>
                <img
                  src={preview}
                  alt={`Observation ${index + 1}`}
                />

                <button
                  type="button"
                  className="remove-image-button"
                  onClick={() => removeImage(index)}
                  aria-label={`Remove image ${index + 1}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>

          <p className="image-upload-note">
            JPG, PNG or WEBP · Maximum 5 MB per image.
          </p>

          {/* Video Upload */}
          <div className="submit-section-title">
            <h2>Observation Videos</h2>
            <p>
              Upload videos showing coastal changes, flooding or erosion.
            </p>
          </div>

          <label className="image-upload-label">
            <Video size={20} />
            Choose Videos (Maximum 2)
            <input
              type="file"
              accept="video/mp4,video/quicktime,video/webm"
              multiple
              onChange={handleVideoChange}
              hidden
            />
          </label>

          <div className="image-preview-grid">
            {videoPreviews.map((preview, index) => (
              <div className="image-preview-item" key={preview}>
                <video
                  src={preview}
                  controls
                  muted
                  preload="metadata"
                />

                <button
                  type="button"
                  className="remove-image-button"
                  onClick={() => removeVideo(index)}
                  aria-label={`Remove video ${index + 1}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>

          <p className="image-upload-note">
            MP4, MOV or WEBM · Maximum 50 MB per video.
          </p>

          {/* Location */}
          <div className="submit-section-title location-title">
            <h2>Observation Location</h2>
            <p>Where did you observe this coastal change?</p>
          </div>

          <label>Location / Address</label>

          <div className="submit-location-input">
            <MapPin size={18} />

            <input
              type="text"
              name="address"
              placeholder="Example: Juhu Beach, Mumbai, Maharashtra"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="button"
            className="location-button"
            onClick={getCurrentLocation}
          >
            <Navigation size={17} />
            Use My Current Location
          </button>

          <div className="coordinate-grid">
            <div>
              <label>Latitude</label>
              <input
                type="number"
                name="latitude"
                step="any"
                placeholder="e.g. 19.0760"
                value={form.latitude}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Longitude</label>
              <input
                type="number"
                name="longitude"
                step="any"
                placeholder="e.g. 72.8777"
                value={form.longitude}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {error && (
            <div className="submit-error">{error}</div>
          )}

          {success && (
            <div className="submit-success">{success}</div>
          )}

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            <Send size={18} />
            {loading ? "Submitting..." : "Submit Observation"}
          </button>

        </form>

        <p className="submit-note">
          Your observation will be stored in CoastWatch for community monitoring.
        </p>

      </div>
    </div>
  );
}

export default SubmitReport;