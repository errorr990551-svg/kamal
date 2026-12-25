import React from 'react';
import { CalendarDays, MapPin, Factory, Route, PackageCheck, ShoppingBag, PhoneCall, Award, Store, ClipboardList, PhoneIncoming, Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { BUSINESS } from '../data/site';
import { MITHA, JHAL, MITHA_CITIES, getMithaCity, mithaCityFaqs, mithaEnquiry } from '../data/mithaChanachur';
import { CHANACHUR_PATH } from '../data/chanachur';
import { getChuraCity } from '../data/friedChura';
import { useEnquiry } from '../components/Enquiry';
import { FaqSection } from '../components/Common';

const card = 'bg-white/95 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border-2 border-amber-500/40';
const h2 = 'font-serif-brand text-2xl md:text-3xl font-extrabold text-stone-900';

export default function MithaChanachurCityPage({ city }) {
  const { openEnquiry } = useEnquiry();
  const near = city.near.map(getMithaCity).filter(Boolean);
  const faqs = mithaCityFaqs(city);
  const isHome = city.km === 0;
  const routeText = city.route.charAt(0).toLowerCase() + city.route.slice(1);
  const churaCity = getChuraCity(city.slug);
  const lastNearby = city.nearby[city.nearby.length - 1];

  const compare = [
    { label: 'Taste', mitha: 'Sweet and savoury, with mild spices', jhal: 'Spicy, with a bold spice blend' },
    { label: 'Base', mitha: 'Besan sev, maize chips and peanuts', jhal: 'Besan sev, maize chips and peanuts' },
    { label: 'Packs', mitha: MITHA.sizesText, jhal: JHAL.sizesText },
    { label: 'Good for', mitha: 'Children, elders, guests who want less heat', jhal: 'Customers who like a hot snack' },
  ];

  return (
    <div className="animate-fadeIn pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10 pt-2">
        {/* Hero */}
        <header className={`${card} grid grid-cols-1 lg:grid-cols-3 gap-8 items-center`}>
          <div className="lg:col-span-2 space-y-5">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-800/10 border border-red-800/20 text-red-900 text-xs font-bold uppercase tracking-wider">
              <MapPin size={14} aria-hidden="true" /> {city.district} district · West Bengal
            </p>
            <h1 className="font-serif-brand text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight break-words">
              Mitha Chanachur Manufacturer in {city.displayName}
            </h1>
            <p className="font-serif-brand text-lg sm:text-xl text-red-900 font-bold">Sweet chanachur wholesale, direct from our factory</p>
            <p className="text-stone-700 text-base leading-relaxed">{city.intro}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openEnquiry(mithaEnquiry(city))}
                className="px-6 py-3 rounded-full bg-red-950 hover:bg-red-900 text-amber-200 font-extrabold text-sm sm:text-base shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={18} aria-hidden="true" /> Get Mitha Chanachur Price
              </button>
              <a href={`tel:${BUSINESS.phones[0].tel}`} className="px-6 py-3 rounded-full border-2 border-red-900/30 text-red-950 hover:bg-amber-50 font-bold text-sm sm:text-base flex items-center gap-2">
                <PhoneCall size={18} aria-hidden="true" /> {BUSINESS.phones[0].display}
              </a>
            </div>
          </div>
          <img
            src={MITHA.gallery[0].src}
            alt="Kamal Brand Mitha Chanachur pack"
            width="800"
            height="800"
            fetchPriority="high"
            decoding="async"
            className="w-full max-w-xs mx-auto aspect-square rounded-3xl bg-amber-50 border border-amber-200 object-contain p-3"
          />
          <dl className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <dt className="font-bold text-stone-900 flex items-center gap-1.5">
                <Factory size={16} className="text-red-800" aria-hidden="true" /> Made in
              </dt>
              <dd className="text-stone-700 mt-0.5">Raniganj, Paschim Bardhaman</dd>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <dt className="font-bold text-stone-900 flex items-center gap-1.5">
                <Route size={16} className="text-red-800" aria-hidden="true" /> {isHome ? 'Factory' : `Route to ${city.name}`}
              </dt>
              <dd className="text-stone-700 mt-0.5">{isHome ? city.distanceText : `${city.distanceText}, ${routeText}`}</dd>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <dt className="font-bold text-stone-900 flex items-center gap-1.5">
                <PackageCheck size={16} className="text-red-800" aria-hidden="true" /> Packs
              </dt>
              <dd className="text-stone-700 mt-0.5">Sealed {MITHA.sizesText} packs, ordered in bulk</dd>
            </div>
          </dl>
        </header>

        {/* Local market */}
        <section aria-labelledby="market-title" className={`${card} space-y-4`}>
          <h2 id="market-title" className={h2}>
            Who Buys Mitha Chanachur in {city.name}
          </h2>
          <p className="text-stone-700 leading-relaxed">{city.sell}</p>
          <h3 className="font-serif-brand font-bold text-xl text-stone-900 flex items-center gap-2 pt-2">
            <CalendarDays size={20} className="text-red-800 shrink-0" aria-hidden="true" /> Busy seasons in {city.name}
          </h3>
          <p className="text-stone-700 leading-relaxed">{city.season}</p>
        </section>

        {/* The product */}
        <section aria-labelledby="product-title" className={`${card} space-y-5`}>
          <h2 id="product-title" className={h2}>
            Kamal Brand Mitha Chanachur: What Is in the Pack
          </h2>
          <p className="text-stone-700 leading-relaxed">
            {MITHA.summary} It is also sold as {MITHA.altNames.join(' or ').toLowerCase()}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
              <h3 className="font-bold text-stone-900 mb-2">Ingredients</h3>
              <ul className="space-y-1 text-sm text-stone-700">
                {MITHA.ingredients.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
              <h3 className="font-bold text-stone-900 mb-2">How customers enjoy it</h3>
              <ul className="space-y-1 text-sm text-stone-700">
                {MITHA.enjoy.map((e) => (
                  <li key={e} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" /> {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="font-serif-brand font-bold text-xl text-stone-900 pt-2">Mitha or Jhal Chanachur?</h3>
          <div className="overflow-x-auto rounded-2xl border border-amber-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-amber-100/70 text-stone-900">
                <tr>
                  <th scope="col" className="p-3 font-bold w-1/4"><span className="sr-only">Feature</span></th>
                  <th scope="col" className="p-3 font-bold">Mitha Chanachur</th>
                  <th scope="col" className="p-3 font-bold">Jhal Chanachur</th>
                </tr>
              </thead>
              <tbody className="text-stone-700">
                {compare.map((r) => (
                  <tr key={r.label} className="border-t border-amber-200 align-top">
                    <th scope="row" className="p-3 font-bold text-stone-900">{r.label}</th>
                    <td className="p-3">{r.mitha}</td>
                    <td className="p-3">{r.jhal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-stone-700 leading-relaxed">
            A shop that keeps both can offer every customer the taste they like. You can order Mitha and Jhal Chanachur together, in either pack size.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li>
              <Link to={MITHA.path} className="inline-flex items-center gap-1.5 py-2 font-bold text-red-900 underline underline-offset-4">
                Mitha Chanachur product page <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link to={JHAL.path} className="inline-flex items-center gap-1.5 py-2 font-bold text-red-900 underline underline-offset-4">
                Jhal Chanachur product page <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </section>

        {/* How to order */}
        <section aria-labelledby="order-title" className="bg-stone-900 text-stone-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-2 border-amber-500/40 space-y-6">
          <h2 id="order-title" className="font-serif-brand text-2xl md:text-3xl font-extrabold text-white flex items-start gap-2">
            <Store className="text-amber-400 shrink-0 mt-1 hidden sm:block" size={26} aria-hidden="true" /> How to Order Mitha Chanachur Wholesale in {city.name}
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {[
              { icon: ClipboardList, t: 'Tell us what you need', d: `Tap Get Mitha Chanachur Price or call us with the pack size (${MITHA.sizesText}) and the number of packs you need in ${city.name}.` },
              { icon: PhoneIncoming, t: 'We call you back', d: 'Our team shares the current wholesale price and supply details for your location.' },
              { icon: Truck, t: 'Receive your stock', d: `Confirm the order and start selling Kamal Brand Mitha Chanachur in ${city.name}.` },
            ].map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="flex gap-3 p-4 rounded-2xl bg-white/5 border border-amber-400/20">
                <span className="w-8 h-8 shrink-0 rounded-full bg-amber-400 text-red-950 font-bold flex items-center justify-center">{i + 1}</span>
                <span>
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Icon size={16} className="text-amber-400" aria-hidden="true" /> {t}
                  </span>
                  <span className="block text-stone-300">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="leading-relaxed">
            Want to supply Mitha Chanachur to shops in {city.nearby.slice(0, -1).join(', ')} or {lastNearby}? We are appointing distributors and dealers. You can add Jhal Chanachur, Bhujia, Sev and our other namkeen to the same order.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openEnquiry(mithaEnquiry(city))}
              className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-red-950 font-extrabold text-sm flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={18} aria-hidden="true" /> Get Mitha Chanachur Price
            </button>
            <Link to="/dealership#apply" className="px-6 py-3 rounded-full border-2 border-amber-400/60 text-amber-100 hover:bg-red-900 font-bold text-sm flex items-center gap-2">
              <Award size={18} aria-hidden="true" /> Apply for {city.name} Dealership
            </Link>
          </div>
          <p className="text-sm text-stone-400">
            Prices, delivery timelines and order terms depend on the quantity and your exact location, so please call {BUSINESS.phones[0].display} to confirm. Buying more than chanachur? See our{' '}
            <Link to={city.mixturePath} className="font-bold text-amber-300 underline underline-offset-4">
              full namkeen supply page for {city.name}
            </Link>
            {churaCity && (
              <>
                {' '}or{' '}
                <Link to={churaCity.path} className="font-bold text-amber-300 underline underline-offset-4">
                  Fried Chura in {city.name}
                </Link>
              </>
            )}
            .
          </p>
        </section>

        <FaqSection faqs={faqs} title={`Mitha Chanachur in ${city.name}: FAQs`} />

        {/* Nearby */}
        <nav aria-labelledby="nearby-title" className={`${card} space-y-4`}>
          <h2 id="nearby-title" className={h2}>
            Mitha Chanachur for Nearby Cities
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {near.map((c) => (
              <li key={c.slug}>
                <Link to={c.path} className="group block h-full p-4 rounded-2xl bg-amber-50/60 border border-amber-200 hover:border-amber-500">
                  <span className="font-serif-brand font-bold text-stone-900 group-hover:text-red-900 flex items-center gap-1.5">
                    <MapPin size={16} className="text-red-800 shrink-0" aria-hidden="true" /> {c.name}
                  </span>
                  <span className="block text-sm text-stone-600 mt-1">{c.short}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to={`${CHANACHUR_PATH}#mitha-cities`} className="inline-flex items-center gap-1.5 py-2 font-bold text-red-900 underline underline-offset-4">
            All {MITHA_CITIES.length} cities for Mitha Chanachur <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
