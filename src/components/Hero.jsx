import "./Hero.css";
import profilePic from "./profiles.jpg"; // import your image

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Hi, I’m <span>Ilyes Ayad</span>
        </h1>
        <h2>IT Support Engineer | Web Developer</h2>
        <p>
          Experienced in enterprise software support, networking, databases,
          and modern web development. Passionate about building reliable and
          scalable solutions.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </div>

      {/* Profile Image */}
      <div className="hero-image">
        <img src={profilePic} alt="Ilyes Ayad" />
      </div>
    </section>
  );
}

export default Hero;
