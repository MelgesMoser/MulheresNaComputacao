import './About.css';
import { useEffect } from 'react';

function About() {

  useEffect(() => {
    const container = document.querySelector('.about-container');
    if (!container) return;

    container.querySelectorAll('.particle').forEach(p => p.remove());

    const numParticles = 100; 
    for (let i = 0; i < numParticles; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';

      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';

      const size = Math.random() * 4 + 1;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';

      const duration = Math.random() * 6 + 4; 
      particle.style.animationDuration = duration + 's';
      particle.style.animationDelay = Math.random() * 5 + 's';

      container.appendChild(particle);
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      container.querySelectorAll('.particle').forEach((p, index) => {
        const speed = (index % 5 + 1) * 0.2; 
        p.style.transform = `translateY(${scrollTop * speed}px)`;
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);

  }, []);

  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2>Mulheres que Transformaram a Computação</h2>
        <h3>Uma homenagem às pioneiras e inovadoras que ajudaram a construir o mundo da tecnologia.</h3>
        <p>
          Este site foi criado em celebração ao Dia Internacional da Mulher, 
          com o objetivo de reconhecer e valorizar as contribuições das mulheres 
          na história da computação. Desde os primeiros algoritmos até os avanços tecnológicos
          atuais, diversas mulheres desempenharam um papel fundamental no desenvolvimento 
          da tecnologia. Suas descobertas, ideias e inovações ajudaram a moldar o mundo 
          digital que conhecemos hoje e continuam inspirando novas gerações a seguir caminhos 
          na ciência e na tecnologia.
        </p>
      </div>

    </section>
  );
}

export default About;