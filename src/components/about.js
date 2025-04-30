import React from "react";
import "../stylesheets/about.css";

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-content">
          <h1>
            About <span>AOW</span>
          </h1>
          <p>Driving digital transformation through innovation</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="about-content">
        <div className="mission-section">
          <div className="section-header">
            <h2>Our Mission</h2>
            <div className="divider"></div>
          </div>
          <p>
            At AOW, we're committed to delivering cutting-edge digital solutions
            that empower businesses to thrive in today's competitive landscape.
            Our mission is to bridge the gap between technology and business
            needs through innovative web development, design, and digital
            strategies.
          </p>
        </div>

        <div className="values-section">
          <div className="section-header">
            <h2>Core Values</h2>
            <div className="divider"></div>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>Pushing boundaries with creative technical solutions</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Integrity</h3>
              <p>Honest, transparent business practices</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Excellence</h3>
              <p>Uncompromising quality in every project</p>
            </div>
          </div>
        </div>

        <div className="team-section">
          <div className="section-header">
            <h2>Our Approach</h2>
            <div className="divider"></div>
          </div>
          <p>
            We combine technical expertise with business acumen to deliver
            solutions that drive real results. Our client-centric approach
            ensures we understand your unique challenges before crafting
            tailored digital strategies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
