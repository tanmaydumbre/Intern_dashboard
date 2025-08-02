import React from 'react';
import './Rewards.css';

function Rewards() {
  const rewards = [
    {
      title: 'Bronze Badge',
      emoji: '🥉',
      threshold: '100₹',
    },
    {
      title: 'Silver Badge',
      emoji: '🥈',
      threshold: '500₹',
    },
    {
      title: 'Gold Badge',
      emoji: '🥇',
      threshold: '1000₹',
    },
    {
      title: 'Platinum Badge',
      emoji: '🏆',
      threshold: '2000₹',
    },
  ];

  return (
    <div className="rewards-container">
      <h1>Your Rewards</h1>
      <p className="subtitle">Unlock badges as you raise more donations!</p>

      <div className="rewards-grid">
        {rewards.map((reward, index) => (
          <div className="reward-card" key={index}>
            <div className="emoji">{reward.emoji}</div>
            <h2>{reward.title}</h2>
            <p>Unlocked at: <strong>{reward.threshold}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Rewards;
