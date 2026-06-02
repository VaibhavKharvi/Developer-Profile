import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience container" id="experience">
      <div className="section-header">
        <h2 className="section-title">My Journey</h2>
        <div className="title-divider"></div>
      </div>
      
      <div className="journey-container">
        
        {/* Experience Section */}
        <div className="journey-section">
          <h3 className="journey-heading">Professional Experience</h3>
          
          <div className="timeline">
            <div className="timeline-card">
              <div className="timeline-card-header">
                <div>
                  <h4 className="timeline-role">MERN Stack Intern</h4>
                  <p className="timeline-company">DLithe Consultancy Services Pvt Ltd, Bangalore</p>
                </div>
                <span className="timeline-date">Feb 2025 – May 2025</span>
              </div>
              <ul className="timeline-details">
                <li>Developed full-stack applications using MongoDB, Express.js, React.js, and Node.js.</li>
                <li>Built and integrated RESTful APIs for client-server communication.</li>
                <li>Designed fast, smooth, responsive user interfaces.</li>
                <li>Used Git/GitHub for version control, Postman for API testing, and deployed on Vercel and Render.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="journey-section">
          <h3 className="journey-heading">Education</h3>
          
          <div className="timeline">
            <div className="timeline-card">
              <div className="timeline-card-header">
                <div>
                  <h4 className="timeline-role">B.E. in Information Science and Engineering</h4>
                  <p className="timeline-company">Canara Engineering College, Mangalore</p>
                </div>
                <span className="timeline-date">Dec 2021 – Aug 2025</span>
              </div>
              <ul className="timeline-details">
                <li><strong>CGPA:</strong> 7.65</li>
                <li>Gained strong foundation in software engineering principles, algorithms, and data structures.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
