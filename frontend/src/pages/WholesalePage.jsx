import React from 'react';
import {
  Truck,
  ShoppingBag,
  PhoneCall,
  Award,
  Store,
  Factory,
  Layers,
  Clock,
  Languages,
  Package,
  ClipboardList,
  PhoneIncoming,
  CheckCircle2,
  Repeat,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { Link } from '../router';
import { PRODUCTS } from '../data/products';
import { BUSINESS } from '../data/site';
import { CITIES, CITY_HUB_PATH, CITY_REGIONS } from '../data/cities';
import { WHOLESALE_FAQS } from '../data/faqs';
import { useEnquiry } from '../components/Enquiry';
import { FaqSection } from '../components/Common';
import { productEnquiry } from './ProductsPage';

const card = 'bg-white/95 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border-2 border-amber-500/40';
const h2 = 'font-serif-brand text-2xl md:text-3xl font-extrabold text-stone-900';

const wholesaleEnquiry = {
  formType: 'bulk_order',
  heading: 'Get the Kamal Brand wholesale rate list',
  subheading: 'Tell us the products, quantity and your town. Our sales team will call you with wholesale prices.',
  message: 'I want to buy Kamal Brand namkeen wholesale. Products and quantity: \nMy town / area: ',
};

const BUYERS = [
  { t: 'Kirana & grocery shops', d: 'Fast-moving 200 g and 400 g chanachur packs and smaller gathiya packs for the daily counter.' },
  { t: 'Wholesalers & stockists', d: 'The full range of ten products from one manufacturer, to supply the shops in your area.' },
  { t: 'Sweet shops', d: 'Sev and bhujia for chaat counters, and packed namkeen to sell next to sweets.' },
  { t: 'Tea stalls & dhabas', d: 'Small packs of mixture, bhujia and salted badam that sell with every cup of tea.' },
  { t: 'Canteens & caterers', d: 'Regular bulk supply for office, school and factory canteens, weddings and pujas.' },
  { t: 'Distributors', d: 'Want to supply many retailers? Apply for a dealership and we will discuss your territory.' },
];

const REASONS = [
  { icon: Factory, t: 'Direct from the factory', d: 'We make every product in our own factory in Raniganj, so you buy from the manufacturer with no middle layer.' },
  { icon: Layers, t: 'Ten products, one order', d: 'Mix chanachur, bhujia, sev, gathiya, chana dal, chura, badam and matar in the pack sizes you need.' },
  { icon: Clock, t: 'Quick call-back', d: 'Send an enquiry and our sales team calls you back, usually within 30 minutes during business hours.' },
  { icon: Languages, t: 'Talk in your language', d: `Our team speaks ${BUSINESS.languages.slice(0, -1).join(', ')} and ${BUSINESS.languages.at(-1)}.` },
];

const STEPS = [
  { icon: ClipboardList, t: 'Send your list', d: 'Fill in the enquiry form or call us with the products, pack sizes, rough quantity and your town.' },
  { icon: PhoneIncoming, t: 'Get your prices', d: 'Our sales team calls you back with the current wholesale rates and supply details for your area.' },
  { icon: CheckCircle2, t: 'Confirm the order', d: 'Agree the products, quantity and delivery on the phone. We pack and dispatch from Raniganj.' },
  { icon: Repeat, t: 'Re-order easily', d: 'When a fast seller runs low, call the same number to top up your stock.' },
];

const CHECKLIST = [
  'Products and pack sizes (for example Jhal Chanachur 400 g, Bhujia 180 g)',
  'Rough quantity of each product',
  'Your town or area, so we can confirm delivery',
  'Your type of business: shop, wholesaler, canteen, caterer or distributor',
  'A phone number we can call you back on',
];

export default function WholesalePage() {
  const { openEnquiry } = useEnquiry();
  const ask = () => openEnquiry(wholesaleEnquiry);
  const tel = BUSINESS.phones[0];

  return (
    <div className="animate-fadeIn pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10 pt-2">
        {/* Hero */}
        <header className={`${card} space-y-5`}>
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-800/10 border border-red-800/20 text-red-900 text-xs font-bold uppercase tracking-wider">
            <Truck size={14} aria-hidden="true" /> Wholesale &amp; bulk orders
          </p>
          <h1 className="font-serif-brand text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight">Namkeen Wholesale Supplier in West Bengal</h1>
          <p className="font-serif-brand text-lg sm:text-xl text-red-900 font-bold">Buy chanachur, bhujia, sev and gathiya in bulk, direct from the manufacturer</p>
          <p className="text-stone-700 text-base leading-relaxed max-w-4xl">
            Kamal Brand makes ten namkeen varieties in Raniganj, Paschim Bardhaman, and sells them wholesale to shops, wholesalers, sweet shops, tea stalls, canteens, caterers and distributors across West Bengal. Tell us what you need and our sales team will call you with the current wholesale rates for your order and your area.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={ask}
              className="px-6 py-3 rounded-full bg-red-950 hover:bg-red-900 text-amber-200 font-extrabold text-sm sm:text-base shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={18} aria-hidden="true" /> Get Wholesale Rate List
            </button>
            <a href={`tel:${tel.tel}`} className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-red-950 font-extrabold text-sm sm:text-base shadow-lg flex items-center gap-2">
              <PhoneCall size={18} aria-hidden="true" /> Call {tel.display}
            </a>
            <Link to="/dealership" className="px-6 py-3 rounded-full border-2 border-red-900/30 text-red-950 hover:bg-amber-50 font-bold text-sm sm:text-base flex items-center gap-2">
              <Award size={18} aria-hidden="true" /> Apply For Dealership
            </Link>
          </div>
        </header>

        {/* Products */}
        <section aria-labelledby="range-title" className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 id="range-title" className={h2}>
              Namkeen Available Wholesale
            </h2>
            <p className="text-stone-700 leading-relaxed">
              Every product below can be ordered in bulk, on its own or mixed with others in one order. Tap <strong>Get rate</strong> on any product to ask for its wholesale price.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRODUCTS.map((p) => (
              <li key={p.slug} className="flex gap-4 p-4 rounded-2xl bg-amber-50/50 border border-amber-200">
                <img src={p.thumbs[0]} alt={`Kamal Brand ${p.name}`} width="360" height="360" loading="lazy" className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-contain bg-[#fbb017] shrink-0" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h3 className="font-serif-brand font-bold text-lg text-stone-900 leading-snug">
                    <Link to={p.path} className="hover:text-red-900 hover:underline underline-offset-4">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-stone-600">
                    <span className="font-semibold text-stone-800">Taste:</span> {p.taste}
                  </p>
                  <p className="text-sm text-stone-600 flex items-center gap-1.5">
                    <Package size={14} className="text-red-800 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-stone-800">Packs:</span> {p.sizesText}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => openEnquiry(productEnquiry(p))}
                    className="mt-1 px-4 py-2 rounded-full bg-red-950 hover:bg-red-900 text-amber-200 font-bold text-xs sm:text-sm cursor-pointer"
                    aria-label={`Get wholesale rate for ${p.name}`}
                  >
                    Get rate
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone-600 leading-relaxed p-4 rounded-2xl bg-stone-50 border border-stone-200">
            <strong className="text-stone-800">About prices:</strong> wholesale rates depend on the products, the quantity and your delivery location, so we do not publish a fixed price list. Our sales team shares the current rate list when you enquire or call {tel.display}.
          </p>
        </section>

        {/* Buyers */}
        <section aria-labelledby="buyers-title" className={`${card} space-y-6`}>
          <h2 id="buyers-title" className={`${h2} flex items-center gap-2`}>
            <Store className="text-red-800 shrink-0" size={26} aria-hidden="true" /> Who Buys Wholesale From Us
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUYERS.map((b) => (
              <li key={b.t} className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-1">
                <h3 className="font-bold text-stone-900">{b.t}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{b.d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Why direct */}
        <section aria-labelledby="why-title" className="bg-stone-900 text-stone-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-2 border-amber-500/40 space-y-6">
          <h2 id="why-title" className="font-serif-brand text-2xl md:text-3xl font-extrabold text-white">
            Why Buy Namkeen Direct From the Manufacturer
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {REASONS.map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="w-11 h-11 rounded-full bg-amber-400 text-red-950 flex items-center justify-center shrink-0">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h3 className="font-bold text-white">{t}</h3>
                  <p className="text-sm leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* How to order */}
        <section aria-labelledby="order-title" className={`${card} space-y-6`}>
          <h2 id="order-title" className={h2}>
            How to Place a Bulk Namkeen Order
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
                <p className="flex items-center gap-2 font-bold text-red-900">
                  <span className="w-8 h-8 rounded-full bg-red-950 text-amber-200 flex items-center justify-center text-sm shrink-0">{i + 1}</span>
                  <Icon size={20} aria-hidden="true" />
                </p>
                <h3 className="font-bold text-stone-900">{t}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-3">
              <h3 className="font-serif-brand font-bold text-xl text-stone-900">What to include in your enquiry</h3>
              <ul className="space-y-2 text-stone-700">
                {CHECKLIST.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" /> <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-red-950 text-amber-100 space-y-3">
              <p className="font-serif-brand font-bold text-xl text-white">Ready to order?</p>
              <p className="text-sm leading-relaxed">Send your list now, or call one of our sales numbers.</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={ask} className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-red-950 font-extrabold text-sm cursor-pointer">
                  Send Wholesale Enquiry
                </button>
                {BUSINESS.phones.map((ph) => (
                  <a key={ph.tel} href={`tel:${ph.tel}`} className="px-5 py-2.5 rounded-full border-2 border-amber-400/60 hover:bg-red-900 font-bold text-sm">
                    {ph.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Delivery */}
        <section aria-labelledby="delivery-title" className={`${card} space-y-5`}>
          <h2 id="delivery-title" className={`${h2} flex items-center gap-2`}>
            <MapPin className="text-red-800 shrink-0" size={26} aria-hidden="true" /> Wholesale Supply Across West Bengal
          </h2>
          <p className="text-stone-700 leading-relaxed">
            We supply bulk namkeen orders from Raniganj to towns across West Bengal. Pick your city to see the products that sell best there, the route from our factory and the towns we cover around it. Enquiries from other states are welcome too.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CITY_REGIONS.map((region) => (
              <div key={region} className="space-y-2">
                <h3 className="font-bold text-stone-900 text-sm uppercase tracking-wide">{region}</h3>
                <ul className="flex flex-wrap gap-2">
                  {CITIES.filter((c) => c.region === region).map((c) => (
                    <li key={c.slug}>
                      <Link to={c.path} className="inline-block px-3 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-sm text-stone-800 hover:border-amber-500 hover:bg-amber-100">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link to={CITY_HUB_PATH} className="inline-flex items-center gap-1.5 py-2 font-bold text-red-900 underline underline-offset-4">
            See all supply areas <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="text-sm text-stone-500">Delivery timelines and order terms depend on the quantity and your exact location. Our team confirms them with you before you order.</p>
        </section>

        <FaqSection faqs={WHOLESALE_FAQS} title="Namkeen Wholesale: Frequently Asked Questions" />
      </div>
    </div>
  );
}
