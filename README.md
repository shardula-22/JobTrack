# JobTrack – MERN-Based Career Companion

**A Smart Job Application Tracking and Career Management Platform**

JobTrack is a full-stack MERN application designed to help students and job seekers organize their job search journey. It provides a centralized workspace to track job applications, manage interviews, maintain company information, monitor career progress and prepare for upcoming opportunities.

**Tech Stack:** React.js · Node.js · Express.js · MongoDB · Mongoose

**Repository:** https://github.com/shardula-22/JobTrack

---

# 1. Project Overview

JobTrack is a career management platform that simplifies the job application process by bringing important job search activities into one organized dashboard.

Students and job seekers often apply to multiple companies simultaneously. Managing application statuses, interview schedules, company details and preparation activities manually can become difficult.

JobTrack addresses this challenge through a centralized platform where users can manage their applications, organize interviews, maintain company records and monitor their overall progress.

## Problem Statement

Job seekers often face difficulties in:

- Keeping track of applications submitted to different companies.
- Remembering application statuses and interview schedules.
- Organizing company information and preparation notes.
- Monitoring their job search progress.
- Managing interview preparation activities.

## Proposed Solution

JobTrack provides a single workspace to manage the entire job application journey.

The platform combines application tracking, interview management, company organization and career analytics through a clean and user-friendly interface.

## Project Objectives

- Build a centralized job application management platform.
- Simplify application status tracking.
- Organize interview schedules and preparation activities.
- Maintain company information and notes.
- Provide analytics to monitor job search progress.
- Develop a responsive and professional user interface.
- Implement full-stack data management using the MERN stack.

---

# 2. Key Features

## 2.1 Dashboard

- Centralized career management dashboard.
- Overview of total applications.
- Interview and shortlisted application statistics.
- Recent application activity.
- Quick actions for managing applications.
- Dynamic statistics based on application records.

## 2.2 Job Application Management

- Add new job applications.
- Edit existing application details.
- Delete application records.
- Track application status.
- Store company, job role and location information.
- View all applications in an organized table.
- Maintain application records in MongoDB.

**Supported Application Statuses:**
- Applied
- Online Assessment
- Interview
- Shortlisted
- Rejected
- Offer Received

## 2.3 Interview Management

- Schedule and manage interviews.
- Store company and job role information.
- Maintain interview date and time.
- Track interview type and round.
- Update interview status.
- Organize upcoming interviews.
- Calendar-based interview overview.
- Interview preparation checklist.
- Store preparation notes and feedback.

## 2.4 Company Management

- Add and manage company records.
- Store company names and details.
- Maintain company website and location information.
- Add company-related notes.
- Manage company preparation checklists.
- Update and delete company records.

## 2.5 Career Analytics

- View total job applications.
- Monitor interview statistics.
- Analyze application status distribution.
- Track shortlist rate.
- Monitor company preparation activities.
- View progress through dynamic analytics.

## 2.6 My Profile

- Manage personal profile information.
- Update name and email address.
- Maintain educational details.
- Store technical skills.
- Add career objectives.
- Save profile information in browser local storage.

## 2.7 Settings

- Account preferences.
- Edit profile directly from Settings.
- Application update preferences.
- Interview reminder preferences.
- Weekly career summary preference.
- Light theme information.
- Privacy and data storage information.

Notification preferences are saved locally as user settings; actual notification delivery is not currently implemented.

## 2.8 Job Match Analyzer

- Analyze job descriptions.
- Compare job description keywords with user skills.
- Identify matching skills.
- Highlight skills that may need improvement.

---

# 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Programming Language | JavaScript |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | Fetch API |
| Data Storage | MongoDB and Browser Local Storage |
| Version Control | Git and GitHub |
| Development Environment | Visual Studio Code |

---

# 4. System Architecture

JobTrack follows a client-server architecture using the MERN stack.

The React frontend provides the user interface, while the Express backend handles API requests and database operations.

MongoDB stores application, interview and company information.

## Request Processing Flow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. Express routes receive and process the requests.
4. Mongoose communicates with MongoDB.
5. The backend returns the appropriate response.
6. The frontend updates the user interface.

## Architecture Overview

```text
        USER
          |
          v
   REACT FRONTEND
       (Vite)
          |
          v
   EXPRESS BACKEND
       (Node.js)
          |
          v
      API ROUTES
          |
          v
       MONGOOSE
          |
          v
       MONGODB
```

---

# 5. Project Structure

The repository contains separate frontend and backend applications.

```text
JobTrack/
│
├── client/
│   ├── public/
│   │   └── jobtrack-purple.png
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   │   ├── Application.js
│   │   ├── Interview.js
│   │   └── Company.js
│   │
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── interviewRoutes.js
│   │   └── companyRoutes.js
│   │
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# 6. Installation and Setup

Follow these steps to run JobTrack locally.

## Prerequisites

Install the following:

- Node.js and npm.
- MongoDB local installation or MongoDB Atlas account.
- Git.
- Visual Studio Code.

## Step 1: Clone the Repository

```bash
git clone https://github.com/shardula-22/JobTrack.git
```

Navigate into the project folder:

```bash
cd JobTrack
```

## Step 2: Configure the Backend

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

For a local MongoDB installation, an example connection string is:

```env
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

Replace the connection string with your own MongoDB configuration.

## Step 3: Start the Backend Server

From the server directory:

```bash
node server.js
```

The backend should run at:

```text
http://localhost:5000
```

## Step 4: Configure the Frontend

Open another terminal:

```bash
cd JobTrack/client
npm install
```

## Step 5: Start the Frontend

Run:

```bash
npm run dev
```

Open the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

JobTrack should now be accessible in your browser.

---

# 7. Database Configuration

JobTrack uses MongoDB with Mongoose for database management.

The database contains three primary data models:

| Model | Purpose |
|---|---|
| Application | Stores job application details and statuses |
| Interview | Stores interview schedules and related information |
| Company | Stores company information and preparation details |

Profile information and notification preferences are stored in browser local storage.

Application, interview and company records are managed through the backend and MongoDB.

---

# 8. Backend API Overview

The Express backend provides RESTful API routes for the main application modules.

| API Endpoint | Responsibility |
|---|---|
| `/api/applications` | Job application management |
| `/api/interviews` | Interview management |
| `/api/companies` | Company management |

The backend supports the relevant create, read, update and delete operations for these resources.

For exact request methods and response formats, refer to the corresponding route files in the `server/routes/` directory.

---

# 9. Testing

JobTrack was manually tested to verify its major application workflows.

## Manual Testing Checklist

| Module | Tested Functionality |
|---|---|
| Dashboard | Dashboard loading and statistics |
| Applications | Add, edit, update status and delete |
| Interviews | Interview management and records |
| Companies | Company management and preparation tasks |
| Analytics | Application and interview statistics |
| My Profile | Profile editing and data persistence |
| Settings | Preference changes and persistence |
| Navigation | Sidebar navigation and page search |

The application was also checked for frontend-backend connectivity and data persistence after refreshing the browser.

**Note:** These are manual functional checks, not a claim of automated test-suite coverage.

---

# 10. Screenshots

Screenshots of the running application can be added here to demonstrate its main features.

Suggested screenshots:

1. Dashboard
2. Applications Management
3. Interview Management
4. Company Management
5. Career Analytics
6. My Profile
7. Settings

Add actual screenshots to a project screenshots folder and link them in this section.

---

# 11. Future Enhancements

Potential improvements for future versions include:

- Email and browser-based interview reminders.
- Resume management and upload functionality.
- Advanced job description analysis.
- More detailed career analytics.
- Export application records to CSV or PDF.
- User authentication and personalized accounts.
- Cloud deployment and online database hosting.
- Improved mobile responsiveness.

---

# 12. Git and Version Control

JobTrack is maintained using Git and GitHub.

**GitHub Repository:**

https://github.com/shardula-22/JobTrack

Clone the repository:

```bash
git clone https://github.com/shardula-22/JobTrack.git
```

Check project changes:

```bash
git status
```

Commit changes:

```bash
git add .
git commit -m "Update JobTrack project"
```

Push changes:

```bash
git push origin main
```

**Security Note:** Environment files containing database credentials are excluded from version control through `.gitignore`.

---

# 13. Author

**Shardula Kharge**

Computer Engineering Student

GitHub: https://github.com/shardula-22

---

# 14. Conclusion

JobTrack demonstrates the development of a full-stack career management application using the MERN stack.

By combining job application tracking, interview management, company organization and career analytics, the platform provides students and job seekers with a structured way to manage their job search journey.

The project demonstrates practical implementation of React.js, Node.js, Express.js, MongoDB, RESTful APIs and CRUD operations.

**JobTrack – Your Career Journey, Organized in One Place.**
I checked Frigga's official documentation. CodeZero is described as free and works with coding agents such as GitHub Copilot, Codex, Claude Code and Cursor using their own credentials. OpenRouter credits are not listed as a requirement
