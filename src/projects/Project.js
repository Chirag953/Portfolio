import React from "react";
import "./Project.css";
import kyr from "../assets/kyr.png"
import Chatbot from "../assets/Chatbot.png"
import Bloggle from "../assets/Bloggle.png"

const projects = [
  {
    title: "Know Your Road 🛣️",
    description:
      "Know Your Road is a web app that lets users scan QR codes on roads to instantly view details like project cost, contractors, and officials involved. I am leading this project, and it’s currently a work in progress.",
    image: kyr, // put your image in public/projects/
    tech: ["MERN", "Tailwind"],
    code: "https://github.com/Chirag953/Know-Your-Road",
    // demo: "https://yourdemo.com/car-rental",
  },
  {
    title: "AI-Powered Chat app ֎🇦🇮",
    description:
      "AI-Powered Chat Application - Built with React, Nhost authentication, and real-time GraphQL subscriptions. Features secure user messaging integrated with OpenRouter AI through n8n workflows.",
    image: Chatbot,
    tech: ["React", "Nhost", "GraphQL","n8n"],
    code: "https://github.com/Chirag953/Chat-Bot",
    demo: "https://lighthearted-trifle-221b06.netlify.app/auth",
  },
  {
    title: "Bloggle 📰",
    description:
      "A full-stack blogging platform with user authentication, post creation, editing, and commenting features and user dashboard. Developed using the MERN stack, I handled both frontend integration and backend logic",
    image: Bloggle,
    tech: ["MERN", "Tailwind"],
    code: "https://github.com/Chirag953/Bloggle",
    demo: "https://yourdemo.com/task-manager",
  },
];

function Project() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">
       Work samples that highlight technical expertise and real-world application. 📈
      </p>

      <div className="projects-list">
        {projects.map((project, index) => (
          <div
            className={`project-card ${index % 2 === 1 ? "reverse" : ""}`}
            key={index}
          >
            {/* Left/Right: Image */}
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            {/* Description */}
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.code} target="_blank" rel="noreferrer">
                  Code ↗
                </a>
                {/* <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;
