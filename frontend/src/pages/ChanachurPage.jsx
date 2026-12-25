import React from 'react';
import { Factory, Store, ShoppingBag, PhoneCall, CheckCircle2, ArrowRight, Coffee, Gift, Bus, UtensilsCrossed, MapPin, Flame, Candy } from 'lucide-react';
import { Link } from '../router';
import { BUSINESS } from '../data/site';
import { CITIES, CITY_HUB_PATH, CITY_REGIONS } from '../data/cities';
import { CHURA_HUB_PATH } from '../data/friedChura';
import { JHAL, MITHA, CHANACHUR_FAQS, chanachurEnquiry } from '../data/chanachur';
import { MITHA_CITIES, MITHA_REGIONS } from '../data/mithaChanachur';
import { useEnquiry } from '../components/Enquiry';
import { FaqSection } from '../components/Common';

const card = 'bg-white/95 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border-2 border-amber-500/40';
const h2 = 'font-serif-brand text-2xl md:text-3xl font-extrabold text-stone-900';

const VARIETIES = [
  {
    product: JHAL,
    icon: Flame,
    bestFor: 'Customers who like heat, tea stalls and jhal muri sellers. It is one of our strongest sellers in grocery stores, tea stalls and sweet shops.',
  },
  {
    product: MITHA,
    icon: Candy,
    bestFor: 'Children, elders and anyone who wants less spice. It is also a favourite in gift boxes and festive platters.',
  },
];

const BUYERS = [
  { icon: Store, t: 'Kirana and grocery shops', d: 'Jhal and Mitha side by side, in 200 g packs for daily buying and 400 g packs for families.' },
  { icon: Coffee, t: 'Tea stalls and sweet shops', d: 'Chanachur is the snack most people in Bengal ask for with a cup of cha.' },
  { icon: UtensilsCrossed, t: 'Jhal muri and chaat sellers', d: 'Jhal Chanachur is the crunchy topping that goes on muri with onion, chilli and mustard oil.' },
  { icon: Bus, t: 'Station, bus-stand and highway stalls', d: 'Sealed packs that travellers pick up for the journey.' },
  { icon: Gift, t: 'Hamper makers and caterers', d: 'Mitha Chanachur for festive boxes, and both tastes for guest plates at pujas and weddings.' },
  { icon: Factory, t: 'Wholesalers and distributors', d: 'Two fast-moving lines to supply to the shops in your area.' },
];

const REASONS = [
  'You deal with the factory that makes the chanachur, with no middle layer.',
  'Two tastes from one supplier, so a shop can stock both spicy and sweet.',
  'Sealed, branded packs in two sizes that look good on the shelf.',
  'Add bhujia, sev, gathiya, fried chura and our other namkeen to the same order.',
  'A sales team you can call in Hindi, Bengali or English.',
];

export default function ChanachurPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="animate-fadeIn pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10 pt-2">
        {/* Hero */}
        <header className={`${card} grid grid-cols-1 lg:grid-cols-3 gap-8 items-center`}>
          <div className="lg:col-span-2 space-y-5">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-800/10 border border-red-800/20 text-red-900 text-xs font-bold uppercase tracking-wider">
              <Factory size={14} aria-hidden="true" /> Made in Raniganj · West Bengal
            </p>
            <h1 className="font-serif-brand text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight">Chanachur Manufacturer in West Bengal</h1>
            <p className="font-serif-brand text-lg sm:text-xl text-red-900 font-bold">Jhal and Mitha Chanachur wholesale, direct from our factory</p>
            <p className="text-stone-700 text-base leading-relaxed">
              Kamal Brand makes chanachur at its own factory in Raniganj, Paschim Bardhaman. We make two tastes: spicy Jhal Chanachur and sweet-and-savoury Mitha Chanachur, both from chana besan, maize chips and peanuts, sealed in {JHAL.sizesText} packs. Shops, wholesalers and distributors across West Bengal buy them directly from us, the manufacturer.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openEnquiry(chanachurEnquiry(null))}
                className="px-6 py-3 rounded-full bg-red-950 hover:bg-red-900 text-amber-200 font-extrabold text-sm sm:text-base shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={18} aria-hidden="true" /> Get Chanachur Price
              </button>
              <a href={`tel:${BUSINESS.phones[0].tel}`} className="px-6 py-3 rounded-full border-2 border-red-900/30 text-red-950 hover:bg-amber-50 font-bold text-sm sm:text-base flex items-center gap-2">
                <PhoneCall size={18} aria-hidden="true" /> {BUSINESS.phones[0].display}
              </a>
            </div>
          </div>
          <img
            src={JHAL.gallery[0].src}
            alt="Kamal Brand Jhal Chanachur pack"
            width="800"
            height="800"
            fetchPriority="high"
            decoding="async"
            className="w-full max-w-xs mx-auto aspect-square rounded-3xl bg-amber-50 border border-amber-200 object-contain p-3"
          />
        </header>

        {/* Varieties */}
        <section aria-labelledby="varieties-title" className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 id="varieties-title" className={h2}>
              Our Two Chanachur Varieties
            </h2>
            <p className="text-stone-700 leading-relaxed">
              In Bengal, chanachur is the everyday mixture: crisp besan sev, maize chips and peanuts, seasoned and fried. Most shops sell two kinds, one spicy and one sweet, because families often buy both. We make both, so you can stock the full shelf from one manufacturer.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VARIETIES.map(({ product: p, icon: Icon, bestFor }) => (
              <article key={p.slug} className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-4 flex flex-col">
                <div className="flex items-center gap-4">
                  <img src={p.thumbs[0]} alt={`Kamal Brand ${p.name}`} width="360" height="360" loading="lazy" className="w-16 h-16 sm:w-24 sm:h-24 shrink-0 rounded-2xl bg-white object-contain p-1 border border-amber-200" />
                  <div className="min-w-0">
                    <h3 className="font-serif-brand text-lg sm:text-xl font-bold text-stone-900 flex items-center gap-1.5 break-words">
                      <Icon size={18} className="hidden sm:block text-red-800 shrink-0" aria-hidden="true" /> {p.name}
                    </h3>
                    <p className="text-sm font-semibold text-red-900 italic">“{p.slogan}”</p>
                  </div>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="p-3 rounded-xl bg-white border border-amber-200">
                    <dt className="font-bold text-stone-900">Taste</dt>
                    <dd className="text-stone-700 mt-0.5">{p.taste}</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-amber-200">
                    <dt className="font-bold text-stone-900">Pack sizes</dt>
                    <dd className="text-stone-700 mt-0.5">{p.sizesText}</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-amber-200 sm:col-span-2">
                    <dt className="font-bold text-stone-900">Made with</dt>
                    <dd className="text-stone-700 mt-0.5">{p.ingredients.join(', ')}</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-amber-200 sm:col-span-2">
                    <dt className="font-bold text-stone-900">Best for</dt>
                    <dd className="text-stone-700 mt-0.5">{bestFor}</dd>
                  </div>
                </dl>
                <p className="text-sm text-stone-700 leading-relaxed">{p.summary}</p>
                <div className="flex flex-wrap items-center gap-3 mt-auto pt-1">
                  <button
                    type="button"
                    onClick={() => openEnquiry(chanachurEnquiry(p))}
                    className="px-5 py-2.5 rounded-full bg-red-950 hover:bg-red-900 text-amber-200 font-bold text-sm cursor-pointer"
                  >
                    Get {p.name} Price
                  </button>
                  <Link to={p.path} className="inline-flex items-center gap-1 py-2 text-sm font-bold text-red-900 underline underline-offset-4">
                    Photos and details <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Buyers */}
        <section aria-labelledby="buyers-title" className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 id="buyers-title" className={h2}>
              Who Buys Chanachur Wholesale From Us
            </h2>
            <p className="text-stone-700 leading-relaxed">
              Chanachur sells all year in Bengal, from the morning tea stall to the evening adda, and it goes into jhal muri, guest plates and festival boxes. These are the buyers we supply most.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUYERS.map(({ icon: Icon, t, d }) => (
              <li key={t} className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
                <p className="font-bold text-stone-900 flex items-center gap-2">
                  <Icon size={18} className="text-red-800 shrink-0" aria-hidden="true" /> {t}
                </p>
                <p className="text-sm text-stone-600 pl-7 leading-relaxed">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Why the manufacturer + how to order */}
        <section aria-labelledby="order-title" className="bg-stone-900 text-stone-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-2 border-amber-500/40 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 id="order-title" className="font-serif-brand text-2xl md:text-3xl font-extrabold text-white">
              Why Buy Chanachur From the Manufacturer
            </h2>
            <ul className="space-y-2 text-sm">
              {REASONS.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="font-serif-brand text-2xl font-bold text-amber-300">How to Order Chanachur Wholesale</h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed">
              <li>Tap Get Chanachur Price, or call {BUSINESS.phones[0].display}.</li>
              <li>Tell us the taste (Jhal, Mitha or both), the pack size ({JHAL.sizesText}), the number of packs and your town.</li>
              <li>Our sales team calls you back with the current wholesale price and supply details, and confirms the order with you.</li>
            </ol>
            <p className="text-sm leading-relaxed">
              Want to supply shops in your area?{' '}
              <Link to="/dealership#apply" className="font-bold text-amber-300 underline underline-offset-4">
                Apply for a chanachur distributorship
              </Link>
              . Want chanachur made under your own brand? See{' '}
              <Link to="/contract" className="font-bold text-amber-300 underline underline-offset-4">
                contract manufacturing
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={() => openEnquiry(chanachurEnquiry(null))}
              className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-red-950 font-extrabold text-sm flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={18} aria-hidden="true" /> Get Chanachur Price
            </button>
          </div>
        </section>

        {/* One order */}
        <section aria-labelledby="range-title" className={`${card} space-y-4`}>
          <h2 id="range-title" className={h2}>
            Chanachur and the Rest of Your Namkeen Shelf in One Order
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Shops rarely buy chanachur alone. Customers who pick up a packet of Jhal Chanachur often want bhujia, sev or salted badam too. You can add any of our other namkeen to your chanachur order: Bhujia, Sev, Papdi Gathiya, Phool Gathiya, Chana Dal, Fried Chura, Salted Badam and Masala Matar.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li>
              <Link to="/namkeen-wholesale" className="inline-flex items-center gap-1 py-2 font-bold text-red-900 underline underline-offset-4">
                All namkeen wholesale <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link to={CHURA_HUB_PATH} className="inline-flex items-center gap-1 py-2 font-bold text-red-900 underline underline-offset-4">
                Fried chura (chire bhaja) wholesale <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link to="/hampers" className="inline-flex items-center gap-1 py-2 font-bold text-red-900 underline underline-offset-4">
                Namkeen gift hampers <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </section>

        {/* Mitha Chanachur by city */}
        <section id="mitha-cities" aria-labelledby="mitha-cities-title" className={`${card} space-y-6 scroll-mt-24`}>
          <div className="space-y-2">
            <h2 id="mitha-cities-title" className={h2}>
              Mitha Chanachur Manufacturer for Your City
            </h2>
            <p className="text-stone-700 leading-relaxed">
              We supply sweet Mitha Chanachur to {MITHA_CITIES.length} of the biggest towns in West Bengal. Each page shows who buys it in that city, its busy seasons and the route from our Raniganj factory.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MITHA_REGIONS.map((region) => (
              <div key={region} className="space-y-2">
                <h3 className="font-serif-brand font-bold text-lg text-red-900">{region.replace('Birbhum, ', '')}</h3>
                <ul className="space-y-0.5">
                  {MITHA_CITIES.filter((c) => c.region === region).map((c) => (
                    <li key={c.slug}>
                      <Link to={c.path} className="inline-flex items-center gap-1.5 py-1.5 text-sm text-stone-700 hover:text-red-900 hover:underline">
                        <MapPin size={14} className="text-red-800 shrink-0" aria-hidden="true" /> Mitha Chanachur in {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Cities */}
        <section aria-labelledby="cities-title" className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 id="cities-title" className={h2}>
              Chanachur Supply in Your City
            </h2>
            <p className="text-stone-700 leading-relaxed">
              In West Bengal, chanachur is usually called mixture. Each of these city pages shows who buys mixture there, the route from our factory and the nearby towns a distributor can cover.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CITY_REGIONS.map((region) => (
              <div key={region} className="space-y-2">
                <h3 className="font-serif-brand font-bold text-lg text-red-900">{region}</h3>
                <ul className="space-y-0.5">
                  {CITIES.filter((c) => c.region === region).map((c) => (
                    <li key={c.slug}>
                      <Link to={c.path} className="inline-flex items-center gap-1.5 py-1.5 text-sm text-stone-700 hover:text-red-900 hover:underline">
                        <MapPin size={14} className="text-red-800 shrink-0" aria-hidden="true" /> Chanachur in {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link to={CITY_HUB_PATH} className="inline-flex items-center gap-1.5 py-2 font-bold text-red-900 underline underline-offset-4">
            Mixture supply across West Bengal <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <FaqSection faqs={CHANACHUR_FAQS} title="Chanachur Wholesale: FAQs" />
      </div>
    </div>
  );
}
