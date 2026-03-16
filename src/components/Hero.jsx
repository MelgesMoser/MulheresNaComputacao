import './Hero.css'
import logo from '../assets/logo.png'

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="hero-text-area">
          <h1 className="hero-title">
            Elas programam o <span>futuro</span>
          </h1>

          <p className="hero-text">
            Conheça mulheres que desafiaram barreiras, inovaram na
            tecnologia e abriram caminhos para novas gerações na computação.
          </p>
        </div>

        <div className="hero-image">
          <img src={logo} alt="Logo mulheres na tecnologia" />
        </div>

      </div>

    </section>
  )
}

export default Hero