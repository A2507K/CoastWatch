# 🌊 CoastWatch
### Coastal Community Erosion & Sea Level Change Reporting Portal

**CoastWatch** is a full-stack coastal environmental monitoring and community reporting platform developed as part of the Unified Mentor Internship.

It enables citizens to report coastal erosion, flooding, shoreline changes, high waves and other environmental observations. Users can upload photographs, record geographical locations, explore community reports and track their contributions.

Administrators can review reports, verify observations and manage platform users.

---

## 🌍 Live Application

**Live Website:** https://coast-watch-peach.vercel.app/

**GitHub Repository:** https://github.com/A2507K/CoastWatch

---

## ✨ Key Features

### 1. Dashboard
- Coastal monitoring statistics.
- Total community observations.
- Monitored coastal locations.
- Verified report statistics.
- High-risk observations.
- Reporting activity analytics.

### 2. Coastal Explorer
- Interactive geographical map.
- Coastal observation markers.
- Location-based monitoring.
- Report severity indicators.

### 3. Community Observations
- Browse community-submitted reports.
- Search observations and locations.
- Filter by category and severity.
- View detailed report information.
- Read and submit comments.

### 4. Submit Observation
- Submit coastal environmental observations.
- Select observation category and severity.
- Add descriptions and location details.
- Upload supporting images.
- Use current geographical location when available.

### 5. User Authentication
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Role-based access control.

### 6. User Profile
- View and edit profile information.
- Track submitted observations.
- View contribution history.
- Monitor report verification status.

### 7. Administrator Dashboard
- View platform statistics.
- Manage registered users.
- Review community observations.
- Approve or reject reports.
- Delete reports when necessary.

### 8. Responsive Design
- Desktop-friendly interface.
- Mobile-responsive layouts.
- Responsive navigation and application pages.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Routing | React Router |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| API Requests | Axios |
| Maps | Leaflet, React Leaflet |
| Charts | Recharts |
| File Uploads | Multer |
| Image Storage | Cloudinary |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git, GitHub |

---

## 🏗️ Project Structure

```text
CoastWatch/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── vercel.json
└── README.md
```

---

## 🚀 Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/A2507K/CoastWatch.git
cd CoastWatch
```

### 2. Install Frontend Dependencies

From the project root directory:

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Replace the example values with your own credentials.

**Important:** Never upload `.env` files, database credentials, API keys or secret tokens to GitHub.

### 5. Start the Backend

Open a terminal inside the `backend` directory:

```bash
npm run dev
```

The backend normally runs at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

The frontend normally runs at:

```text
http://localhost:5173
```

The frontend uses the local backend URL by default. For production, configure `VITE_API_URL` with your deployed backend API URL.

---

## ☁️ Deployment

CoastWatch is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |
| Source Code | GitHub |

### Production URLs

**Frontend:**
https://coast-watch-peach.vercel.app/

**Backend:**
https://coastwatch-backend.onrender.com

---

## 🗄️ Database

CoastWatch uses MongoDB Atlas to store application data, including:

- User accounts and profile information.
- Coastal observation reports.
- Report descriptions and locations.
- Report verification status.
- Community comments.

Cloudinary is used to store uploaded observation images.

---

## 🎯 Project Objective

The main objective of CoastWatch is to encourage community participation in coastal environmental monitoring.

The platform provides an accessible digital system for reporting, visualizing and tracking coastal changes, helping communities document environmental observations and supporting better coastal awareness.

---

## 🔮 Future Enhancements

- Integration with live satellite imagery.
- Sea-level monitoring data integration.
- Advanced coastal erosion analytics.
- Automated environmental risk alerts.
- Real-time environmental monitoring.
- Expanded geographical coverage.

---

## 👨‍💻 Project Information

| Field | Details |
|---|---|
| Project Name | CoastWatch |
| Project Title | Coastal Community Erosion & Sea Level Change Reporting Portal |
| Project Domain | Coastal Environmental Monitoring |
| Project Type | Full-Stack Web Application |
| Program | Unified Mentor Internship |
| Repository | A2507K/CoastWatch |

---

**Together, we monitor our changing coastlines. 🌊**