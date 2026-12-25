// "Mitha Chanachur Manufacturer in <city>" pages.
//
// 18 of the biggest towns in West Bengal. Each city has its own Mitha Chanachur text (who
// buys a sweet-savoury mixture there, its busy seasons, one local question), so the pages
// are not copies with the city name swapped, and the text is different from the fried chura
// and mixture pages for the same city. District, distance and route come from cities.js so
// every page on the site gives the same figures.
//
// Product facts (400 g and 200 g packs, ingredients, taste) come from products.js / the
// Kamal Brand catalogue. No prices, minimum orders or delivery times are stated: buyers are
// asked to call for current terms.

import { getCity } from './cities';
import { getProduct } from './products';
import { BUSINESS } from './site';

export const MITHA_CITY_BASE = '/mitha-chanachur-manufacturer';
export const MITHA = getProduct('mitha-chanachur');
export const JHAL = getProduct('jhal-chanachur');

const PHONE = BUSINESS.phones[0].display;

const raw = [
  // ------------------------------------------------------------ Paschim Bardhaman
  {
    slug: 'raniganj',
    intro:
      'Kamal Brand Mitha Chanachur is made in Raniganj, at our own factory. Every batch of besan sev, maize chips and peanuts is fried, given its light sweet coating and sealed into 400 g and 200 g packs here, so Raniganj shops and wholesalers buy straight from the people who make it.',
    sell:
      'Spicy jhal chanachur is the everyday taste of the coal belt, and that is exactly why a sweet-savoury mixture is useful on a Raniganj shelf. Families buy Mitha Chanachur for children and elders who find jhal too hot, sweet shops keep it beside their namkeen, and shops that sell both tastes can offer every customer a choice.',
    season:
      'Bijoya visits after Durga Puja, Kali Puja and Diwali are the busiest weeks, when every home serves sweets and namkeen to guests. Winter weddings and picnics keep it moving until February.',
    faq: {
      q: 'Why keep Mitha Chanachur next to Jhal Chanachur in a Raniganj shop?',
      a: 'Not every customer wants a hot snack. Children, elders and many guests prefer a milder taste, so a shop that keeps both can serve the whole family. Both come in the same 400 g and 200 g packs, and you can order them together.',
    },
    near: ['asansol', 'durgapur', 'bankura', 'purulia'],
  },
  {
    slug: 'asansol',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer about 18 km from Asansol, in Raniganj on NH19. Asansol wholesalers, retailers and distributors can order sweet chanachur in 400 g and 200 g packs directly from our factory, and top up often because we are so close.',
    sell:
      'Asansol has Bengali, Hindi-speaking and many other families living side by side, and many of them know this snack as meetha chanachur or sweet mixture. It suits bazaar kirana shops, sweet shops, and stalls around Asansol Junction where travellers pick up a packet for the train, as well as township shops in Burnpur and Kulti.',
    season:
      'Durga Puja and Diwali are the big weeks, Chhath and Holi bring guests into many Asansol homes, and the winter wedding season adds bulk orders from caterers.',
    faq: {
      q: 'Is Mitha Chanachur the same as meetha mixture?',
      a: 'Yes. Mitha, meetha and sweet chanachur are names for the same thing: a crunchy mixture of besan sev, maize chips and peanuts with a light sweet coating and mild spices. Kamal Brand sells it as Mitha Chanachur.',
    },
    near: ['raniganj', 'durgapur', 'purulia', 'bankura'],
  },
  {
    slug: 'durgapur',
    intro:
      'Looking for a Mitha Chanachur manufacturer near Durgapur? Kamal Brand makes it in Raniganj, about 30 km west on NH19, and supplies Durgapur supermarkets, kirana shops, canteens and distributors with sealed 400 g and 200 g packs.',
    sell:
      'Durgapur is a planned steel city with large townships, schools and colleges, and many households here buy for the whole family at once. A sweet-savoury mixture is an easy pick for children\'s tiffin and evening tea, so it suits sector-market shops in the townships, supermarkets in City Centre and Benachity, and campus canteens.',
    season:
      'Vishwakarma Puja in the plants, Durga Puja in the townships, then Diwali and the winter picnic months, when families carry snacks to the Damodar banks and nearby picnic spots.',
    faq: {
      q: 'Is Mitha Chanachur mild enough for children?',
      a: 'Yes, it is mild. It has a light sweet coating and only mild spices, so families who find jhal chanachur too hot for children often choose it. It contains peanuts, so it is not suitable for anyone with a peanut allergy.',
    },
    near: ['raniganj', 'asansol', 'bardhaman', 'bankura'],
  },

  // ------------------------------------------------ Bardhaman, Bankura & Purulia
  {
    slug: 'bardhaman',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj and supplies Bardhaman (Burdwan), about 100 km east along NH19. Bardhaman sweet shops, kirana stores and wholesalers buy our 400 g and 200 g packs directly from the manufacturer.',
    sell:
      'Bardhaman is famous for its sitabhog and mihidana, and a town that loves its sweets takes naturally to a sweet-savoury chanachur. Sweet shops can sell it at the counter next to mishti, kirana shops near the university and the station can keep both packs, and a Bardhaman stockist can carry it to Memari, Kalna and Guskara.',
    season:
      'Durga Puja and Bijoya come first, then Nabanna after the aman paddy harvest and the winter weddings and fairs from November to February.',
    faq: {
      q: 'Can caterers in Bardhaman order Mitha Chanachur for weddings?',
      a: 'Yes. Caterers can order the 400 g packs in bulk for wedding and puja snack plates. Call us before the wedding season with the dates and quantity, so the order can be planned in time.',
    },
    near: ['durgapur', 'krishnanagar', 'kolkata', 'bankura'],
  },
  {
    slug: 'bankura',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer about 60 km north of Bankura, in Raniganj across the Damodar. Bankura shops and wholesalers can buy our sweet chanachur in 400 g and 200 g packs straight from the factory.',
    sell:
      'Bankura is known for its terracotta and the temples of Bishnupur, and its shops serve a large rural district. Hot and spicy namkeen leads here, so Mitha Chanachur gives shopkeepers a milder pack for families with children and older members. It also suits weekly haats and stalls on the routes to Mukutmanipur and Susunia.',
    season:
      'Poush Sankranti in January, when homes are already making pithe and other sweets, and the winter fairs around it are a good time to stock up. Durga Puja and the winter weddings add to it.',
    faq: {
      q: 'Is Mitha Chanachur very sweet?',
      a: 'No. It has a light sweet coating balanced with mild spices, so it tastes sweet and savoury together, not like a dessert. Many customers mix it half-and-half with Jhal Chanachur.',
    },
    near: ['raniganj', 'durgapur', 'purulia', 'medinipur'],
  },
  {
    slug: 'purulia',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj, about 100 km from Purulia via Raghunathpur. Purulia wholesalers and retailers can order sealed 400 g and 200 g packs of sweet chanachur directly from the manufacturer.',
    sell:
      'Purulia borders Jharkhand, and many buyers here use the Hindi name, meetha chanachur. A milder mixture suits town grocery shops, the haats in blocks such as Jhalda and Manbazar, and shops and lodges serving visitors to the Ajodhya Hills.',
    season:
      'Bandna after Kali Puja and Tusu at Makar Sankranti are Purulia\'s own festival weeks. The winter tourist season in the hills and the Chhau season in spring bring more visitors.',
    faq: {
      q: 'Can I order Mitha Chanachur for Tusu and Makar Sankranti in Purulia?',
      a: 'Yes. Call us in December with the number of packs you expect to sell over the Tusu and Makar Sankranti weeks, so the order can be planned in good time.',
    },
    near: ['asansol', 'bankura', 'raniganj', 'durgapur'],
  },

  // ------------------------------------------------------------ Kolkata & South Bengal
  {
    slug: 'kolkata',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer in Raniganj, about 190 km from Kolkata along NH19. Kolkata wholesalers, distributors, sweet shops and retailers can buy our sweet chanachur in 400 g and 200 g packs directly from the factory.',
    sell:
      'Kolkata is the home of rosogolla and sandesh, and its love of sweets carries over to namkeen. Mitha Chanachur suits para grocery shops, sweet shops that sell namkeen at the counter, wholesale traders in markets such as Burrabazar, office and college canteens, and hamper makers who want one sweet and one spicy mixture in a gift box.',
    season:
      'Durga Puja and Bijoya are the biggest weeks. Kali Puja, Diwali and the Christmas and winter fair season follow, and Poila Baisakh in April, when many shops hold halkhata and greet customers with sweets, is another busy time.',
    faq: {
      q: 'Can a Kolkata gift hamper maker order Mitha Chanachur?',
      a: 'Yes. The sealed 200 g pack fits neatly into festive and corporate hampers, often next to Jhal Chanachur. Tell us how many hampers you are making and when you need the stock, and see our gift hamper page for ideas.',
    },
    near: ['howrah', 'barasat', 'krishnanagar', 'haldia'],
  },
  {
    slug: 'howrah',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj and supplies Howrah, about 185 km east on NH19. Howrah wholesalers, shops and stockists can buy our 400 g and 200 g sweet chanachur packs straight from the manufacturer.',
    sell:
      'Howrah Station is one of the busiest railway stations in India, and Mangla Haat draws traders from across the state, so Howrah buyers often supply far more shops than their own. Mitha Chanachur suits station-area wholesalers, family grocery shops in Shibpur, Bally and Liluah, and stockists serving the towns down the line to Uluberia.',
    season:
      'Vishwakarma Puja starts Howrah\'s festive run in September. Durga Puja, Kali Puja and Chhath follow straight after, so autumn is the time to keep more stock.',
    faq: {
      q: 'Can a Howrah wholesaler buy Mitha Chanachur for resale to other shops?',
      a: 'Yes. We supply wholesalers and stockists directly. Tell us roughly how many shops you supply and which pack sizes they prefer, and our team will discuss wholesale terms with you.',
    },
    near: ['kolkata', 'haldia', 'kharagpur', 'barasat'],
  },
  {
    slug: 'barasat',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer in Raniganj, about 210 km from Barasat via Kolkata. Barasat wholesalers and shops across North 24 Parganas can buy our sweet chanachur in 400 g and 200 g packs directly from us.',
    sell:
      'Barasat is the headquarters of North 24 Parganas and a busy commuter town on the Sealdah lines. A Barasat stockist can supply shops in Madhyamgram, Habra, Ashoknagar and Bongaon, and Mitha Chanachur gives those shops a sweet option for customers who buy namkeen for the whole family.',
    season:
      'Barasat is known for its grand Kali Puja, which comes soon after Durga Puja, so October and November are the months to stock deeply. Winter weddings follow.',
    faq: {
      q: 'Is Mitha Chanachur good for Bijoya guest plates?',
      a: 'Yes. A sweet-savoury mixture sits well beside mishti and spicy namkeen on a Bijoya plate. Order before Durga Puja so you have stock for Bijoya visits and for Kali Puja.',
    },
    near: ['kolkata', 'howrah', 'krishnanagar', 'berhampore'],
  },
  {
    slug: 'krishnanagar',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj, about 190 km from Krishnanagar via Bardhaman. Krishnanagar shops and wholesalers across Nadia can buy our 400 g and 200 g sweet chanachur packs directly from the factory.',
    sell:
      'Krishnanagar is famous for its clay dolls and for sweets such as sarpuria and sarbhaja, so a sweet-savoury chanachur fits the town\'s taste. It suits sweet shops and grocery shops in Krishnanagar, stockists who supply Nabadwip, Shantipur and Ranaghat, and stalls on the pilgrim routes to Mayapur.',
    season:
      'Jagaddhatri Puja in November is Krishnanagar\'s biggest festival, and Rash in Nabadwip and Shantipur follows soon after. Durga Puja comes before both.',
    faq: {
      q: 'Which pack size suits a Krishnanagar sweet shop?',
      a: 'The 200 g pack works as a small take-home add-on next to sweets, and the 400 g pack suits families buying for guests. You can order both sizes together.',
    },
    near: ['barasat', 'bardhaman', 'kolkata', 'berhampore'],
  },
  {
    slug: 'kharagpur',
    intro:
      'Looking for a Mitha Chanachur manufacturer for Kharagpur? Kamal Brand makes it in Raniganj, about 170 km away via Bankura, and supplies Kharagpur shops, canteens and wholesalers with sealed 400 g and 200 g packs.',
    sell:
      'Kharagpur is a major railway junction with one of the longest railway platforms in the world, and the home of IIT Kharagpur. Families from many parts of India live in its railway colonies, and a mild, sweet-savoury mixture suits most of them. It fits station-area shops, campus and hostel canteens, and market shops in Hijli, Salua and Debra.',
    season:
      'Durga Puja and Chhath are the busiest weeks in the railway colonies, and the winter months keep campus and market shops busy.',
    faq: {
      q: 'Is the 200 g pack handy for rail travellers in Kharagpur?',
      a: 'Yes. The sealed 200 g pack is small enough to carry on a train and easy to sell at station-area shops. The 400 g pack suits families and canteens.',
    },
    near: ['medinipur', 'haldia', 'howrah', 'bankura'],
  },
  {
    slug: 'medinipur',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer about 155 km from Medinipur (Midnapore), in Raniganj. Medinipur wholesalers and retailers can buy our sweet chanachur in 400 g and 200 g packs directly from the factory.',
    sell:
      'Medinipur is the headquarters of Paschim Medinipur and a supply base for a large rural district, with Vidyasagar University and several colleges in town. Mitha Chanachur suits the town\'s grocery and sweet shops, student-area stalls, and stockists who supply Salboni, Keshpur and Garbeta.',
    season:
      'Durga Puja and Bijoya visits come first. Poush Sankranti in January and the winter wedding season follow.',
    faq: {
      q: 'What is in Kamal Brand Mitha Chanachur?',
      a: `It is made from ${MITHA.ingredients.join(', ').toLowerCase()}. It has a light sweet coating balanced with mild spices.`,
    },
    near: ['kharagpur', 'bankura', 'haldia', 'howrah'],
  },
  {
    slug: 'haldia',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj and supplies Haldia, about 280 km away via Kharagpur. Haldia shops, township stores and wholesalers can buy our 400 g and 200 g packs directly from the manufacturer.',
    sell:
      'Haldia is a port and industrial town on the Hooghly estuary, with large townships for the people who work there. Mitha Chanachur suits township grocery stores and canteens, and a Haldia stockist can also reach shops in Mahishadal and Tamluk and the snack stalls of the Purba Medinipur coast towns such as Contai and Digha.',
    season:
      'Durga Puja and the winter holidays are the busiest times, when many families take trips to the Digha coast and buy snacks for the journey.',
    faq: {
      q: 'Can Haldia shops order Mitha Chanachur with other namkeen?',
      a: 'Yes. You can add Jhal Chanachur, Bhujia, Sev, Fried Chura and our other namkeen to the same order. Tell us what you need and our team will share the wholesale prices.',
    },
    near: ['kharagpur', 'medinipur', 'howrah', 'kolkata'],
  },

  // ------------------------------------------------------------ Central & North Bengal
  {
    slug: 'berhampore',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer in Raniganj, about 175 km from Berhampore (Baharampur) via Suri. Berhampore wholesalers and shops across Murshidabad district can buy our 400 g and 200 g packs directly from the factory.',
    sell:
      'Berhampore is known for its chhanabora sweets, and visitors come to nearby Murshidabad to see the Hazarduari palace. Mitha Chanachur suits sweet shops and grocery shops in town, stalls serving visitors to Murshidabad and Lalbagh, and stockists who supply Jiaganj, Kandi and Beldanga.',
    season:
      'Durga Puja and the Eid festivals, when many homes in the district welcome guests, are busy times for namkeen. The winter tourist season and wedding months follow.',
    faq: {
      q: 'How should a Berhampore shop store Mitha Chanachur?',
      a: 'Keep the sealed packs in a cool, dry place, away from direct sunlight and moisture, and sell older stock first. Always check the date printed on each pack.',
    },
    near: ['malda', 'krishnanagar', 'barasat', 'bardhaman'],
  },
  {
    slug: 'malda',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj and supplies Malda (English Bazar), about 260 km north via NH12. Malda wholesalers and retailers can buy our sweet chanachur in 400 g and 200 g packs straight from the manufacturer.',
    sell:
      'Malda is the mango district of Bengal and the gateway on NH12 to North Bengal, so English Bazar wholesalers supply a wide area. Mitha Chanachur suits grocery and sweet shops in English Bazar and Old Malda, stockists serving Kaliachak, Chanchal and Gazole, and stalls for visitors to the ruins of Gour and Pandua.',
    season:
      'Durga Puja, the Eid festivals and the winter wedding season are the busiest times for namkeen in Malda.',
    faq: {
      q: 'Can a Malda wholesaler supply shops on the way to North Bengal?',
      a: 'Yes. Tell us the towns and the number of shops you supply, and we will discuss a regular Mitha Chanachur supply for that route.',
    },
    near: ['berhampore', 'siliguri', 'jalpaiguri', 'cooch-behar'],
  },
  {
    slug: 'siliguri',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer in Raniganj, about 510 km from Siliguri via Malda. Siliguri wholesalers and distributors can buy our sweet chanachur in 400 g and 200 g packs directly from the factory, with no middle layer.',
    sell:
      'Siliguri is the trade gateway to the Darjeeling hills, Sikkim and the Northeast, and its wholesale markets supply shops far beyond the city. Mitha Chanachur suits Siliguri stockists who supply Darjeeling, Kurseong and Kalimpong, grocery shops in the city, and snack counters that serve tourists heading up to the hills.',
    season:
      'Durga Puja, Diwali and Tihar are the big festival weeks. The spring and autumn tourist seasons in the hills keep stockists busy too.',
    faq: {
      q: 'Can tourist counters in Siliguri sell Mitha Chanachur?',
      a: 'Yes. The sealed 200 g pack is light and easy to carry, which suits travellers heading up to the hills. Call us for wholesale prices for your counter or shop.',
    },
    near: ['jalpaiguri', 'cooch-behar', 'malda', 'berhampore'],
  },
  {
    slug: 'jalpaiguri',
    intro:
      'Kamal Brand makes Mitha Chanachur in Raniganj and supplies Jalpaiguri, about 550 km away via Siliguri. Jalpaiguri shops and wholesalers can buy our 400 g and 200 g sweet chanachur packs directly from the manufacturer.',
    sell:
      'Jalpaiguri sits on the Teesta at the edge of the Dooars tea country. A Jalpaiguri stockist can supply grocery shops in town and markets in Mainaguri, Dhupguri and Malbazar, and Mitha Chanachur gives those shops a sweet-savoury pack for the tea break that goes with every cup.',
    season:
      'Durga Puja is the biggest week. The Jalpesh Mela near Mainaguri around Shivaratri and the winter tourist season in the Dooars bring more buyers.',
    faq: {
      q: 'Does Mitha Chanachur go well with tea?',
      a: 'Yes. Its sweet-savoury taste is made for tea time, which suits a town in the heart of tea country. You can also mix it half-and-half with Jhal Chanachur.',
    },
    near: ['siliguri', 'cooch-behar', 'malda', 'berhampore'],
  },
  {
    slug: 'cooch-behar',
    intro:
      'Kamal Brand is a Mitha Chanachur manufacturer in Raniganj, about 650 km from Cooch Behar via Siliguri. Cooch Behar wholesalers and retailers can buy our sweet chanachur in 400 g and 200 g packs directly from the factory.',
    sell:
      'Cooch Behar is the old palace town of North Bengal, and its wholesalers supply a wide area towards Dinhata, Tufanganj and Mathabhanga. Mitha Chanachur suits grocery and sweet shops in town, stockists in these subdivision towns, and stalls at the town\'s fairs.',
    season:
      'The Rash Mela at the Madan Mohan temple in November is Cooch Behar\'s best-known fair, and Durga Puja comes before it, so autumn is the season to stock deeply.',
    faq: {
      q: 'Can I get Mitha and Jhal Chanachur in one order for Cooch Behar?',
      a: 'Yes. Both tastes come in 400 g and 200 g packs, and you can mix tastes and sizes in one order, along with our other namkeen. Call us with the quantity you need.',
    },
    near: ['jalpaiguri', 'siliguri', 'malda', 'berhampore'],
  },
];

export const MITHA_REGIONS = ['Paschim Bardhaman', 'Bardhaman, Birbhum, Bankura & Purulia', 'Kolkata & South Bengal', 'Central & North Bengal'];

export const MITHA_CITIES = raw.map((c) => {
  const base = getCity(c.slug);
  if (!base) throw new Error(`mithaChanachur.js: unknown city "${c.slug}"`);
  return {
    name: base.name,
    alt: base.alt,
    district: base.district,
    region: base.region,
    km: base.km,
    route: base.route,
    short: base.short,
    nearby: base.nearby,
    mixturePath: base.path,
    ...c,
    path: `${MITHA_CITY_BASE}/${c.slug}`,
    displayName: base.alt.length ? `${base.name} (${base.alt[0]})` : base.name,
    distanceText: base.km === 0 ? 'Made here, at our factory' : `About ${base.km} km by road`,
  };
});

export const getMithaCity = (slug) => MITHA_CITIES.find((c) => c.slug === slug);

export const mithaCityFaqs = (city) => [
  {
    q: `Is Kamal Brand a Mitha Chanachur manufacturer in ${city.name}?`,
    a:
      city.km === 0
        ? `Yes. Kamal Brand makes Mitha Chanachur at its own factory in ${city.name}, so shops, wholesalers and distributors here buy directly from the manufacturer.`
        : `Kamal Brand makes Mitha Chanachur at its own factory in Raniganj, West Bengal, about ${city.km} km from ${city.name}, and supplies buyers in ${city.name} directly. You deal with the manufacturer, not a middle layer.`,
  },
  {
    q: `Which pack sizes of Mitha Chanachur can I buy in ${city.name}?`,
    a: `Kamal Brand Mitha Chanachur comes in sealed 400 g and 200 g packs. Buyers in ${city.name} order by the number of packs and can mix both sizes, and Jhal Chanachur too, in one order. Call ${PHONE} for the current wholesale price.`,
  },
  city.faq,
  {
    q: `How can I become a Mitha Chanachur distributor in ${city.name}?`,
    a: `Apply on our dealership page or call ${PHONE}. Tell us that you are in ${city.name} and which towns you can cover (for example ${city.nearby.slice(0, 3).join(', ')}), and our team will call you to discuss the area, products and terms.`,
  },
];

export const mithaEnquiry = (city) => ({
  formType: 'bulk_order',
  heading: `Mitha Chanachur wholesale price for ${city.name}`,
  subheading: 'Tell us the pack size and quantity you need, and our team will call you back with the price and supply details.',
  message: `I am in ${city.name} (${city.district}) and want the wholesale price for Kamal Brand Mitha Chanachur (${MITHA.sizesText}). Pack size and quantity: `,
});
