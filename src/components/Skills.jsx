import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      description: "Familiar with React.js which creates fast and responsive pages.",
      icon: "💻"
    },
    {
      title: "Backend Development",
      description: "Knowledge of technologies like Node.js and Express.",
      icon: "⚙️"
    },
    {
      title: "Database",
      description: "Worked with MongoDB for storing and retrieving application data.",
      icon: "🗄️"
    },
    {
      title: "API Integration",
      description: "Built and integrated RESTful APIs for client-server communication.",
      icon: "🔌"
    },
    {
      title: "Version Control & Tools",
      description: "Familiar with Git, GitHub, and Postman for testing API endpoints.",
      icon: "🛠️"
    },
    {
      title: "Deployment & Hosting",
      description: "Familiar with Vercel and Render, also know about GoDaddy hosting.",
      icon: "🚀"
    }
  ];

  return (
    <section className="skills container" id="skills">
      <div className="section-header">
        <h2 className="section-title">Technical Skills</h2>
        <div className="title-divider"></div>
      </div>
      
      <div className="skills-grid">
        {skillCategories.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3 className="skill-title">{skill.title}</h3>
            <p className="skill-description">{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
