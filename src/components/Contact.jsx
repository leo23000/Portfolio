import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p>
        Interested in working together or want to know more about my projects? 
        Reach out via email or connect with me online.
      </p>

      <div className="contact-links">
        <a href="mailto:ilyesayad94@gmail.com" className="contact-btn">Email Me</a>
        <a href="https://www.linkedin.com/in/ilyes-ayad-9919a1179/" target="_blank" rel="noopener noreferrer" className="contact-btn">LinkedIn</a>
        <a href="http://www.ayadilyesgithub.com/" target="_blank" rel="noopener noreferrer" className="contact-btn">GitHub</a>
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Ilyes Ayad. All rights reserved.</p>
      </footer>
    </section>
  );
}

export default Contact;
