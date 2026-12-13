import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Waves, User, Mail, Lock, MapPin, UserPlus } from "lucide-react";
import "./Auth.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth`;

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      localStorage.setItem("coastwatch_token", data.token);
      localStorage.setItem("coastwatch_user", JSON.stringify(data.user));

      navigate("/submit-report");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Waves size={30} />
          <h2>CoastWatch</h2>
        </div>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join your community and help protect our coastlines.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <div className="auth-input">
            <User size={18} />
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="auth-input">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Create a password (minimum 6 characters)"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          <label>Location</label>
          <div className="auth-input">
            <MapPin size={18} />
            <input
              type="text"
              name="location"
              placeholder="Your city or district"
              value={form.location}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            <UserPlus size={18} />
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;