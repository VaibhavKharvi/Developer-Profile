import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectList = [
    {
      title: "Car Rental System",
      tech: "MERN Stack",
      description: [
        "Built a full-stack car rental web application using the MERN stack.",
        "Designed and implemented RESTful APIs using Express.js; tested endpoints with Postman.",
        "Deployed the application on Vercel and Render using Git/GitHub for version control."
      ],
      liveLink: "https://car-rental-system-frontend-rldr.vercel.app/",
      githubLink: "https://github.com/VaibhavKharvi/car-rental-system-frontend"
    },
    {
      title: "Weather Application",
      tech: "React.js & OpenWeather API",
      description: [
        "Built a responsive weather web application using React.js to display real-time weather updates.",
        "Integrated OpenWeather API to fetch and manage dynamic city-based weather data.",
        "Designed a clean and user-friendly interface with improved usability."
      ],
      liveLink: "https://weather-react-chi-nine.vercel.app/",
      githubLink: "https://github.com/VaibhavKharvi/Weather---React-"
    }
  ];

  return (
    <section className="projects container" id="work">
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <div className="title-divider"></div>
      </div>
      
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-content">
              <span className="project-tech">{project.tech}</span>
              <h3 className="project-title">{project.title}</h3>
              <ul className="project-details">
                {project.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="project-footer">
              {project.liveLink && project.liveLink !== "#" && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  Live Demo <span className="arrow">↗</span>
                </a>
              )}
              {project.githubLink && project.githubLink !== "#" && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  GitHub <span className="arrow">↗</span>
                </a>
              )}
              {(!project.liveLink || project.liveLink === "#") && (!project.githubLink || project.githubLink === "#") && (
                <span className="project-link disabled" style={{ opacity: 0.5, cursor: 'default' }}>Links Coming Soon</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
