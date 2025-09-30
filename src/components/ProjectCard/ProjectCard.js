import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio built with React and CSS.",
    image: "/assets/portfolio.jpg",
    link: "https://github.com/deepak/portfolio",
  },
  {
    title: "E-commerce App",
    description: "Full-stack shopping application using React and Node.js.",
    image: "/assets/ecommerce.jpg",
    link: "https://github.com/deepak/ecommerce",
  },
  {
    title: "AI Chatbot",
    description: "Machine learning powered chatbot using Python.",
    image: "/assets/chatbot.jpg",
    link: "https://github.com/deepak/ai-chatbot",
  },
];

function Projects() {
  return (
    <div className="projects-container">
      <h1>Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="overlay">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
