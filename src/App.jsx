import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import './App.css'

const imageFiles = {
  hero: 'upq.png',
  experience: 'experiencia-barbacoa.jpg',
  menuClasico: 'menu-taco-clasico.jpg',
  menuEspecial: 'menu-taco-especial.jpg',
  menuConsome: 'menu-consome.jpg',
  menuCombo: 'menu-combo.jpg',
}

const valueItems = [
  'Hecho lento.',
  'Servido al momento.',
  'Recordado siempre.',
]

const menuItems = [
  {
    title: 'Taco Clásico',
    description: 'Barbacoa suave y jugosa, al estilo tradicional.',
    price: '$25',
    image: imageFiles.menuClasico,
  },
  {
    title: 'Taco Especial',
    description: 'Con queso fundido y un toque ahumado.',
    price: '$32',
    image: imageFiles.menuEspecial,
  },
  {
    title: 'Consomé',
    description: 'Caldo concentrado, profundo y reconfortante.',
    price: '$20',
    image: imageFiles.menuConsome,
  },
  {
    title: 'Combo',
    description: 'Tres tacos + consomé.',
    price: '$70',
    image: imageFiles.menuCombo,
  },
]

function ProductionImage({ fileName, alt, className = '', fallbackMessage, overlay }) {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setHasError(false)
  }, [fileName])

  return (
    <div className={`production-image ${className} ${hasError ? 'is-fallback' : ''}`.trim()}>
      {!hasError ? (
        <img
          src={`/images/${fileName}`}
          alt={alt}
          className="production-image__media"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="production-image__fallback" role="status" aria-live="polite">
          <span className="production-image__fallback-label">Imagen pendiente</span>
          <strong>{fileName}</strong>
          <p>{fallbackMessage}</p>
        </div>
      )}
      {overlay ? <div className="production-image__overlay">{overlay}</div> : null}
    </div>
  )
}

function Reveal({ children, className = '', delay = 0, amount = 0.25 }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: amount,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [amount])

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}s` }}
    >
      {children}
    </div>
  )
}

function App() {
  const [heroReady, setHeroReady] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) {
      setHeroReady(true)
      return undefined
    }

    const frame = window.requestAnimationFrame(() => setHeroReady(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 821px)')
    const handleViewportChange = (event) => {
      if (event.matches) {
        setIsMobileMenuOpen(false)
      }
    }

    media.addEventListener('change', handleViewportChange)
    return () => media.removeEventListener('change', handleViewportChange)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', isMobileMenuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [isMobileMenuOpen])

  const whatsappUrl =
    'https://api.whatsapp.com/send?phone=524481519373&text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20BarbaCode'
  const mapsUrl = 'https://maps.app.goo.gl/SF26e3BrNeHRX3c89'
  const mapsEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3737.5430700489924!2d-100.12780222445534!3d20.483952181032535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d36db4d43c1581%3A0xe06048289e5bf12c!2sPanamericana%20137%2C%2076729%20El%20Sauz%2C%20Qro.!5e0!3m2!1ses-419!2smx!4v1776719957910!5m2!1ses-419!2smx'
  const address = 'Panamericana 137, 76729 El Sauz, Qro.'
  const phoneDisplay = '448 151 9373'
  const phoneHref = whatsappUrl
  const currentYear = '2026'
  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a href="#inicio" className="brand-wordmark" onClick={closeMobileMenu}>
            <span className="brand-wordmark__main">BarbaCode</span>
            <span className="brand-wordmark__sub">barbacoa que se siente</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="site-nav"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{isMobileMenuOpen ? 'Cerrar' : 'Menú'}</span>
          </button>

          <nav
            id="site-nav"
            className={`site-nav ${isMobileMenuOpen ? 'is-open' : ''}`}
            aria-label="Principal"
          >
            <a href="#inicio" onClick={closeMobileMenu}>
              Inicio
            </a>
            <a href="#menu" onClick={closeMobileMenu}>
              Menú
            </a>
            <a href="#ubicacion" onClick={closeMobileMenu}>
              Ubicación
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="site-nav__order"
              onClick={closeMobileMenu}
            >
              Ordenar
            </a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="hero-section">
        <div className="hero-ambient hero-ambient--left" />
        <div className="hero-ambient hero-ambient--right" />

        <div className="content-wrap hero-grid">
          <div className={`hero-copy ${heroReady ? 'is-ready' : ''}`}>
            <span className="fade-segment" style={{ '--segment-delay': '0.04s' }}>
              <span className="hero-kicker">Elegante. Moderno. Cálido.</span>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.12s' }}>
              <h1 className="hero-title">
                BarbaCode
                <span>Barbacoa que se siente.</span>
              </h1>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.2s' }}>
              <p className="hero-text">
                Sabor tradicional con un toque moderno. Hecho para compartir. Difícil de
                olvidar.
              </p>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.28s' }}>
              <div className="hero-actions">
                <a href="#menu" className="button-primary">
                  <span className="button-primary__label">Ver menú</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button-secondary button-secondary--accent"
                >
                  <span className="button-secondary__label">Pedir ahora</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.36s' }}>
              <div className="hero-meta">
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="hero-meta__item">
                  <MapPin size={16} />
                  <span>Ubicación</span>
                </a>
                <a href={phoneHref} target="_blank" rel="noreferrer" className="hero-meta__item">
                  <Phone size={16} />
                  <span>{phoneDisplay}</span>
                </a>
              </div>
            </span>
          </div>

          <div className={`hero-visual hero-visual--entry ${heroReady ? 'is-ready' : ''}`}>
            <ProductionImage
              fileName={imageFiles.hero}
              alt="Barbacoa principal de BarbaCode"
              className="hero-visual__image"
              fallbackMessage="Agrega esta imagen en public/images para mostrar el hero principal."
              overlay={<div className="hero-visual__veil" />}
            />
          </div>
        </div>
      </section>

      <section className="value-section">
        <div className="content-wrap">
          <div className="value-grid">
            {valueItems.map((item, index) => (
              <Reveal key={item} delay={0.06 + index * 0.05} className="value-item">
                <p>{item}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="menu-section">
        <div className="content-wrap menu-layout">
          <Reveal className="menu-copy">
            <p className="section-kicker">Menú</p>
            <h2 className="section-title">
              Opciones pensadas para disfrutar, compartir y volver a pedir.
            </h2>
          </Reveal>

          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <Reveal key={item.title} delay={0.05 + index * 0.04} className="menu-card">
                <article className="menu-card__surface">
                  <ProductionImage
                    fileName={item.image}
                    alt={item.title}
                    className="menu-card__image"
                    fallbackMessage={`Agrega ${item.image} en public/images para mostrar este producto.`}
                    overlay={<div className="menu-card__veil" />}
                  />
                  <div className="menu-card__content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <strong>{item.price}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="content-wrap experience-layout">
          <Reveal className="experience-copy">
            <p className="section-kicker">Experiencia</p>
            <h2 className="section-title">
              No es solo barbacoa.
              <span>Es el momento.</span>
            </h2>
            <p className="section-text">Para compartir, disfrutar y volver.</p>
          </Reveal>

          <Reveal delay={0.08} className="experience-visual">
            <ProductionImage
              fileName={imageFiles.experience}
              alt="Experiencia de BarbaCode"
              className="experience-visual__image"
              fallbackMessage="Agrega esta imagen en public/images para mostrar la sección de experiencia."
            />
          </Reveal>
        </div>
      </section>

      <section className="cta-section">
        <div className="content-wrap">
          <Reveal className="cta-panel">
            <div className="cta-panel__copy">
              <p className="section-kicker">Pedir ahora</p>
              <h2 className="section-title">Listo para probarlo?</h2>
              <div className="cta-panel__meta">
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="cta-panel__link">
                  <MapPin size={16} />
                  <span>Ver ubicación</span>
                </a>
                <a href={phoneHref} target="_blank" rel="noreferrer" className="cta-panel__link">
                  <Phone size={16} />
                  <span>{phoneDisplay}</span>
                </a>
              </div>
            </div>

            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-primary">
              <span className="button-primary__label button-primary__label--inline">
                <MessageCircle size={18} />
                Pedir ahora
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <section id="ubicacion" className="map-section">
        <div className="content-wrap">
          <Reveal className="map-panel">
            <div className="map-panel__copy">
              <p className="section-kicker">Ubicación</p>
              <h2 className="section-title">Encuéntranos en Maps.</h2>
              <p className="section-text">{address}</p>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="button-secondary">
                <span className="button-secondary__label">Abrir en Google Maps</span>
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="map-frame">
              <iframe
                title="Ubicación de BarbaCode en Google Maps"
                src={mapsEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="content-wrap site-footer__inner">
          <p>© {currentYear} BarbaCode. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  )
}

export default App
