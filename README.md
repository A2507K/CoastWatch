# CoastWatch
### Coastal Community Erosion & Sea Level Change Reporting Portal

CoastWatch is a web-based coastal monitoring and community reporting platform designed to help people report coastal erosion, flooding, shoreline changes, and other coastal environmental observations.

The platform allows citizens to submit observations, upload supporting images, explore reported coastal locations, and track report updates. Administrators can review and manage community submissions.

## Features

- User registration and login
- Secure authentication and role-based access
- Submit coastal observations
- Upload images with reports
- Browse community observations
- Search and filter reports
- View detailed reports and post comments
- Interactive coastal map
- Dashboard with monitoring statistics
- User profile and contribution history
- Admin dashboard for report management
- Responsive interface for desktop and mobile

## Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- Leaflet and React Leaflet
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- Multer
- Cloudinary integration (where configured)

## Project Structure

```text
coastal-community-portal/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── models/
│   └── middleware/
│
├── src/
│   ├── components/
│   ├── pages/
│   └── App.jsx
│
├── public/
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd coastal-community-portal
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

### 4. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any additional environment variables required by your configured services.

### 5. Start the backend

```bash
npm run dev
```

If the development script is unavailable, use:

```bash
node server.js
```

## Application Modules

| Module | Description |
|---|---|
| Overview | Displays coastal monitoring information and statistics |
| Coastal Explorer | Displays coastal locations on an interactive map |
| Observations | Lists community-submitted coastal reports |
| Submit Observation | Allows users to report coastal changes |
| Report Details | Displays report information and comments |
| User Profile | Displays user information and contributions |
| Admin Panel | Supports administrative report management |

## Database

CoastWatch uses MongoDB to store user accounts, coastal observations, and related information.

## Project Objective

The main objective of CoastWatch is to encourage community participation in coastal monitoring and make coastal environmental observations easier to report, explore, and manage.

## Future Enhancements

- Integration with live satellite imagery
- Sea-level monitoring data integration
- Advanced coastal erosion analytics
- Automated environmental risk alerts
- Expanded geographic coverage

## Project Information

**Project Name:** CoastWatch  
**Project Domain:** Coastal Environmental Monitoring  
**Project Type:** Full-Stack Web Application  
**Developed as part of:** Unified Mentor Internship