import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    // Web3Forms access key
    formData.append("access_key", "88201096-d9d9-45c4-bec4-eca237d0d938");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      setResult("Something went wrong!");
    }
  };

  return (
    <section className="contact container" id="contact">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <div className="title-divider"></div>
      </div>
      
      <div className="contact-content">
        <div className="contact-info">
          <h3>Let's talk about everything!</h3>
          <p>Feel free to reach out for collaborations, opportunities, or just a friendly hello. I'm currently looking for new opportunities as a Full Stack Developer.</p>
          
          <div className="info-details">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Location</h4>
                <p>Kundapura</p>
              </div>
            </div>
            
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:vaibhavkharvi08@gmail.com">vaibhavkharvi08@gmail.com</a>
              </div>
            </div>
            
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <a href="tel:+917353354226">+91 73533 54226</a>
              </div>
            </div>
          </div>
          
          <div className="social-links">
            <a href="https://linkedin.com/in/vaibhav-kharvi-4798a0228/" target="_blank" rel="noopener noreferrer" className="social-btn">
              LinkedIn ↗
            </a>
            <a href="https://github.com/vaibhavkharvi" target="_blank" rel="noopener noreferrer" className="social-btn">
              GitHub ↗
            </a>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" name="name" id="name" placeholder="John Doe" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" name="email" id="email" placeholder="john@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="How can I help you?" required></textarea>
          </div>
          
          <button type="submit" className="btn primary submit-btn">
            Send Message
          </button>
          
          {result && <p className="form-result" style={{ marginTop: '1rem', color: 'var(--accent-color)', fontWeight: '500' }}>{result}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
