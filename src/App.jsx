import './App.css'

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}

      <header className="navbar">
        <div className="logo">
          Asociación Café Colaborativo
        </div>

        <nav className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#proyecto">Proyecto</a>
          <a href="#impacto">Impacto</a>
          <a href="#cafe">Café</a>
          <a href="#aliados">Aliados</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* HERO */}

      <section className="hero" id="inicio">
        <div className="overlay"></div>

        <div className="hero-content">
          <p className="hero-tag">
            CAFÉ ESPECIAL • TRANSFORMACIÓN • COMUNIDAD
          </p>

          <h1>
            Asociación <br />
            Café Colaborativo
          </h1>

          <p className="hero-text">
            Impulsamos caficultores del Eje Cafetero mediante
            transformación, innovación y comercialización de café especial
            colombiano.
          </p>

          <div className="hero-buttons">
            <a href="#proyecto" className="gold-btn">
              Nuestro Proyecto
            </a>

            <a href="#contacto" className="outline-btn">
              Contáctanos
            </a>
          </div>
        </div>
      </section>

      {/* NOSOTROS */}

      <section className="section about" id="nosotros">

        <div className="about-text">
          <h2>Nuestra Esencia</h2>

          <p>
            Somos una asociación enfocada en fortalecer el ecosistema
            cafetero colombiano a través de procesos de transformación,
            innovación y comercialización de café especial.
          </p>

          <p>
            Trabajamos junto a caficultores, profesionales y aliados
            estratégicos para generar valor agregado y oportunidades reales
            para las comunidades rurales.
          </p>

          <div className="stats">
            <div>
              <h3>+150</h3>
              <span>Caficultores Impactados</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>Café Colombiano</span>
            </div>

            <div>
              <h3>+7</h3>
              <span>Empleos Directos</span>
            </div>
          </div>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1400&auto=format&fit=crop"
            alt="Cafe"
          />
        </div>

      </section>

      {/* PROYECTO */}

      <section className="section project" id="proyecto">

        <div className="section-title">
          <span>PROYECTO PRINCIPAL</span>
          <h2>Centro de Transformación de Café Especial</h2>
        </div>

        <div className="cards">

          <div className="card">
            <h3>Fermentación Controlada</h3>
            <p>
              Implementación de procesos especializados y controlados
              para mejorar calidad y perfil sensorial.
            </p>
          </div>

          <div className="card">
            <h3>Secado y Trilla</h3>
            <p>
              Procesos técnicos para garantizar estabilidad,
              trazabilidad y valor agregado.
            </p>
          </div>

          <div className="card">
            <h3>Tostión y Empaque</h3>
            <p>
              Producción de café premium listo para mercados
              nacionales e internacionales.
            </p>
          </div>

        </div>

      </section>

      {/* IMPACTO */}

      <section className="impact" id="impacto">

        <div className="impact-content">

          <div className="impact-box">
            <h2>Impacto Social y Productivo</h2>

            <p>
              Buscamos conectar directamente al productor con mercados
              especializados, fortaleciendo ingresos y mejorando la
              competitividad del café colombiano.
            </p>
          </div>

          <div className="impact-grid">

            <div className="impact-card">
              <h3>Capacitación</h3>
              <p>Formación técnica y empresarial.</p>
            </div>

            <div className="impact-card">
              <h3>Innovación</h3>
              <p>Procesos modernos y sostenibles.</p>
            </div>

            <div className="impact-card">
              <h3>Exportación</h3>
              <p>Apertura a mercados internacionales.</p>
            </div>

            <div className="impact-card">
              <h3>Comunidad</h3>
              <p>Desarrollo económico regional.</p>
            </div>

          </div>

        </div>

      </section>

      {/* CAFÉ */}

      <section className="section products" id="cafe">

        <div className="section-title">
          <span>NUESTRO CAFÉ</span>
          <h2>Café Especial Colombiano</h2>
        </div>

        <div className="product-grid">

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=1200&auto=format&fit=crop"
              alt=""
            />

            <h3>Café Natural</h3>

            <p>
              Perfil intenso con notas frutales y dulces.
            </p>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop"
              alt=""
            />

            <h3>Café Honey</h3>

            <p>
              Dulzor pronunciado y acidez balanceada.
            </p>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop"
              alt=""
            />

            <h3>Café Lavado</h3>

            <p>
              Perfil limpio y elegante del Eje Cafetero.
            </p>
          </div>

        </div>

      </section>

      {/* ALIADOS */}

      <section className="section allies" id="aliados">

        <div className="section-title">
          <span>ALIADOS Y PROYECCIÓN</span>
          <h2>Construyendo oportunidades</h2>
        </div>

        <div className="allies-grid">

          <div className="ally">
            SENA Fondo Emprender
          </div>

          <div className="ally">
            Minciencias
          </div>

          <div className="ally">
            Caficultores del Eje Cafetero
          </div>

          <div className="ally">
            Mercados Internacionales
          </div>

        </div>

      </section>

      {/* CONTACTO */}

      <section className="section contact" id="contacto">

        <div className="contact-box">

          <div className="contact-info">
            <span>CONTACTO</span>

            <h2>Hablemos de Café</h2>

            <p>
              Estamos abiertos a alianzas, distribución,
              comercialización y proyectos de innovación.
            </p>

            <div className="contact-data">
              <p>📍 Pereira, Risaralda - Colombia</p>
              <p>📞 57 311 4999226</p>
              <p>✉ contacto@cafecolaborativo.com</p>
            </div>
          </div>

         <form
  className="contact-form"
  onSubmit={(e) => {
    e.preventDefault()

    const nombre = e.target.nombre.value
    const correo = e.target.correo.value
    const mensaje = e.target.mensaje.value

    const texto = `Hola, soy ${nombre}. Mi correo es ${correo}. Mensaje: ${mensaje}`
    const url = `https://wa.me/573114999226?text=${encodeURIComponent(texto)}`

    window.open(url, '_blank')
  }}
>
  <input name="nombre" type="text" placeholder="Nombre" required />

  <input name="correo" type="email" placeholder="Correo electrónico" required />

  <textarea
    name="mensaje"
    placeholder="Escribe tu mensaje"
    rows="6"
    required
  ></textarea>

  <button type="submit" className="gold-btn">
    Enviar por WhatsApp
  </button>
</form>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-grid">

          <div>
            <h3>Asociación Café Colaborativo</h3>

            <p>
              Café especial colombiano, innovación,
              transformación y desarrollo regional.
            </p>
          </div>

          <div>
            <h4>Explorar</h4>

            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#proyecto">Proyecto</a>
            <a href="#contacto">Contacto</a>
          </div>

          <div>
            <h4>Contacto</h4>

            <p>Pereira, Colombia</p>
            <p>+57 300 000 0000</p>
            <p>contacto@cafecolaborativo.com</p>
          </div>

        </div>

        <div className="copyright">
          © 2026 Asociación Café Colaborativo
        </div>

      </footer>

    </div>
  )
}

export default App