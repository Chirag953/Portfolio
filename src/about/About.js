import React from "react";
import "./About.css";
import pro_photo from "../assets/pro_photo.avif";
function About({
  title = "A dedicated Final-year B.Tech CSE student",
  
  text = `I’m Chirag Dutta, a final-year B.Tech CSE student passionate about building practical software. I work with the MERN stack and SQL. My background in data structures, algorithms, and core CS fundamentals helps me write efficient, well-tested code. I’ve built full-stack projects (authentication, databases, deployments), participated in hackathons, and enjoy learning new tools and design patterns. I often try new, effective, and easy solutions. I’m seeking internships where I can contribute to real products.`,
}) {
  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        {/* LEFT: image + circular badge */}
        <div className="about-left">
          <div className="about-image-wrap">
            <img src={pro_photo} alt="About visual" className="about-image" />
          </div>
        </div>

        {/* RIGHT: text */}
        <div className="about-right">
          <div className="about-label">ABOUT ME</div>
          <h2 className="about-heading">
            {title}
            
          </h2>

          <p className="about-paragraph">{text}</p>
        </div>
      </div>
    </section>
  );
}

export default About;
