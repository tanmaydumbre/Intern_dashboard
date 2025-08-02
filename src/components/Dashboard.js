// import React, { useEffect, useState } from 'react';
// import './Dashboard.css';

// function Dashboard() {
//   const [user, setUser] = useState({});

// useEffect(() => {
//     fetch('http://localhost:5000/api/user')
//     .then(response => response.json())
//     .then(data => setUser(data))
//     .catch(error => console.error('Error fetching user data:', error));
// },[]);

//   return (
//     <div className="dashboard-container">
//       <h1>Welcome, {user.name}</h1>

//       <div className="dashboard-cards">
//         <div className="card">
//           <h2>Referral Code</h2>
//           <p>{user.referralCode}</p>
//         </div>

//         <div className="card">
//           <h2>Total Donations</h2>
//           <p>₹{user.donations}</p>
//         </div>
//       </div>

//       <div className="rewards-link">
//         <a href="/rewards">View Your Rewards ➜</a>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch('http://localhost:5000/api/user')
      .then(response => response.json())
      .then(data => setUser(data))
      .catch(error => console.error('Error fetching user data:', error));
  }, []);

  // Dummy leaderboard data
  const leaderboardData = [
    { rank: 1, name: 'Tanmay', referral: 'tanmay2025', donations: 1500 },
    { rank: 2, name: 'Aisha', referral: 'aisha2025', donations: 1200 },
    { rank: 3, name: 'Ravi', referral: 'ravi2025', donations: 900 },
  ];

  return (
    <div className="dashboard-container">
      <h1>Welcome, {user.name}</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h2>Referral Code</h2>
          <p>{user.referralCode}</p>
        </div>

        <div className="card">
          <h2>Total Donations</h2>
          <p>₹{user.donations}</p>
        </div>
      </div>

      <div className="rewards-link">
        <a href="/rewards">View Your Rewards ➜</a>
      </div>

      {/* Leaderboard Section */}
      <div className="leaderboard-section">
        <h2>🏆 Leaderboard</h2>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Referral Code</th>
              <th>Donations Raised</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((entry) => (
              <tr key={entry.rank}>
                <td>{entry.rank}</td>
                <td>{entry.name}</td>
                <td>{entry.referral}</td>
                <td>₹{entry.donations}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
