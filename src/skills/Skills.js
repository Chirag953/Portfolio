import React from "react";
import "./Skills.css";

const skills = {
  "Frontend": ["React", "Redux", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
  "Backend": ["Node.js", "Express.js", "MongoDB", "SQL"],
  "Core": ["DSA (C++)", "REST API", "Authentication","OOPs","DBMS"],
  "Tools": ["Git", "GitHub", "Postman", "VS Code"],
};

function Skills() {
  const entries = Object.entries(skills);

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills</h2>
      <p className="section-subtitle">Technologies and tools I work with 🛠️</p>

      <div className="skills-grid">
        {entries.map(([category, list], index) => (
          <div
            className={`skills-card ${
              index === entries.length - 1 ? "last-card" : ""
            }`}
            key={index}
          >
            <h3>{category}</h3>
            <div className="skills-tags">
              {list.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
