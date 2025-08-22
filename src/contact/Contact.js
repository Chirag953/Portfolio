import React from "react";
import "./contact.css";

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-title">Contact</h2>
      <p className="section-subtitle">Let’s connect 🤝</p>

      <div className="contact-info">
        <a
          href="mailto:chiragdutta953@gmail.com"
          className="contact-item"
          aria-label="Send email to Chirag"
        >
          chiragdutta953@gmail.com
        </a>

        <a
          href="tel:+917906099119"
          className="contact-item"
          aria-label="Call Chirag"
        >
          +91 79060 99119
        </a>

        <a
          href="https://www.linkedin.com/in/chirag-dutta-724904247/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
          aria-label="Open Chirag's LinkedIn profile"
        >
          Linkedin: Chirag Dutta
        </a>
      </div>
    </section>
  );
}

export default Contact;
