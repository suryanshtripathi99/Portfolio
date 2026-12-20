import "./About.css";
import aboutme from "./aboutme.json";

export function AboutSection() {
  return (
    <section id="about" className="about-section">
      {aboutme.paragraphs.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </section>
  );
}

function About() {
  return (
    <section className="about">
      <p>Here is something about me.</p>
      <AboutSection />
    </section>
  );
}

export default About;
