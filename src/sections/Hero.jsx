import { useNavigate } from "react-router"

import "./Hero.css";
import tele from "../assets/tele.png";

function Hero() {
  return (
    <section className="hero-container">
      <div className="hero">
        <h1 className="h1">Welcome to My Portfolio</h1>

        <p className="p">
          I'm Suryansh, an AI full-stack engineer
        </p>

        <p className="p2">
          I build complex web apps end to end, from pixel-perfect UI
          to the LLM pipelines that power them. I keep learning because
          the tools change fast, and the fundamentals never stop mattering.
          Off the keyboard, I'm on a trail somewhere, lifting, or deep in a playlist.

          Forward deployed engineer at Roboto Studio,
          solving enterprise-scale problems for teams in the US and Europe.
        </p>
      </div>

      <div className="right-side">
        <img src={tele} alt="tele" className="tele" />
      </div>
    </section>
  );
}

export default Hero;
