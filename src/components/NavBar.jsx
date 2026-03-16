import { useState } from 'react';
import './NavBar.css';
import GitHubIcon from "../icons/git.png";
import LinkedInIcon from "../icons/linkedin.png";

function NavBar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const container = section.querySelector('.about-container') || section;

      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const containerHeight = container.offsetHeight;
      const viewportHeight = window.innerHeight;

      let scrollPosition = containerTop - (viewportHeight / 2) + (containerHeight / 2);

      scrollPosition = Math.max(0, Math.min(scrollPosition, document.body.scrollHeight - viewportHeight));

      window.scrollTo({
        top: scrollPosition,
        behavior: 'smooth',
      });
    }
    setOpen(false); 
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        Mulheres Na Computação
      </div>

      <div className="navbar-right">
      
      <a 
        href="https://github.com/MelgesMoser" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <img src={GitHubIcon} alt="GitHub" className="navbar-icon" />
      </a>

      <a 
        href="https://www.linkedin.com/in/laura-melges-moser/" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <img src={LinkedInIcon} alt="LinkedIn" className="navbar-icon" />
      </a>
    </div>

      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </nav>
  );
}

export default NavBar;