import React from "react";
import "./Projects.css";

// Import images
import project1 from "../../assets/project1.jpg";
import quiz from "../../assets/quiz.jpg";
import calc from "../../assets/calculator.jpg";
import love from "../../assets/love.jpg";
import air from "../../assets/airbnb.jpg";
import weather from "../../assets/weather.jpg";

const projects = [
  {
    title: "Frontend Forge",
    description: "A responsive web app built with React and Node.js.",
    image: project1,
    live: "https://your-live-link.com/project1",
    code: "https://github.com/deepak99346/Dishlapharm_project.git",
  },
  {
    title: "Dishlapharm Project",
    description: "MERN stack project for managing pharmacy operations.",
    image: love,
    live: "https://your-live-link.com/project2",
    code: "https://github.com/deepak99346/Dishlapharm_project.git",
  },
  {
    title: "AirBnb Clone",
    description: "A Python & ML-based project mimicking AirBnb functionality.",
    image: air,
    live: "https://your-live-link.com/project3",
    code: "https://github.com/deepak99346/AirBnb-project.git",
  },
  {
    title: "Quiz App",
    description: "Interactive quiz application built with JavaScript and React.",
    image: quiz,
    live: "https://your-live-link.com/project4",
    code: "https://github.com/yourusername/project3",
  },
  {
    title: "Calculator App",
    description: "Simple calculator app built with React and JavaScript.",
    image: calc,
    live: "https://your-live-link.com/project5",
    code: "https://github.com/deepak99346/Calculator-app.git",
  },
  {
    title: "Weather App",
    description: "Weather forecast application using MERN stack.",
    image: weather,
    live: "https://your-live-link.com/project6",
    code: "https://github.com/deepak99346/Wheather-App.git",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">💻 My Projects</h2>
      <p className="projects-subtitle">
        Some of the projects I have worked on recently.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-buttons">
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
                <a href={project.code} target="_blank" rel="noopener noreferrer">
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
