import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        <div className="project-card">
          <h3>School Management System</h3>
          <p>
            Designed and developed a school management application to handle
            students, teachers, payments, and reports.
          </p>
          <span>.NET • PostgreSQL</span>
        </div>

        <div className="project-card">
          <h3>Enterprise Software Support</h3>
          <p>
            Provided Level 2 support, bug analysis, and data migration for
            enterprise software used by multiple clients.
          </p>
          <span>SQL • Windows Server • SLA</span>
        </div>

        <div className="project-card">
          <h3>Network Infrastructure Lab</h3>
          <p>
            Implemented VLANs, DHCP, and routing between departments using
            Cisco Packet Tracer.
          </p>
          <span>Networking • VLAN • Routing</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;
