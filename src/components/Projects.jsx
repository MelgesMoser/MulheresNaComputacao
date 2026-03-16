import "./Projects.css";

import PetSistemaIcon from "../icons/PetSistema.png";
import womakersCodeIcon from "../icons/womakersCode.png";
import prograIcon from "../icons/programaria.png";
import reprogramaIcon from "../icons/reprograma.png";

function Certifications() {
  return (
    <section className="projetos">
      <div className="projetos-container">
        <p className="projetos-title">Projetos</p>

        <div className="projetos-logos">
          <a href="https://petsistemas.ufms.br/projetos/mulheres-na-computacao/" target="_blank" rel="noopener noreferrer">
            <img src={PetSistemaIcon}  />
          </a>

          <a href="https://womakerscode.org/en/" target="_blank" rel="noopener noreferrer">
            <img src={womakersCodeIcon}  />
          </a>

          <a href="https://www.programaria.org/?gad_source=1&gad_campaignid=23533782612&gbraid=0AAAABCBt9iwDBYHoYKSjO6q4pL1-mSXYD&gclid=CjwKCAjw1N7NBhAoEiwAcPchp8qFLr3ze-viYg_i0tSl4sBD3uQdWFCnrg7f8S9hFNQ9sogBpAB0FxoCBrAQAvD_BwE" target="_blank" rel="noopener noreferrer">
            <img src={prograIcon}  />
          </a>

          <a href="https://reprograma.com.br/" target="_blank" rel="noopener noreferrer">
            <img src={reprogramaIcon} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Certifications;