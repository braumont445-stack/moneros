import { Hono } from 'hono'
import { renderer } from './renderer'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

app.use(renderer)

app.get('/', (c) => {
  return c.render(
    <>
      {/* Navbar */}
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
          <a class="navbar-brand" href="/">
            <i class="fas fa-hat-cowboy me-2"></i>
            <strong>MONEROS</strong>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" href="#inicio">Inicio</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#productos">Productos</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#nosotros">Nosotros</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#contacto">Contacto</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Carousel Hero Section */}
      <div id="carouselHero" class="carousel slide carousel-fade" data-bs-ride="carousel">
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#carouselHero" data-bs-slide-to="0" class="active"></button>
          <button type="button" data-bs-target="#carouselHero" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselHero" data-bs-slide-to="2"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <div class="carousel-bg" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
            <div class="carousel-container">
              <div class="row align-items-center">
                <div class="col-md-6">
                  <h1 class="display-3 fw-bold text-white mb-3">Tu idea, en tu cabeza</h1>
                  <p class="lead text-white mb-4">
                    Diseños propios y personalizados de gorras. Envíos a toda la República Mexicana.
                  </p>
                  <a href="#productos" class="btn btn-light btn-lg">
                    Ver Productos <i class="fas fa-arrow-right ms-2"></i>
                  </a>
                </div>
                <div class="col-md-6">
                  <img src="/static/gorra1.png" alt="Gorra personalizada" class="img-fluid carousel-image" />
                </div>
              </div>
            </div>
          </div>
          
          <div class="carousel-item">
            <div class="carousel-bg" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);"></div>
            <div class="carousel-container">
              <div class="row align-items-center">
                <div class="col-md-6">
                  <h1 class="display-3 fw-bold text-white mb-3">Diseños Exclusivos</h1>
                  <p class="lead text-white mb-4">
                    Parches de cuero premium con logos personalizados. Calidad garantizada en cada gorra.
                  </p>
                  <a href="#contacto" class="btn btn-light btn-lg">
                    Contactar Ahora <i class="fas fa-phone ms-2"></i>
                  </a>
                </div>
                <div class="col-md-6">
                  <img src="/static/gorra2.png" alt="Logo exclusivo" class="img-fluid carousel-image" />
                </div>
              </div>
            </div>
          </div>

          <div class="carousel-item">
            <div class="carousel-bg" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);"></div>
            <div class="carousel-container">
              <div class="row align-items-center">
                <div class="col-md-6">
                  <h1 class="display-3 fw-bold text-white mb-3">De 1 hasta 100</h1>
                  <p class="lead text-white mb-4">
                    Nos adaptamos a tu presupuesto. Desde una gorra hasta pedidos al mayoreo.
                  </p>
                  <a href="#nosotros" class="btn btn-light btn-lg">
                    Conoce Más <i class="fas fa-info-circle ms-2"></i>
                  </a>
                </div>
                <div class="col-md-6">
                  <img src="/static/gorra3.png" alt="Variedad de gorras" class="img-fluid carousel-image" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselHero" data-bs-slide="prev">
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselHero" data-bs-slide="next">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Features Section */}
      <section id="nosotros" class="py-5 bg-light">
        <div class="container">
          <div class="row text-center mb-5">
            <div class="col-lg-12">
              <h2 class="display-5 fw-bold">¿Por qué elegirnos?</h2>
              <p class="lead text-muted">Estamos comprometidos con darte los mejores diseños</p>
            </div>
          </div>
          <div class="row g-4">
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                  <div class="feature-icon bg-primary text-white rounded-circle mb-3 mx-auto">
                    <i class="fas fa-palette fa-2x"></i>
                  </div>
                  <h3 class="h5">Diseños Personalizados</h3>
                  <p class="text-muted">Tu pones la idea, nosotros te la ponemos en la cabeza. Diseños únicos adaptados a tu estilo.</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                  <div class="feature-icon bg-success text-white rounded-circle mb-3 mx-auto">
                    <i class="fas fa-industry fa-2x"></i>
                  </div>
                  <h3 class="h5">Fabricantes Directos</h3>
                  <p class="text-muted">Somos fabricantes, no intermediarios. Mejor precio y calidad garantizada en cada pieza.</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                  <div class="feature-icon bg-warning text-white rounded-circle mb-3 mx-auto">
                    <i class="fas fa-truck fa-2x"></i>
                  </div>
                  <h3 class="h5">Envíos Nacionales</h3>
                  <p class="text-muted">Hacemos envíos a toda la República Mexicana. Tu pedido llegará donde lo necesites.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" class="py-5">
        <div class="container">
          <div class="row text-center mb-5">
            <div class="col-lg-12">
              <h2 class="display-5 fw-bold">Nuestros Estilos</h2>
              <p class="lead text-muted">Amplio catálogo de estilos y diseños para elegir</p>
            </div>
          </div>
          <div class="row g-4">
            <div class="col-md-4">
              <div class="card product-card h-100 border-0 shadow-sm">
                <img src="/static/gorra1.png" class="card-img-top" alt="Gorra Trucker" />
                <div class="card-body">
                  <h5 class="card-title">Gorras Trucker</h5>
                  <p class="card-text">Estilo clásico con malla trasera. Perfectas para bordados y parches personalizados.</p>
                  <ul class="list-unstyled">
                    <li><i class="fas fa-check text-success me-2"></i>Frente estructurado</li>
                    <li><i class="fas fa-check text-success me-2"></i>Malla transpirable</li>
                    <li><i class="fas fa-check text-success me-2"></i>Ajuste snap-back</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card product-card h-100 border-0 shadow-sm">
                <img src="/static/gorra2.png" class="card-img-top" alt="Parches de Cuero" />
                <div class="card-body">
                  <h5 class="card-title">Parches de Cuero</h5>
                  <p class="card-text">Logos exclusivos en parches de cuero genuino. Dale un toque premium a tu gorra.</p>
                  <ul class="list-unstyled">
                    <li><i class="fas fa-check text-success me-2"></i>Cuero genuino</li>
                    <li><i class="fas fa-check text-success me-2"></i>Diseños personalizados</li>
                    <li><i class="fas fa-check text-success me-2"></i>Alta durabilidad</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card product-card h-100 border-0 shadow-sm">
                <img src="/static/gorra3.png" class="card-img-top" alt="Colección Variada" />
                <div class="card-body">
                  <h5 class="card-title">Diseños Propios</h5>
                  <p class="card-text">Colección exclusiva de diseños Moneros. Estilos únicos listos para llevar.</p>
                  <ul class="list-unstyled">
                    <li><i class="fas fa-check text-success me-2"></i>Diseños exclusivos</li>
                    <li><i class="fas fa-check text-success me-2"></i>Varios colores</li>
                    <li><i class="fas fa-check text-success me-2"></i>Stock disponible</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section class="py-5 bg-dark text-white">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-8">
              <h2 class="display-6 fw-bold mb-3">¿Listo para tu diseño personalizado?</h2>
              <p class="lead mb-0">Nos adaptamos a tu presupuesto. De 1 hasta 100 gorras, tú decides.</p>
            </div>
            <div class="col-lg-4 text-lg-end">
              <a href="#contacto" class="btn btn-light btn-lg">
                <i class="fas fa-comments me-2"></i>Cotizar Ahora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" class="py-5">
        <div class="container">
          <div class="row text-center mb-5">
            <div class="col-lg-12">
              <h2 class="display-5 fw-bold">Contáctanos</h2>
              <p class="lead text-muted">Estamos en Compostela, Nayarit</p>
            </div>
          </div>
          <div class="row g-4">
            <div class="col-md-4">
              <div class="card border-0 shadow-sm h-100">
                <div class="card-body text-center p-4">
                  <div class="contact-icon bg-primary text-white rounded-circle mb-3 mx-auto">
                    <i class="fas fa-map-marker-alt fa-2x"></i>
                  </div>
                  <h5>Ubicación</h5>
                  <p class="text-muted mb-0">Compostela, Nayarit<br/>México</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card border-0 shadow-sm h-100">
                <div class="card-body text-center p-4">
                  <div class="contact-icon bg-success text-white rounded-circle mb-3 mx-auto">
                    <i class="fas fa-whatsapp fa-2x"></i>
                  </div>
                  <h5>WhatsApp</h5>
                  <p class="text-muted mb-0">Envíanos un mensaje<br/>para cotizar</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card border-0 shadow-sm h-100">
                <div class="card-body text-center p-4">
                  <div class="contact-icon bg-info text-white rounded-circle mb-3 mx-auto">
                    <i class="fas fa-truck fa-2x"></i>
                  </div>
                  <h5>Envíos</h5>
                  <p class="text-muted mb-0">A toda la<br/>República Mexicana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer class="bg-dark text-white py-4">
        <div class="container">
          <div class="row">
            <div class="col-md-6">
              <h5><i class="fas fa-hat-cowboy me-2"></i>MONEROS</h5>
              <p class="text-muted mb-0">Fabricantes de gorras personalizadas</p>
              <p class="text-muted small">Tu pones la idea, nosotros te la ponemos en la cabeza</p>
            </div>
            <div class="col-md-6 text-md-end">
              <p class="text-muted mb-2">Compostela, Nayarit, México</p>
              <div class="social-icons">
                <a href="#" class="text-white me-3"><i class="fab fa-facebook fa-lg"></i></a>
                <a href="#" class="text-white me-3"><i class="fab fa-instagram fa-lg"></i></a>
                <a href="#" class="text-white"><i class="fab fa-whatsapp fa-lg"></i></a>
              </div>
            </div>
          </div>
          <hr class="my-3 bg-secondary" />
          <div class="row">
            <div class="col-12 text-center">
              <p class="text-muted small mb-0">&copy; 2025 Moneros. Todos los derechos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
})

export default app
