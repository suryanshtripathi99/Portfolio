import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h1>Contact Me</h1>
      <p>Let's connect!</p>

      <div className="contact-info">
        
        <a href="mailto:tumhara.naam@gmail.com" className="contact-btn email">
          <Mail size={20} />
          <span className="default-text">Email</span>
          <span className="hover-text">tumhara.naam@gmail.com</span>
        </a>

        
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn linkedin"
        >
          <Globe size={20} />
          <span>LinkedIn</span>
        </a>

        
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn github"
        >
          <SiGithub size={20} />
          <span>GitHub</span>
        </a>

        
        <button type="button" className="contact-btn location">
          <MapPin size={20} />
          <span className="default-text">Location</span>
          <span className="hover-text">Kanpur, UP, India</span>
        </button>

        
        <button type="button" className="contact-btn phone">
          <Phone size={20} />
          <span>Phone</span>
        </button>
      </div>
    </section>
  );
}

export default Contact;
