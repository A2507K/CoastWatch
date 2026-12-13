import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Waves,
  MapPin,
  Plus,
  ArrowUpRight,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Droplets,
  Camera,
  ChevronRight,
  Menu,
  X,
  Wind,
  Globe2,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import "leaflet/dist/leaflet.css";
import "./App.css";

import CommunityReports from "./pages/CommunityReports";
import Login from "./pages/Login";
import SubmitReport from "./pages/SubmitReport";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";
import ReportDetails from "./pages/ReportDetails";
import CoastalMap from "./pages/CoastalMap";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const navigation = [
  { label: "Overview", path: "/", icon: Activity },
  { label: "Coastal Explorer", path: "/map", icon: Globe2 },
  { label: "Observations", path: "/reports", icon: Camera },
  { label: "Submit Observation", path: "/submit-report", icon: Plus },
];


function getUserInitials() {
  try {
    const storedUser = localStorage.getItem("coastwatch_user");

    if (!storedUser) return "U";

    const user = JSON.parse(storedUser);

    const name =
      user.name ||
      user.fullName ||
      user.username ||
      user.email?.split("@")[0] ||
      "";

    const parts = name.trim().split(/\s+/).filter(Boolean);

    if (parts.length === 0) return "U";

    if (parts.length === 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }

    return (
      parts[0][0] + parts[1][0]
    ).toUpperCase();

  } catch (error) {
    return "U";
  }
}
// NAVIGATION
function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLoggedIn = Boolean(
    localStorage.getItem("coastwatch_token")
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("coastwatch_token");
    localStorage.removeItem("coastwatch_user");

    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <header className={`main-navigation ${menuOpen ? "menu-open" : ""}`}>

      <NavLink to="/" className="logo">
        <div className="logo-symbol">
          <Waves size={25} />
        </div>

        <div>
          <h1>CoastWatch</h1>
        </div>
      </NavLink>

      <button
        type="button"
        className="mobile-menu"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      <nav className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "selected" : ""}`
              }
            >
              <Icon size={16} />
              {item.label}
            </NavLink>
          );
        })}

        <div className="nav-account">

          {isLoggedIn ? (
            <>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `nav-link account-profile ${isActive ? "selected" : ""}`
                }
              >
                <div className="profile-avatar">
                  {getUserInitials()}
                </div>               
                 <span>My Profile</span>
              </NavLink>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className="nav-link">
              Login
            </NavLink>
          )}

        </div>

      </nav>

      <div className="nav-status">
        <span className="status-dot" />
        COMMUNITY MONITORING DATA
      </div>

    </header>
  );
}

// LOCATION HELPER

function getLocationName(report) {
  if (
    typeof report.location === "object" &&
    report.location !== null
  ) {
    return report.location.address || "Location unavailable";
  }

  return report.location || "Location unavailable";
}

// DATE HELPER

function getDateLabel(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// RECENT REPORTS

function ReportList({ reports }) {
  if (reports.length === 0) {
    return (
      <div className="observation-list">
        <p>No community observations available yet.</p>
      </div>
    );
  }

  return (
    <div className="observation-list">
      {reports.slice(0, 3).map((report) => {
        const severity = (
          report.severity || "Low"
        ).toLowerCase();

        return (
          <div
            className="observation-item"
            key={report._id}
          >
            <div className={`observation-marker ${severity}`}>
              <Waves size={17} />
            </div>

            <div className="observation-info">
              <strong>{report.title}</strong>

              <span>
                <MapPin size={12} />
                {getLocationName(report)}
              </span>

              <small>
                {getDateLabel(report.createdAt)}
              </small>
            </div>

            <span className={`severity-tag ${severity}`}>
              {report.severity || "Low"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ANALYTICS CHART

function TrendChart({ chartData }) {
  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={225}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient
              id="reportGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#268d91"
                stopOpacity={0.28}
              />

              <stop
                offset="95%"
                stopColor="#268d91"
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e9eeee"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#87999b",
              fontSize: 11,
            }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#87999b",
              fontSize: 11,
            }}
          />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="reports"
            stroke="#268d91"
            strokeWidth={3}
            fill="url(#reportGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// CHART DATA

function createChartData(reports) {
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();

    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    months.push({
      month: date.toLocaleString("en-IN", {
        month: "short",
      }),
      year: date.getFullYear(),
      reports: 0,
      monthNumber: date.getMonth(),
    });
  }

  reports.forEach((report) => {
    if (!report.createdAt) return;

    const reportDate = new Date(report.createdAt);

    const matchingMonth = months.find(
      (item) =>
        item.monthNumber === reportDate.getMonth() &&
        item.year === reportDate.getFullYear()
    );

    if (matchingMonth) {
      matchingMonth.reports += 1;
    }
  });

  return months;
}

// DASHBOARD

function Dashboard() {
  const [reports, setReports] = useState([]);

  const [stats, setStats] = useState({
    totalReports: 0,
    verifiedReports: 0,
    monitoredLocations: 0,
    riskObservations: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem(
        "coastwatch_token"
      );

      const headers = token
        ? { Authorization: `Bearer ${token}` }
        : {};

      const [
        reportsResponse,
        statsResponse,
      ] = await Promise.all([
        fetch(`${API_URL}/reports`, { headers }),
        fetch(`${API_URL}/reports/stats`, { headers }),
      ]);

      const reportsData = await reportsResponse.json();
      const statsData = await statsResponse.json();

      if (!reportsResponse.ok) {
        throw new Error(
          reportsData.message ||
          "Unable to load community reports."
        );
      }

      if (!statsResponse.ok) {
        throw new Error(
          statsData.message ||
          "Unable to load dashboard statistics."
        );
      }

      const reportList = Array.isArray(reportsData)
        ? reportsData
        : reportsData.reports || [];

      const statsResult = statsData.stats || statsData;

      const uniqueLocations = new Set(
        reportList
          .map((report) => getLocationName(report))
          .filter(
            (location) =>
              location !== "Location unavailable"
          )
      );

      const riskCount = reportList.filter(
        (report) =>
          report.severity === "High" ||
          report.severity === "Critical"
      ).length;

      setReports(reportList);

      setStats({
        totalReports:
          statsResult.totalReports ?? reportList.length,

        verifiedReports:
          statsResult.verifiedReports ??
          reportList.filter(
            (report) => report.status === "Verified"
          ).length,

        monitoredLocations: uniqueLocations.size,

        riskObservations: riskCount,
      });

    } catch (err) {
      setError(
        err.message || "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const chartData = createChartData(reports);

  return (
    <div className="page-content">

      <section className="intro-section">
        <div>
          <div className="intro-label">
            <span className="status-dot" />
            COMMUNITY COASTAL OBSERVATORY
          </div>

          <h1>
            Understanding our changing coastlines.
          </h1>

          <p>
            Explore community observations, track coastal changes
            and contribute to a better understanding of our
            changing shores.
          </p>
        </div>

        <NavLink
          to="/submit-report"
          className="report-button"
        >
          <Plus size={18} />
          Report Coastal Change
          <ArrowUpRight size={16} />
        </NavLink>
      </section>

      {error && (
        <div className="admin-error-message">
          {error}
          <button onClick={fetchDashboardData}>
            Retry
          </button>
        </div>
      )}

      <section className="metrics-grid">

        <div className="metric-card">
          <div className="metric-heading">
            <span>COMMUNITY REPORTS</span>
            <Camera size={19} />
          </div>

          <h2>{loading ? "..." : stats.totalReports}</h2>
          <p>Reports submitted by the community</p>
        </div>

        <div className="metric-card">
          <div className="metric-heading">
            <span>MONITORED LOCATIONS</span>
            <MapPin size={19} />
          </div>

          <h2>
            {loading ? "..." : stats.monitoredLocations}
          </h2>

          <p>Unique reported locations</p>
        </div>

        <div className="metric-card">
          <div className="metric-heading">
            <span>VERIFIED REPORTS</span>
            <ShieldCheck size={19} />
          </div>

          <h2>
            {loading ? "..." : stats.verifiedReports}
          </h2>

          <p>Reports verified by administrators</p>
        </div>

        <div className="metric-card risk-metric">
          <div className="metric-heading">
            <span>RISK OBSERVATIONS</span>
            <AlertTriangle size={19} />
          </div>

          <h2>
            {loading ? "..." : stats.riskObservations}
          </h2>

          <p>High and critical severity reports</p>
        </div>

      </section>

      <section className="monitoring-grid">

        <div className="panel map-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">
                GEOGRAPHIC MONITORING
              </span>

              <h2>Coastal observation map</h2>

              <p>
                Locations from community-submitted reports
              </p>
            </div>

            <NavLink to="/map" className="text-link">
              Explore map
              <ArrowUpRight size={15} />
            </NavLink>
          </div>

          <CoastalMap reports={reports} />
        </div>

        <div className="panel observations-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">
                FIELD OBSERVATIONS
              </span>

              <h2>Recent reports</h2>

              <p>
                Latest community-submitted reports
              </p>
            </div>

            <NavLink to="/reports" className="small-arrow">
              <ChevronRight size={19} />
            </NavLink>
          </div>

          {loading ? (
            <p>Loading observations...</p>
          ) : (
            <ReportList
              reports={[...reports].sort(
                (a, b) =>
                  new Date(b.createdAt || 0) -
                  new Date(a.createdAt || 0)
              )}
            />
          )}

          <NavLink
            to="/reports"
            className="all-reports-link"
          >
            View all observations
            <ArrowUpRight size={15} />
          </NavLink>
        </div>

      </section>

      <section className="insights-grid">

        <div className="panel trend-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">
                OBSERVATION ANALYTICS
              </span>

              <h2>Reporting activity over time</h2>

              <p>
                Monthly community report counts from MongoDB
              </p>
            </div>

            <span className="chart-period">
              LAST 6 MONTHS
            </span>
          </div>

          <TrendChart chartData={chartData} />
        </div>

        <div className="panel focus-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">
                MONITORING CATEGORIES
              </span>

              <h2>What we observe</h2>

              <p>
                Key coastal environmental indicators
              </p>
            </div>
          </div>

          <div className="focus-row">
            <div className="focus-symbol ocean">
              <Waves size={20} />
            </div>

            <div>
              <strong>Coastal erosion</strong>
              <span>Shoreline retreat and sand loss</span>
            </div>

            <ChevronRight size={17} />
          </div>

          <div className="focus-row">
            <div className="focus-symbol water">
              <Droplets size={20} />
            </div>

            <div>
              <strong>Sea level observations</strong>
              <span>Water level and tidal changes</span>
            </div>

            <ChevronRight size={17} />
          </div>

          <div className="focus-row">
            <div className="focus-symbol warning">
              <AlertTriangle size={20} />
            </div>

            <div>
              <strong>Coastal flooding</strong>
              <span>Flooding and storm impacts</span>
            </div>

            <ChevronRight size={17} />
          </div>

          <div className="focus-row">
            <div className="focus-symbol climate">
              <Wind size={20} />
            </div>

            <div>
              <strong>Weather impacts</strong>
              <span>Wind, waves and coastal conditions</span>
            </div>

            <ChevronRight size={17} />
          </div>
        </div>

      </section>

      <section className="contribution-banner">

        <div className="contribution-icon">
          <Globe2 size={27} />
        </div>

        <div>
          <h2>
            Be part of the coastal observation network.
          </h2>

          <p>
            Your local observations can help document
            environmental changes.
          </p>
        </div>

        <NavLink to="/submit-report">
          Contribute an observation
          <ArrowUpRight size={16} />
        </NavLink>

      </section>

      <footer className="footer">

        <div className="footer-brand">
          <Waves size={19} />
          <strong>CoastWatch</strong>
        </div>

        <span>
          Together we monitor our changing coastlines.
        </span>

        <span>© 2026 CoastWatch</span>

      </footer>

    </div>
  );
}

// MAP PAGE

function MapPage() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch(
          `${API_URL}/reports`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load map reports.");
        }

        setReports(
          Array.isArray(data)
            ? data
            : data.reports || []
        );

      } catch (error) {
        console.error("Map loading error:", error);
      }
    };

    fetchReports();
  }, []);

  return <CoastalMap reports={reports} />;
}

// APPLICATION ROUTES

function AppLayout() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="app-layout">

      {!isAuthPage && <Navigation />}

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/map"
          element={
            <div className="page-content">
              <div className="panel map-panel full-map-panel">

                <div className="panel-heading">
                  <div>
                    <span className="section-kicker">
                      GEOGRAPHIC MONITORING
                    </span>

                    <h2>Kerala coastal explorer</h2>

                    <p>
                      Explore community observation locations.
                    </p>
                  </div>
                </div>

                <MapPage />

              </div>
            </div>
          }
        />

        <Route
          path="/reports"
          element={<CommunityReports />}
        />

        <Route
          path="/reports/:id"
          element={<ReportDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/admin"
          element={<AdminPanel />}
        />

        <Route
          path="/submit-report"
          element={<SubmitReport />}
        />

      </Routes>

    </div>
  );
}

// MAIN APP

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
