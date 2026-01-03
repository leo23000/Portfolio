import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>

      <p className="about-intro">
        I am an IT Support Engineer with strong experience in enterprise
        environments, technical troubleshooting, and customer-facing support.
        I also have a solid background in web development and databases.
      </p>

      <div className="about-content">
        <div className="about-box">
          
          <h3>Experience</h3>
          <p>
            3+ years in IT Support (Level 1 & 2), handling incidents, migrations,
            software deployments, and SLA-based support in high-pressure
            environments.
          </p>
        </div>

        <div className="about-box">
          <h3>Technical Skills</h3>
          <p>
            Networking (VLAN, IP, DHCP), SQL (PostgreSQL, SQL Server),
            Linux/Windows Administration, React, Git, and troubleshooting
            enterprise systems.
          </p>
        </div>

        <div className="about-box">
          <h3>Education</h3>
          <p>
            Master’s Degree in Computer Science (Big Data) <br />
            University of Badji Mokhtar – Annaba
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
