import { useEffect } from 'react'
import { Building2, Circle, Clock, Droplets, Hammer, Layers, Square, Target, Wind } from 'lucide-react'
import Header from './Header'
import Hero from './Hero'
import TrustBanner from './TrustBanner'
import Services from './Services'
import WhyUs from './WhyUs'
import Process from './Process'
import Gallery from './Gallery'
import FAQ from './FAQ'
import Contact from './Contact'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import MobileActionBar from './MobileActionBar'
import CookieBanner from './CookieBanner'
import { type Landing, type LandingIcon } from '../landings'
import { trackContactClicks } from '../analytics'

const ICONS: Record<LandingIcon, typeof Circle> = { circle: Circle, wind: Wind, target: Target, droplets: Droplets, clock: Clock, layers: Layers, square: Square, hammer: Hammer, building: Building2 }

// Aceeași pagină ca cea principală (aceleași secțiuni, poze și stil). Diferă doar titlul, blocul despre lucrare
// (imediat după cifre) și întrebările frecvente specifice, puse primele.
const LandingPage = ({ page }: { page: Landing }) => {
  useEffect(() => trackContactClicks(), [])

  return (
    <div className="min-h-screen bg-dark">
      <Header landing />
      <main>
        <Hero title={page.h1} small={page.h1Small} />
        <TrustBanner />

        <section className="theme-dark border-t border-white/10 py-16 md:py-24" aria-labelledby="detalii-titlu">
          <div className="container-custom">
            <h2 id="detalii-titlu" className="heading-lg max-w-2xl">{page.pointsTitle}</h2>
            <p className="mt-4 text-lg md:text-xl text-mute max-w-3xl">{page.lead}</p>
            <ul className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {page.points.map(point => {
                const Icon = ICONS[point.icon]
                return (
                  <li
                    key={point.title}
                    className="group rounded border border-white/10 bg-surface p-6 md:p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/60"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded bg-accent/10 text-accent-ink transition-colors duration-300 group-hover:bg-accent group-hover:text-graphite">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display font-bold text-xl leading-snug">{point.title}</h3>
                    <p className="mt-2 text-mute leading-relaxed">{point.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <Services />
        <WhyUs />
        <Process steps={page.steps} />
        <Gallery />
        <FAQ extra={page.faqs} />
        <Contact />
      </main>
      <Footer landing />
      <WhatsAppButton />
      <MobileActionBar />
      <CookieBanner />
    </div>
  )
}

export default LandingPage
