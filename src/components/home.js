import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../stylesheets/home.css";

const Home = () => {
  const [typedText, setTypedText] = useState("");
  const phrases = ["Web Development", "Web Design", "SEO Services"];
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const navigate = useNavigate();

  useEffect(() => {
    const typeEffect = () => {
      const currentPhrase = phrases[currentPhraseIndex];

      if (isDeleting) {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
        setTypingSpeed(100);
      } else {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && typedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
        setTypingSpeed(150);
      }
    };

    const timer = setTimeout(typeEffect, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, currentPhraseIndex, isDeleting]);

  return (
    <div className="hero-section">
      <div className="welcome-container">
        <div className="welcome-content">
          <h1 className="welcome-title">
            Welcome to <span className="brand-name">AOW</span>
          </h1>
          <h2 className="typing-effect">
            Discover <span className="typed-text">{typedText}</span>
            <span className="cursor">|</span>
          </h2>
          <div className="cta-buttons">
            <button
              className="cta-button explore-button"
              onClick={() => navigate("/blogs")}
            >
              Explore Blogs
            </button>
            <button
              className="cta-button contact-button"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Features section - First Row */}
      <div className="features-section">
        <div className="features-content">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Web Development</h3>
            <p>
              We create fascinating websites that catch the attention of
              everyone while meeting business requirements for functionality,
              scalability, and performance.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Web Design</h3>
            <p>
              Our experienced team specializes in creating visually captivating,
              responsive, and user-friendly websites.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>SEO Services</h3>
            <p>
              Enhance your website's presence with our strategized SEO practices
              to drive organic traffic and reach your target audience.
            </p>
          </div>
        </div>
      </div>

      {/* Features section - Second Row */}
      <div className="features-section">
        <div className="features-content">
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Social Media Marketing</h3>
            <p>
              Custom campaigns to elevate brand awareness and engagement across
              Facebook, Instagram, LinkedIn, and Twitter.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛒</div>
            <h3>Award-Winning Digital Excellence</h3>
            <p>
              At AOW, we combine industry-recognized excellence with tailored
              tech solutions. Our award-winning team builds secure, scalable
              digital ecosystems that drive growth and set new standards in
              innovation.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Call Us For Quote</h3>
            <p>+012 345 6789</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
