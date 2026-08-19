import React, { useState } from "react";
import "./App.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaDownload, FaEye } from "react-icons/fa";
function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : "light"}>
      <nav>
        <span className="logo">sinchana</span>
        <div className="nav-right">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
          <button className="toggle" onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      <div className="hero">
  <div>
    <span className="hello-badge">Hello.</span>
    <h1>Sinchana Shetty C J</h1>
    <p className="role-line">Software Developer | Data Analyst</p>
    <p className="hero-desc">I build efficient backend systems and data-driven applications that help teams make smarter decisions and deliver measurable outcomes.</p>
    <div className="buttons">
  <a href="/resume.pdf" download rel="noopener noreferrer">
    <button className="btn-primary"><FaDownload className="btn-icon" /> Download CV</button>
  </a>
  <a href="#projects">
    <button className="btn-secondary"><FaEye className="btn-icon" /> View Work</button>
  </a>
</div>
  </div>
  <img src="/profile.jpeg" alt="profile" />
</div>

      <section id="about">
        <h2>About</h2>
        <p>I am an MCA graduate specializing in Data Science with a strong foundation in Artificial Intelligence and Machine Learning. I build efficient backend systems and data-driven applications that solve real-world problems. With hands-on experience in Python, SQL, and Flask, I focus on developing scalable and clean solutions.</p>
        <p>I am continuously enhancing my expertise in AI/ML and modern technologies to create impactful applications. I am a quick learner with strong problem-solving skills and a passion for building user-friendly systems. I am currently seeking opportunities to apply my knowledge and grow professionally, with a long-term goal of becoming a skilled AI/ML engineer building scalable and real-world solutions.</p>
        <p>Beyond academics, I enjoy building projects end-to-end from designing the model or system architecture to deploying something that actually works. I'm someone who prefers understanding a problem deeply before jumping into code, and I take pride in writing solutions that are both functional and maintainable.</p>
      </section>

      <section id="skills">
        <h2>Skills & Technologies</h2>

        <div className="skill-group">
          <h3>Programming</h3>
          <p className="skill-list">Python • C • SQL</p>
          <p className="skill-desc">Writing efficient, structured, and scalable code for backend and data-driven applications</p>
        </div>

        <div className="skill-group">
          <h3>Web Development</h3>
          <p className="skill-list">HTML • CSS • JavaScript • Tailwind CSS</p>
          <p className="skill-desc">Building responsive, modern, and user-friendly web interfaces</p>
        </div>

        <div className="skill-group">
          <h3>Frameworks & Tools</h3>
          <p className="skill-list">Flask • AWS • GitHub • VS Code</p>
          <p className="skill-desc">Developing backend systems, APIs, and managing version control</p>
        </div>

        <div className="skill-group">
          <h3>Data Science & AI/ML</h3>
          <p className="skill-list">Machine Learning • TensorFlow • Pandas • NumPy • Scikit-learn • Matplotlib</p>
          <p className="skill-desc">Data analysis, model building, and extracting meaningful insights</p>
        </div>
        <div className="skill-group">
          <h3>Data Analysis & Visualization</h3>
          <p className="skill-list">Power BI • Tableau • Excel • Data Cleaning • Dashboards</p>
          <p className="skill-desc">Transforming raw data into clear visualizations and actionable business insights</p>
       </div>

        <div className="skill-group">
          <h3>Database</h3>
          <p className="skill-list">MySQL • MongoDB</p>
          <p className="skill-desc">Database design, queries, and efficient data handling</p>
        </div>
      </section>

      <section id="projects">
        <h2>Things I've Built</h2>

        <div className="projects-grid">
          <div className="project-card">
            <span className="project-tag">AI / MACHINE LEARNING</span>
            <h3>Smart Energy Theft Analyzer</h3>
            <p className="skill-desc">An intelligent system designed to detect electricity theft using data analysis and machine learning techniques. Analyzes consumption patterns and identifies anomalies to help reduce power loss and improve efficiency in energy distribution.</p>
            <ul className="project-highlights">
              <li>Developed a data-driven model to detect unusual electricity usage patterns</li>
              <li>Implemented machine learning algorithms for anomaly detection</li>
              <li>Improved accuracy in identifying potential theft cases</li>
              <li>Designed a scalable system for real-time monitoring and analysis</li>
            </ul>
            <div className="tech-tags">
              <span className="tech-tag">Python</span>
              <span className="tech-tag">Machine Learning</span>
              <span className="tech-tag">Pandas</span>
              <span className="tech-tag">NumPy</span>
              <span className="tech-tag">Scikit-learn</span>
              <span className="tech-tag">MySQL</span>
            </div>
            <a href="https://github.com/sinchanashettycj/smart-energy-theft-analyzer" target="_blank" rel="noopener noreferrer" className="repo-link">GitHub Repository</a>
            
          </div>

          <div className="project-card">
            <span className="project-tag">FULL STACK</span>
            <h3>ServeSmart – Event-Based Catering Platform</h3>
            <p className="skill-desc">A full-stack web application that connects customers with catering services, enabling seamless booking, menu customization, and secure payments, with real-time communication and intelligent service matching.</p>
            <ul className="project-highlights">
              <li>Built a responsive web application for catering service booking</li>
              <li>Implemented user authentication and role-based access (Admin, Customer, Caterer)</li>
              <li>Integrated secure payment gateway for online transactions</li>
              <li>Enabled real-time communication between users using modern web technologies</li>
              <li>Designed scalable architecture with cloud deployment support</li>
            </ul>
            <div className="tech-tags">
              <span className="tech-tag">React.js</span>
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">Express.js</span>
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">Tailwind CSS</span>
              <span className="tech-tag">JWT</span>
            </div>
            <a href="https://github.com/sinchanashettycj/ServeSmart---app" target="_blank" rel="noopener noreferrer" className="repo-link">GitHub Repository</a>
            
          </div>
        </div>
      </section>

      <section id="education">
        <h2>Education</h2>
        <div className="project-card">
    <span className="project-tag">NOV 2024 – JUL 2026 </span>
    <h3>Master of Computer Applications (MCA)</h3>
    <p className="skill-desc">Presidency College (Autonomous) — Bengaluru, India</p>
    <p className="skill-desc">Specializing in AI and Data Science.</p>
  </div>

  <div className="project-card">
    <span className="project-tag">JUL 2021 – AUG 2024</span>
    <h3>Bachelor of Science (B.Sc.)</h3>
    <p className="skill-desc">IDSG College — Chikkamagaluru, India</p>
    <p className="skill-desc">Kuvempu University</p>
  </div>
</section>

      <section id="certifications">
        <h2>Certifications</h2>
         <div className="cert-grid">
    <div className="cert-card">
      <h3>Deep Learning with Python: CNN, ANN & RNN Specialization</h3>
      <p className="cert-source">Coursera</p>
    </div>
    <div className="cert-card">
      <h3>Introduction to Deep Learning & Neural Networks with Keras</h3>
      <p className="cert-source">IBM</p>
    </div>
    <div className="cert-card">
      <h3>Supervised Machine Learning: Regression and Classification</h3>
      <p className="cert-source">Stanford Online</p>
    </div>
    <div className="cert-card">
      <h3>Building Data Visualizations and Reports Using Power BI</h3>
      <p className="cert-source">EDUCBA</p>
    </div>
    <div className="cert-card">
      <h3>Google Data Analytics Professional Certificate</h3>
      <p className="cert-source">Google</p>
    </div>
    <div className="cert-card">
      <h3>The Complete Python Bootcamp: From Zero to Hero in Python</h3>
      <p className="cert-source">Udemy</p>
    </div>
    <div className="cert-card">
      <h3>AWS Cloud Practitioner Essentials</h3>
      <p className="cert-source">Amazon Web Services</p>
    </div>
    <div className="cert-card">
      <h3>Deloitte Australia – Data Analytics Job Simulation</h3>
      <p className="cert-source">Forage</p>
    </div>
  </div>
</section>

      <section id="contact">
  <h2>Let's Connect</h2>
  <p>I'm open to opportunities in Software Development, Data Analysis, and AI/ML. Reach out through any of the links below.</p>

  <div className="contact-grid">
  <a href="mailto:cjsinchana01072003@gmail.com" className="contact-card">
    <FaEnvelope className="contact-icon-svg" />
    <span className="contact-label">Email</span>
    <span className="contact-value">cjsinchana01072003@gmail.com</span>
  </a>

  <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="contact-card">
    <FaLinkedin className="contact-icon-svg" />
    <span className="contact-label">LinkedIn</span>
    <span className="contact-value">Connect with me</span>
  </a>

  <a href="https://github.com/sinchanashettycj" target="_blank" rel="noopener noreferrer" className="contact-card">
    <FaGithub className="contact-icon-svg" />
    <span className="contact-label">GitHub</span>
    <span className="contact-value">See my code</span>
  </a>
</div>

  <div className="availability">
    <span className="dot green"></span> Open to internships, full-time roles & collaborations in Software Development, Data Analytics & AI
    <br />
    <span className="dot blue"></span> Based in India, open to remote work
  </div>
</section>
    </div>
  );
}

export default App;