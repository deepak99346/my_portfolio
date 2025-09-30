import React from "react";
import "./Skills.css";

const skillCategories = {
  Frontend: [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
    { name: "Bootstrap", level: 80 },
    { name: "Tailwind", level: 70 },
  ],
  Backend: [
    { name: "Node.js", level: 80 },
    { name: "Express", level: 75 },
    { name: "Java", level: 70 },
    { name: "Python", level: 75 },
  ],
  Database: [
    { name: "MySQL", level: 80 },
    { name: "MongoDB", level: 70 },
  ],
  Tools: [
    { name: "Git", level: 85 },
    { name: "GitHub", level: 85 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 80 },
  ],
};

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">⚡ My Skills</h2>
      <p className="skills-subtitle">
        These are the technologies and tools I use to build amazing projects.
      </p>

      {Object.keys(skillCategories).map((category, index) => (
        <div key={index} className="skill-category">
          <h3 className="category-title">{category}</h3>
          <div className="skills-list">
            {skillCategories[category].map((skill, i) => (
              <div className="skill-item" key={i}>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;
