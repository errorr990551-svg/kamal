import React from 'react';
import { MapPin, Factory, Store, ShoppingBag, PhoneCall, CheckCircle2, ArrowRight, Coffee, Gift, Bus, UtensilsCrossed } from 'lucide-react';
import { Link } from '../router';
import { BUSINESS } from '../data/site';
import { CHURA, CHURA_CITIES, CHURA_REGIONS, CHURA_HUB_FAQS, churaEnquiry } from '../data/friedChura';
import { useEnquiry } from '../components/Enquiry';
import { FaqSection } from '../components/Common';

const card = 'bg-white/95 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border-2 border-amber-500/40';
const h2 = 'font-serif-brand text-2xl md:text-3xl font-extrabold text-stone-900';

const BUYERS = [
  { icon: Store, t: 'Kirana and grocery shops', d: 'A mild, sweet-and-tangy pack to sell next to spicy chanachur and bhujia.' },
  { icon: Coffee, t: 'Sweet shops and tea stalls', d: 'A light tea-time snack that sits well on a mishti or cha counter.' },
  { icon: Bus, t: 'Station, bus-stand and tourist stalls', d: 'A sealed 200 g pack that travellers can carry easily.' },
  { icon: Gift, t: 'Hamper and gift makers', d: 'A classic Bengali snack for Bijoya, Diwali and wedding boxes.' },
  { icon: UtensilsCrossed, t: 'Canteens and caterers', d: 'Snack plates for factories, colleges, pujas and functions.' },
  { icon: Factory, t: 'Distributors and stockists', d: 'Add Fried Chura to the Kamal Brand range you supply to shops.' },
];

export default function FriedChuraHubPage() {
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
            <h1 className="font-serif-brand text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight">Fried Chura Manufacturer in West Bengal</h1>
            <p className="font-serif-brand text-lg sm:text-xl text-red-900 font-bold">Chire bhaja wholesale for shops, stockists and distributors</p>
            <p className="text-stone-700 text-base leading-relaxed">
              Kamal Brand makes Fried Chura (chire bhaja) at its own factory in Raniganj, Paschim Bardhaman. We fry the chura, mix in peanuts, sev, maize chips and curry leaves, season it and seal it in 200 g packs. Shops, wholesalers and distributors in {CHURA_CITIES.length} cities across West Bengal buy it directly from us, the manufacturer.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openEnquiry(churaEnquiry(null))}
                className="px-6 py-3 rounded-full bg-red-950 hover:bg-red-900 text-amber-200 font-extrabold text-sm sm:text-base shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={18} aria-hidden="true" /> Get Fried Chura Price
              </button>
              <a href={`tel:${BUSINESS.phones[0].tel}`} className="px-6 py-3 rounded-full border-2 border-red-900/30 text-red-950 hover:bg-amber-50 font-bold text-sm sm:text-base flex items-center gap-2">
                <PhoneCall size={18} aria-hidden="true" /> {BUSINESS.phones[0].display}
              </a>
            </div>
          </div>
          <img
            src={CHURA.gallery[0].src}
            alt="Kamal Brand Fried Chura 200 g pack"
            width="800"
            height="800"
            fetchPriority="high"
            decoding="async"
            className="w-full max-w-xs mx-auto aspect-square rounded-3xl bg-amber-50 border border-amber-200 object-contain p-3"
          />
        </header>

        {/* About the product */}
        <section aria-labelledby="about-title" className={`${card} grid grid-cols-1 lg:grid-cols-5 gap-8`}>
          <div className="lg:col-span-3 space-y-4">
            <h2 id="about-title" className={h2}>
              What Is Kamal Brand Fried Chura?
            </h2>
            {CHURA.about.map((p) => (
              <p key={p} className="text-stone-700 leading-relaxed">
                {p}
              </p>
            ))}
            <Link to={CHURA.path} className="inline-flex items-center gap-1.5 py-2 font-bold text-red-900 underline underline-offset-4">
              See the Fried Chura product page and photos <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-2 space-y-4">
            <dl className="grid grid-cols-1 gap-3 text-sm">
              {[
                ['Taste', CHURA.taste],
                ['Pack size', `${CHURA.sizesText} sealed pack`],
                ['Also called', CHURA.altNames.join(', ')],
                ['Made at', 'Our factory in Raniganj, West Bengal'],
              ].map(([t, d]) => (
                <div key={t} className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <dt className="font-bold text-stone-900">{t}</dt>
                  <dd className="text-stone-700 mt-0.5">{d}</dd>
                </div>
              ))}
            </dl>
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
              <h3 className="font-bold text-stone-900 mb-2">Ingredients</h3>
              <ul className="space-y-1 text-sm text-stone-700">
                {CHURA.ingredients.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Buyers */}
        <section aria-labelledby="buyers-title" className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 id="buyers-title" className={h2}>
              Who Buys Fried Chura Wholesale From Us
            </h2>
            <p className="text-stone-700 leading-relaxed">
              Spicy namkeen leads in most Bengal shops, and Fried Chura gives buyers a milder choice on the same shelf. Because it is light and comes in a sealed 200 g pack, it also suits travel and gifting.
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

        {/* Why the manufacturer */}
        <section aria-labelledby="why-title" className="bg-stone-900 text-stone-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-2 border-amber-500/40 space-y-5">
          <h2 id="why-title" className="font-serif-brand text-2xl md:text-3xl font-extrabold text-white">
            Why Buy Fried Chura From the Manufacturer
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {[
              'You deal with the factory that makes it, with no middle layer.',
              'Sealed, branded 200 g packs that look good on a shop shelf.',
              'Add chanachur, bhujia, sev, gathiya and our other namkeen to the same order.',
              'A sales team you can call in Hindi, Bengali or English.',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed">
            To order, tap Get Fried Chura Price or call {BUSINESS.phones[0].display} with the number of packs you need and your town. Our team will call you back with the current wholesale price and supply details. Want to supply shops in your area?{' '}
            <Link to="/dealership#apply" className="font-bold text-amber-300 underline underline-offset-4">
              Apply for a dealership
            </Link>
            .
          </p>
          <button
            type="button"
            onClick={() => openEnquiry(churaEnquiry(null))}
            className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-red-950 font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBag size={18} aria-hidden="true" /> Get Fried Chura Price
          </button>
        </section>

        {/* Cities */}
        <section aria-labelledby="cities-title" className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 id="cities-title" className={h2}>
              Fried Chura Supply by City
            </h2>
            <p className="text-stone-700 leading-relaxed">Pick your city to see who buys Fried Chura there, the busiest seasons and how to order.</p>
          </div>
          <div className="space-y-8">
            {CHURA_REGIONS.map((region) => (
              <div key={region} className="space-y-3">
                <h3 className="font-serif-brand font-bold text-xl text-red-900">{region}</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {CHURA_CITIES.filter((c) => c.region === region).map((c) => (
                    <li key={c.slug}>
                      <Link to={c.path} className="group block h-full p-4 rounded-2xl bg-amber-50/60 border border-amber-200 hover:border-amber-500 hover:bg-amber-50">
                        <span className="font-serif-brand font-bold text-stone-900 group-hover:text-red-900 flex items-center gap-1.5">
                          <MapPin size={16} className="text-red-800 shrink-0" aria-hidden="true" /> Fried Chura Manufacturer in {c.name}
                        </span>
                        <span className="block text-sm text-stone-600 mt-1">{c.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <FaqSection faqs={CHURA_HUB_FAQS} title="Fried Chura Wholesale: FAQs" />
      </div>
    </div>
  );
}
