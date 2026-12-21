import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h1>Contact Me</h1>
      <p>Let's connect!</p>

      <div className="contact-info">
        {/* 1. Email: Hover par reveal + Click par mail app open */}
        <a href="mailto:tumhara.naam@gmail.com" className="contact-btn email">
          <Mail size={20} />
          <span className="default-text">Email</span>
          <span className="hover-text">tumhara.naam@gmail.com</span>
        </a>

        {/* 2. LinkedIn: Direct link */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn linkedin"
        >
          <Globe size={20} />
          <span>LinkedIn</span>
        </a>

        {/* 3. GitHub: Direct link */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn github"
        >
          <SiGithub size={20} />
          <span>GitHub</span>
        </a>

        {/* 4. Location: Hover par Kanpur, UP, India reveal hoga */}
        <button type="button" className="contact-btn location">
          <MapPin size={20} />
          <span className="default-text">Location</span>
          <span className="hover-text">Kanpur, UP, India</span>
        </button>

        {/* 5. Phone: Simple button (no number displayed) */}
        <button type="button" className="contact-btn phone">
          <Phone size={20} />
          <span>Phone</span>
        </button>
      </div>
    </section>
  );
}

export default Contact;
