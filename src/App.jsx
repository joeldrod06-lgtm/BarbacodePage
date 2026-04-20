import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import './App.css'

const valueItems = [
  'Hecho lento.',
  'Servido al momento.',
  'Recordado siempre.',
]

const menuItems = [
  {
    title: 'Taco Clasico',
    description: 'Barbacoa suave y jugosa, al estilo tradicional.',
    price: '$25',
    image:
      'https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Taco Especial',
    description: 'Con queso fundido y un toque ahumado.',
    price: '$32',
    image:
      'https://images.unsplash.com/photo-1604467715878-83e57e8bc129?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Consome',
    description: 'Caldo concentrado, profundo y reconfortante.',
    price: '$20',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Combo',
    description: 'Tres tacos + consome.',
    price: '$70',
    image:
      'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1200&q=80',
  },
]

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

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) {
      setHeroReady(true)
      return undefined
    }

    const frame = window.requestAnimationFrame(() => setHeroReady(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const whatsappUrl =
    'https://api.whatsapp.com/send?phone=524481519373&text=Hola%2C%20quiero%20hacer%20un%20pedido%20de%20BarbaCode'
  const mapsUrl = 'https://maps.app.goo.gl/SF26e3BrNeHRX3c89'
  const mapsEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3737.5430700489924!2d-100.12780222445534!3d20.483952181032535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d36db4d43c1581%3A0xe06048289e5bf12c!2sPanamericana%20137%2C%2076729%20El%20Sauz%2C%20Qro.!5e0!3m2!1ses-419!2smx!4v1776719957910!5m2!1ses-419!2smx'
  const address = 'Panamericana 137, 76729 El Sauz, Qro.'
  const phoneDisplay = '448 151 9373'
  const phoneHref = whatsappUrl
  const currentYear = '2026'

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a href="#inicio" className="brand-wordmark">
            <span className="brand-wordmark__main">BarbaCode</span>
            <span className="brand-wordmark__sub">barbacoa que se siente</span>
          </a>

          <nav className="site-nav" aria-label="Principal">
            <a href="#inicio">Inicio</a>
            <a href="#menu">Menu</a>
            <a href="#ubicacion">Ubicacion</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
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
              <span className="hero-kicker">Elegante. Moderno. Calido.</span>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.12s' }}>
              <h1 className="hero-title">
                BarbaCode
                <span>Barbacoa que se siente.</span>
              </h1>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.2s' }}>
              <p className="hero-text">
                Sabor tradicional con un toque moderno. Hecho para compartir. Dificil de
                olvidar.
              </p>
            </span>

            <span className="fade-segment" style={{ '--segment-delay': '0.28s' }}>
              <div className="hero-actions">
                <a href="#menu" className="button-primary">
                  <span className="button-primary__label">Ver menu</span>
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
                  <span>Ubicacion</span>
                </a>
                <a href={phoneHref} target="_blank" rel="noreferrer" className="hero-meta__item">
                  <Phone size={16} />
                  <span>{phoneDisplay}</span>
                </a>
              </div>
            </span>
          </div>

          <div className={`hero-visual hero-visual--entry ${heroReady ? 'is-ready' : ''}`}>
            <div className="hero-visual__image" />
            <div className="hero-visual__veil" />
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
            <p className="section-kicker">Menu</p>
            <h2 className="section-title">
              Opciones pensadas para disfrutar, compartir y volver a pedir.
            </h2>
          </Reveal>

          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <Reveal key={item.title} delay={0.05 + index * 0.04} className="menu-card">
                <article
                  className="menu-card__surface"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(10, 10, 10, 0.18), rgba(10, 10, 10, 0.82)), url(${item.image})`,
                  }}
                >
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
            <div className="experience-visual__image" />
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
                  <span>Ver ubicacion</span>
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
              <p className="section-kicker">Ubicacion</p>
              <h2 className="section-title">Encuentranos en Maps.</h2>
              <p className="section-text">{address}</p>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="button-secondary">
                <span className="button-secondary__label">Abrir en Google Maps</span>
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="map-frame">
              <iframe
                title="Ubicacion de BarbaCode en Google Maps"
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
