import React from "react";
import "../styles/NixitoHero.css";
import Image from "next/image";

export default function NixitoHero() {
  return (
    <div className="nixito-wrapper">
      {/* Top Bar */}
      <div className="topbar">
        <div className="logo">
          ⚙️ <span>Assistant v2.6</span>
        </div>

        <div className="center-title">Daily Nixito</div>

        <button className="upgrade-btn">✨ Upgrade</button>
      </div>

      {/* Hero Section */}
      <div className="hero-content">
        <h1>
          Hi Nixito, Ready to <br /> Achieve Great Things?
        </h1>

        <div className="bot-section">
          <div className="speech-bubble">
            Hey there! 👋
            <br />
            Need a boost?
          </div>
          <div className="bot">
  <img src="/chatbotlogo.gif" alt="Bot" />
</div>

        </div>
      </div>

      {/* Cards */}
      <div className="cards-row">
        <div className="card">
          <div className="icon orange">🧩</div>
          <h3>
            Contribute ideas, offer feedback, and manage tasks — all in sync.
          </h3>
          <p>Fast Start</p>
        </div>

        <div className="card card-center">
          <div className="icon slack">💬</div>
          <h3>
            Stay connected, share ideas, and align goals effortlessly. Boost
            your productivity with AI Bot
          </h3>
          <p>Collaborate with Team</p>
        </div>

        <div className="card">
          <div className="icon blue">📅</div>
          <h3>
            Organize your time efficiently, set clear priorities, and stay
            focused
          </h3>
          <p>Planning</p>
        </div>
      </div>
    </div>
  );
}
