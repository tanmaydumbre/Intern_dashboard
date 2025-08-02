#  Intern Dashboard - Referral & Donation Tracker

A complete full-stack web application for interns to view their referral code, total donations raised, rewards, and leaderboard ranking.

---

##  Features

###  Frontend (React.js, HTML, CSS)
- Dummy login/signup screen (no authentication)
- Dashboard with:
  - Intern name (from backend)
  - Referral code (e.g., `Tanmay2025`)
  - Total donations raised (fetched from backend)
  - Rewards/unlockables section (static)
  - Leaderboard section (bonus)

###  Backend (Node.js, Express.js)
- `server.js` inside `backend/` folder
- REST API endpoint to serve:
  - User info (`/api/user`)
  - Leaderboard data (`/api/leaderboard`)
- Data is served using static JSON internally

---

##  Bonus Features

-  Leaderboard section added to the dashboard
-  Leaderboard data served via backend API
-  Data also stored in `leaderboard.json` file for mock backend
-  Backend and frontend fully connected

---

##  Tech Stack

| Layer     | Technology         |
|-----------|--------------------|
| Frontend  | React.js, HTML, CSS |
| Backend   | Node.js, Express.js |
| Data Mock | JSON file (local)   |

---

##  Getting Started

### 🔧 Prerequisites
- Node.js installed

---

###  Folder Structure
root/
├── backend/
│ └── Server.js            # Express backend server
│
├── public/
│ └── leaderboard.json     # Static leaderboard data
│
├── src/
│ ├── component/
│ │ ├── Dashboard.js       # Main dashboard component
│ │ ├── Login.js           # Static login/signup page
│ │ ├── Rewards.js         # Rewards section
│ │ └── Navbar.js          # Top navigation bar
│ │
│ ├── App.js               # React routing and app root
│ └── index.js             # React entry point
│
├── README.md



---

## 🛠️ Run Locally

### 1. Start the Backend

```bash
cd backend
npm install
node server.js

Runs on: http://localhost:5000

