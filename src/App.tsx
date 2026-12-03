import { useLayoutEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, CarFront, Check, ChefHat, Compass, Landmark, Mail, MapPin, Maximize2, MessageCircle, Phone, Snowflake, Sun, Users, Utensils, Waves, Wifi } from 'lucide-react'
import { LazyMotion, domAnimation, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { getCopy, getLanguage, interpolate, languages, setStoredLanguage, type Language } from './i18n'
import type { Dictionary } from './i18n/en'
import { Brand, Header, sections } from './navigation'
import { HeroPhoto, Photo, photoNames } from './media'
import { ContactDialog, Lightbox, type Enquiry } from './dialogs'

const rooms = [
  { image: 'studio', guests: 2, area: 25, price: 65 },
  { image: 'apartment', guests: 4, area: 45, price: 95 },
  { image: 'suite', guests: 4, area: 60, price: 130 },
] as const

const highlightIcons = [Waves, Sun, Compass]
const amenityIcons = [Wifi, Snowflake, Sun, ChefHat, CarFront, Waves]
const locationIcons = [Waves, Landmark, Utensils, Sun]

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <m.div className={className} initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduced ? 0 : .38, ease: 'easeOut' }}>
      {children}
    </m.div>
  )
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  )
}

function Hero({ copy }: { copy: Dictionary }) {
  const { hero } = copy
  return (
    <section className="hero">
      <HeroPhoto alt={hero.alt} />
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-inner">
        <p className="eyebrow hero-eyebrow"><MapPin size={16} aria-hidden="true" />{hero.eyebrow}</p>
        <h1>{hero.title[0]} <em>{hero.title[1]}</em></h1>
        <p className="hero-description">{hero.text}</p>
        <div className="hero-actions">
          <a className="button button-light" href="#apartments">{hero.explore}</a>
          <a className="button button-outline" href="#contact">{hero.contact}</a>
        </div>
      </div>
      <div className="wrap hero-bottom">
        <a href="#about" className="scroll-cue"><ArrowDown size={17} aria-hidden="true" />{hero.scroll}</a>
        <span>{hero.region}</span>
      </div>
    </section>
  )
}

function About({ copy }: { copy: Dictionary }) {
  const { about } = copy
  return (
    <section id="about" tabIndex={-1} className="section section-about">
      <div className="wrap">
        <Reveal className="about-grid">
          <div className="about-visual">
            <Photo name="exterior" className="about-photo" alt={about.alt} sizes="(max-width: 710px) 86vw, 47vw" />
            <Photo name="balcony" className="about-inset" alt="" sizes="260px" />
          </div>
          <div>
            <SectionHeading eyebrow={about.eyebrow} title={about.title} intro={about.text} />
            <ul className="highlights">
              {about.highlights.map((highlight, index) => {
                const Icon = highlightIcons[index]
                return <li key={index}><Icon size={22} strokeWidth={1.5} aria-hidden="true" />{highlight}</li>
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Apartments({ copy, enquire }: { copy: Dictionary; enquire: (enquiry: Enquiry) => void }) {
  const { stays } = copy
  const currency = new Intl.NumberFormat(copy.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

  return (
    <section id="apartments" tabIndex={-1} className="section section-stays">
      <div className="wrap">
        <Reveal className="center"><SectionHeading eyebrow={stays.eyebrow} title={stays.title} intro={stays.intro} /></Reveal>
        <div className="room-grid">
          {rooms.map(({ image, guests, area, price }, index) => {
            const room = stays.rooms[index]
            return (
              <Reveal key={image} className="room-reveal">
                <article className="room">
                  <div className="room-image">
                    <Photo name={image} alt={room.alt} sizes="(max-width: 710px) 92vw, (max-width: 980px) 46vw, 390px" />
                  </div>
                  <div className="room-body">
                    <p className="room-price">{interpolate(stays.price, { price: currency.format(price) })}</p>
                    <h3>{room.name}</h3>
                    <p className="room-description">{room.description}</p>
                    <ul className="room-facts">
                      <li><Users size={16} aria-hidden="true" />{interpolate(stays.guests, { count: guests })}</li>
                      <li><Maximize2 size={15} aria-hidden="true" />{interpolate(stays.area, { size: area })}</li>
                    </ul>
                    <ul className="room-amenities">
                      {room.amenities.map((amenity, amenityIndex) => <li key={amenityIndex}><Check size={15} aria-hidden="true" />{amenity}</li>)}
                    </ul>
                    <button className="button button-border" type="button"
                      aria-label={`${stays.enquire} · ${room.name}`}
                      onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); enquire({ channel: 'email', room: index }) }}>{stays.enquire}</button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Amenities({ copy }: { copy: Dictionary }) {
  const { amenities } = copy
  return (
    <section id="amenities" tabIndex={-1} className="section section-amenities">
      <div className="wrap amenities-grid">
        <Reveal><SectionHeading eyebrow={amenities.eyebrow} title={amenities.title} /></Reveal>
        <Reveal>
          <ul className="amenity-list">
            {amenities.items.map(({ title, text }, index) => {
              const Icon = amenityIcons[index]
              return <li key={index}><Icon size={26} strokeWidth={1.5} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function Gallery({ copy, open }: { copy: Dictionary; open: (index: number) => void }) {
  const { gallery } = copy
  return (
    <section id="gallery" tabIndex={-1} className="section section-gallery">
      <div className="wrap">
        <Reveal><SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} /></Reveal>
        <Reveal className="gallery-grid">
          {photoNames.map((name, index) => {
            const { alt, caption } = gallery.photos[index]
            return (
              <button type="button" key={name} className={`gallery-photo gallery-${name}`}
                aria-label={`${caption} · ${copy.a11y.openPhoto}`} onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); open(index) }}>
                <Photo name={name} alt={alt} sizes="(max-width: 520px) 90vw, (max-width: 980px) 48vw, 590px" />
                <span className="gallery-caption">{caption}</span>
                <span className="gallery-expand" aria-hidden="true"><Maximize2 size={16} /></span>
              </button>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

function Location({ copy }: { copy: Dictionary }) {
  const { location } = copy
  return (
    <section id="location" tabIndex={-1} className="section section-location">
      <div className="wrap">
        <Reveal className="location-grid">
          <div>
            <SectionHeading eyebrow={location.eyebrow} title={location.title} intro={location.intro} />
            <ul className="island-list">
              {location.items.map(({ title, text }, index) => {
                const Icon = locationIcons[index]
                return <li key={index}><Icon size={22} strokeWidth={1.5} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>
              })}
            </ul>
          </div>
          <figure className="location-figure">
            <Photo name="beach" alt={location.alt} sizes="(max-width: 850px) 90vw, 54vw" />
            <figcaption><MapPin size={16} aria-hidden="true" />{location.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

function Contact({ copy, enquire }: { copy: Dictionary; enquire: (enquiry: Enquiry) => void }) {
  const { contact } = copy
  return (
    <section id="contact" tabIndex={-1} className="section section-contact">
      <div className="wrap">
        <Reveal className="contact-grid">
          <div>
            <SectionHeading eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />
            <button type="button" className="button button-light" onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); enquire({ channel: 'email' }) }}>{contact.cta}</button>
          </div>
          <div className="contact-details">
            <p className="eyebrow">{contact.sample}</p>
            <ul>
              <li><button type="button" onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); enquire({ channel: 'email' }) }}><Mail aria-hidden="true" /><span><strong>{contact.email}</strong><span>hello@azure-apartments.example</span></span></button></li>
              <li><button type="button" onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); enquire({ channel: 'phone' }) }}><Phone aria-hidden="true" /><span><strong>{contact.phone}</strong><span>+30 2XX XXX XXXX</span></span></button></li>
              <li><button type="button" onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); enquire({ channel: 'chat' }) }}><MessageCircle aria-hidden="true" /><span><strong>{contact.chat}</strong><span>{contact.chatAction}</span></span></button></li>
              <li><div><MapPin aria-hidden="true" /><span><strong>{contact.location}</strong><span>{contact.place}</span></span></div></li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer({ copy }: { copy: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div><Brand label={copy.a11y.home} /><p>{copy.footer.tagline}</p></div>
          <nav aria-label={copy.a11y.footer}>{sections.map((section) => <a key={section} href={`#${section}`}>{copy.nav[section]}</a>)}</nav>
          <a className="footer-top" href="#top"><ArrowUp size={17} aria-hidden="true" />{copy.footer.top}</a>
        </div>
        <p className="disclaimer">{copy.contact.disclaimer}</p>
        <p className="copyright">© {new Date().getFullYear()} {copy.footer.copyright}</p>
      </div>
    </footer>
  )
}

function updateMeta(selector: string, value: string) {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value)
}

export default function App() {
  const [language, setLanguage] = useState(getLanguage)
  const [photo, setPhoto] = useState<number | null>(null)
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null)
  const copy = getCopy(language)

  useLayoutEffect(() => {
    document.documentElement.lang = languages.find(({ code }) => code === language)?.tag ?? 'en'
    document.title = copy.seo.title
    updateMeta('meta[name="description"]', copy.seo.description)
    updateMeta('meta[property="og:title"]', copy.seo.title)
    updateMeta('meta[property="og:description"]', copy.seo.description)
    updateMeta('meta[property="og:image:alt"]', copy.hero.alt)
    updateMeta('meta[property="og:locale"]', copy.locale.replaceAll('-', '_').replace('_Latn', ''))
    setStoredLanguage(language)
  }, [language, copy.seo.title, copy.seo.description, copy.hero.alt, copy.locale])

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id || window.scrollY > 0) return
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  function selectLanguage(next: Language) {
    const scrollX = window.scrollX
    const scrollY = window.scrollY
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    history.replaceState(history.state, '', url)
    setLanguage(next)
    requestAnimationFrame(() => window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' }))
  }

  return (
    <LazyMotion features={domAnimation}>
      <a href="#main" className="skip-link">{copy.a11y.skip}</a>
      <div id="top" tabIndex={-1} />
      <Header copy={copy} language={language} onLanguage={selectLanguage} />
      <main id="main" tabIndex={-1}>
        <Hero copy={copy} />
        <About copy={copy} />
        <Apartments copy={copy} enquire={setEnquiry} />
        <Amenities copy={copy} />
        <Gallery copy={copy} open={setPhoto} />
        <Location copy={copy} />
        <Contact copy={copy} enquire={setEnquiry} />
      </main>
      <Footer copy={copy} />
      {photo !== null && <Lightbox copy={copy} index={photo} select={setPhoto} close={() => setPhoto(null)} />}
      {enquiry && <ContactDialog copy={copy} enquiry={enquiry} close={() => setEnquiry(null)} />}
    </LazyMotion>
  )
}
