import React from "react";
import "../stylesheets/contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-content">
        <div className="contact-info">
          <h2>Request A Quote</h2>
          <p className="info-subtitle">
            Need A Free Quote? Please Feel Free to Contact Us
          </p>
          <div className="contact-details">
            <div className="detail-item">
              <h3>Reply within 24 hours</h3>
              <p>We guarantee a response within one business day</p>
            </div>
            <div className="detail-item">
              <h3>24 hrs telephone support</h3>
              <p>Our support team is always available</p>
            </div>
            <div className="detail-item">
              <h3>Call to ask any question</h3>
              <p className="phone-number">+012 345 6789</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h1>Contact Us</h1>
          <form>
            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                className="form-control"
                placeholder="Your Email"
              />
            </div>
            <div className="form-group">
              <textarea
                className="form-control"
                placeholder="Your Message"
              ></textarea>
            </div>
            <button className="submit-button">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
