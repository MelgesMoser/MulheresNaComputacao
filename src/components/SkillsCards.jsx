import "./SkillsCards.css";

import AdaLovelaceImg from "../assets/AdaLovelace.jpg";
import HopperImg from "../assets/hopper.jpg";
import HamiltonImg from "../assets/Hamilton.jpg";

function SkillsCards() {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">

        <div className="skill-card">
          <div className="card-image">
            <img src={AdaLovelaceImg} alt="Ada Lovelace" />
          </div>

          <h3>Ada Lovelace</h3>
          <p className="area-label">Primeira Programadora</p>
          <p className="area-description">
            Ada Lovelace foi a primeira pessoa a criar um algoritmo para uma máquina,
            sendo considerada a primeira programadora da história.
          </p>

          <a
            className="saiba-mais"
            href="https://pt.wikipedia.org/wiki/Ada_Lovelace"
            target="_blank"
            rel="noopener noreferrer"
          >
            Saiba mais →
          </a>
        </div>

        <div className="skill-card">
          <div className="card-image">
            <img src={HopperImg} alt="Grace Hopper" />
          </div>

          <h3>Grace Hopper</h3>
          <p className="area-label">Vovó do COBOL</p>
          <p className="area-description">
            Grace Hopper foi pioneira da computação e responsável pela criação
            do primeiro compilador e pelo desenvolvimento do COBOL.
          </p>

          <a
            className="saiba-mais"
            href="https://pt.wikipedia.org/wiki/Grace_Hopper"
            target="_blank"
            rel="noopener noreferrer"
          >
            Saiba mais →
          </a>
        </div>

        <div className="skill-card">
          <div className="card-image">
            <img src={HamiltonImg} alt="Margaret Hamilton" />
          </div>

          <h3>Margaret Hamilton</h3>
          <p className="area-label">Engenheira de Software</p>
          <p className="area-description">
            Margaret Hamilton liderou o desenvolvimento do software
            da missão Apollo 11 que levou o homem à Lua.
          </p>

          <a
            className="saiba-mais"
            href="https://pt.wikipedia.org/wiki/Margaret_Hamilton_(cientista_da_computa%C3%A7%C3%A3o)"
            target="_blank"
            rel="noopener noreferrer"
          >
            Saiba mais →
          </a>
        </div>

      </div>
    </section>
  );
}

export default SkillsCards;