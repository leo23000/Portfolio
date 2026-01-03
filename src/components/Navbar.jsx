import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Ilyes Ayad</div>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#skills">Core IT Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
