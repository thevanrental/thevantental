import { Link } from 'react-router-dom'
import { ArrowRight, Check, MapPin } from 'lucide-react'
import { Nav } from '../components/Nav'
import { Footer } from '../components/Footer'
import { useSEO } from '../hooks/useSEO'

const choices = [
  { need: 'Premium SUV for 1–5 travelers', vehicle: 'Mercedes-Benz GLC, GLB, or GLE 350', why: 'Comfortable for airport arrivals, business travel, coastal weekends, and everyday driving.', to: '/suvs' },
  { need: 'Seven seats with hybrid efficiency', vehicle: 'Toyota Grand Highlander Hybrid', why: 'A practical starting point for family groups and longer Southern California trips.', to: '/hybrid' },
  { need: 'Up to nine passengers', vehicle: 'Mercedes-Benz Sprinter passenger van', why: 'Useful for group travel, productions, events, and coordinated airport transportation.', to: '/sprinter' },
  { need: 'People plus equipment', vehicle: 'Mercedes-Benz Sprinter Crew van', why: 'Combines passenger seating with a separate cargo area for gear and luggage.', to: '/vans' },
  { need: 'Cargo and logistics', vehicle: 'Mercedes-Benz Sprinter Cargo van', why: 'Designed for equipment, freight, moves, and production logistics.', to: '/vans' },
  { need: 'Pickup capability', vehicle: 'Chevrolet Silverado 1500 LTZ', why: 'A full-size pickup option for jobs and trips that need a truck bed.', to: '/trucks' },
]

export function RentalGuide() {
  useSEO({
    title: 'How to Choose a Rental Vehicle in Orange County | The Van Rental',
    description: 'Compare premium SUVs, Sprinter passenger and cargo vans, a hybrid seven-seat SUV, and a pickup truck. Based in Brea with delivery to SNA, LAX, LGB, and ONT.',
    canonical: 'https://thevanrental.com/rental-guide',
    structuredData: {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: 'The Van Rental vehicle and airport delivery guide',
      url: 'https://thevanrental.com/rental-guide',
      about: ['Vehicle rental in Orange County', 'Airport vehicle delivery', 'Mercedes-Benz SUV and Sprinter rental'],
      provider: { '@id': 'https://thevanrental.com/#business' },
    },
  })

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Nav />
      <main>
        <section className="bg-zinc-950 text-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#e7a77a] mb-6">Brea · Orange County</div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl tracking-tight leading-[0.92] max-w-5xl mb-8">Choose the right vehicle for the trip.</h1>
            <p className="text-lg sm:text-xl text-white/70 font-light leading-relaxed max-w-2xl">A practical guide to the fleet, booking links, and airport delivery options offered by The Van Rental across Southern California.</p>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-14">
              <div className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-4">Match the vehicle to the job</div>
              <h2 className="font-display text-4xl lg:text-6xl tracking-tight mb-5">Start with passengers, luggage, and purpose.</h2>
              <p className="text-zinc-600 text-lg font-light leading-relaxed">Current pricing and availability are confirmed on the linked Turo or UpCar listing. The table below helps narrow the fleet before you choose dates.</p>
            </div>
            <div className="border-t border-zinc-200">
              {choices.map((choice) => (
                <div key={choice.need} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.4fr_auto] gap-4 md:gap-8 py-7 border-b border-zinc-200 items-center">
                  <div className="text-sm font-semibold text-zinc-950">{choice.need}</div>
                  <div className="text-sm font-medium text-[#a95937]">{choice.vehicle}</div>
                  <p className="text-sm text-zinc-500 leading-relaxed">{choice.why}</p>
                  <Link to={choice.to} className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#df7748] transition-colors whitespace-nowrap">See options <ArrowRight className="w-4 h-4" /></Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f2f1ef] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#a95937] mb-5"><MapPin className="w-4 h-4" /> Airport delivery</div>
              <h2 className="font-display text-4xl lg:text-6xl tracking-tight mb-6">Four major airports, one local fleet.</h2>
              <p className="text-zinc-600 font-light text-lg leading-relaxed mb-8">The Van Rental is based in Brea, Orange County. Delivery information is available for John Wayne Airport, LAX, Long Beach Airport, and Ontario International Airport.</p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {([['SNA', '/airport-sna'], ['LAX', '/airport-lax'], ['LGB', '/airport-lgb'], ['ONT', '/airport-ont']] as const).map(([code, to]) => (
                  <Link key={code} to={to} className="bg-white border border-zinc-200 p-5 text-lg font-semibold hover:border-zinc-950 transition-colors">{code} <ArrowRight className="inline w-4 h-4 ml-2" /></Link>
                ))}
              </div>
              <Link to="/delivery" className="inline-flex items-center gap-2 bg-zinc-950 text-white h-12 px-6 text-sm font-semibold hover:bg-[#df7748] transition-colors">View all delivery areas <ArrowRight className="w-4 h-4" /></Link>
            </div>

            <div className="bg-white p-8 lg:p-10">
              <div className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-7">How booking works</div>
              <ol className="space-y-7">
                {([
                  ['Choose the vehicle type', 'Compare passenger capacity, cargo needs, and the kind of driving you plan to do.'],
                  ['Open the current listing', 'Use the vehicle page to continue to its official Turo or UpCar booking link.'],
                  ['Confirm dates and details', 'Current price, availability, pickup, delivery, and trip terms are shown on the booking platform.'],
                ] as const).map(([title, text], index) => (
                  <li key={title} className="flex gap-4"><div className="w-8 h-8 rounded-full bg-zinc-950 text-white flex items-center justify-center text-sm font-semibold shrink-0">{index + 1}</div><div><h3 className="font-semibold mb-2">{title}</h3><p className="text-sm text-zinc-500 leading-relaxed">{text}</p></div></li>
                ))}
              </ol>
              <div className="mt-8 pt-7 border-t border-zinc-200 flex gap-3 text-sm text-zinc-600"><Check className="w-5 h-5 text-[#a95937] shrink-0" /><p>Booking-platform information controls if it differs from this guide.</p></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
