import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Home.css"
import profilephoto from "../assets/profilephoto.jpeg"
import CHIRAG_DUTTAres from "../assets/CHIRAG_DUTTAres.docx.pdf"
function Home({
  name = "Chirag Dutta",
  subtitle = "Final-year CSE student building full-stack MERN apps — strong in algorithms, C++, and SQL.",
  githubUrl = "https://github.com/Chirag953",
  linkedinUrl = "https://www.linkedin.com/in/chirag-dutta-724904247/",
  
  
}) {
  const [displayName, setDisplayName] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = 120;
    const deletingSpeed = 70;
    const pauseAfterTyped = 800;
    const pauseAfterDeleted = 300;

    if (!deleting && charIndex >= name.length) {
      const t = setTimeout(() => setDeleting(true), pauseAfterTyped);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex === 0) {
      const t = setTimeout(() => setDeleting(false), pauseAfterDeleted);
      return () => clearTimeout(t);
    }

    const speed = deleting ? deletingSpeed : typingSpeed;

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayName(name.slice(0, charIndex + 1));
        setCharIndex(ci => ci + 1);
      } else {
        setDisplayName(name.slice(0, Math.max(0, charIndex - 1)));
        setCharIndex(ci => Math.max(0, ci - 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, name]);

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        {/* LEFT: text */}
        <div className="hero-left">
          <h1 className="hero-name">
            <span className="type">{displayName}</span><span className="cursor" aria-hidden>│</span>
          </h1>

          <h2 className="hero-role">{subtitle}</h2>

          <div className="hero-links">
            <a href={githubUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* RIGHT: photo + resume buttons */}
        <div className="hero-right">
          <div className="photo-wrap">
            <img src={profilephoto} alt={`${name} profile`} className="photo" />
          </div>

          <div className="resume-buttons">
            <a href={CHIRAG_DUTTAres} target="_blank" rel="noreferrer" className="btn view">View Resume</a>
            <a href={CHIRAG_DUTTAres} download className="btn download">Download Resume</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
