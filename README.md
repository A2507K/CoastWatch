# CoastWatch 🌊
### Coastal Community Erosion & Sea Level Change Reporting Portal

CoastWatch is a community-driven coastal monitoring platform that allows people to report coastal environmental changes, explore observation locations, and monitor coastal conditions.

The platform helps document coastal erosion, flooding, shoreline changes, high waves, and other environmental observations through community contributions.

## 🌍 Project Overview

CoastWatch provides a centralized platform for:
- Reporting coastal environmental observations.
- Uploading photographs and videos as evidence.
- Recording geographical locations.
- Exploring community observations on an interactive map.
- Tracking report verification status.
- Monitoring coastal reporting activity through analytics.
- Managing reports and users through an administrator dashboard.

## ✨ Key Features

### 1. Dashboard
- Community report statistics.
- Monitored coastal locations.
- Verified report statistics.
- High and critical risk observations.
- Recent community reports.
- Reporting activity analytics.

### 2. Coastal Explorer
- Interactive geographical map.
- Community observation markers.
- Location-based coastal monitoring.
- Report severity indicators.

### 3. Community Observations
- Browse submitted observations.
- Search reports and locations.
- Filter by category and severity.
- View detailed observation information.
- Read and submit comments.

### 4. Submit Observation
- Submit coastal observations.
- Select observation categories and severity.
- Add descriptions and location details.
- Upload photographs and videos.
- Use current location when available.

### 5. User Profile
- View and edit profile information.
- Track submitted observations.
- Monitor pending, verified, and rejected reports.
- View contribution history.

### 6. Administrator Dashboard
- View platform statistics.
- Manage community observations.
- Verify or reject reports.
- Delete reports.
- View registered users and account roles.

## 🛠️ Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- Lucide React
- Leaflet
- React Leaflet
- Recharts

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- Bcrypt.js
- Multer
- Cloudinary

## 🏗️ Project Structure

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
└── README.md

## 🚀 Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB database
- Cloudinary account for media uploads

### 1. Clone the repository

git clone https://github.com/A2507K/CoastWatch.git

### 2. Open the project folder

cd CoastWatch

### 3. Install frontend dependencies

npm install

### 4. Install backend dependencies

cd backend
npm install

### 5. Configure environment variables

Create a `.env` file inside the `backend` folder and configure the MongoDB, authentication, server, and Cloudinary settings required by the application.

Do not upload private credentials or secret keys to GitHub.

### 6. Start the backend

npm run dev

### 7. Start the frontend

Open another terminal in the project root:

npm run dev

The frontend will normally run at:

`http://localhost:5173`

The backend will normally run at:

`http://localhost:5000`

## 🎯 Project Objective

The main objective of CoastWatch is to encourage community participation in coastal environmental monitoring by providing an accessible digital platform for reporting, visualizing, and tracking coastal changes.

## 🔮 Future Enhancements

- Integration with satellite imagery.
- Real-time environmental data integration.
- Advanced coastal erosion analysis.
- Improved geographical monitoring.
- Automated environmental risk alerts.

## 👨‍💻 Project Information

**Project Name:** CoastWatch  
**Project Title:** Coastal Community Erosion & Sea Level Change Reporting Portal  
**Project Repository:** https://github.com/A2507K/CoastWatch  
**Project Program:** Unified Mentor Internship

---

Together we monitor our changing coastlines. 🌊