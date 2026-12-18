// "Fried Chura Manufacturer in <city>" pages.
//
// Each city has its own fried-chura text (who buys it there, when it sells, a local FAQ), so
// the pages are not copies with the city name swapped. District, distance and route for the
// 20 existing cities come from cities.js so the two sets of pages never disagree. The 7 extra
// cities have no distance figure on purpose: we do not state a number we have not checked.
//
// Product facts (200 g pack, ingredients, taste) come from products.js / the Kamal Brand
// catalogue. No prices, minimum orders or delivery times are stated: buyers are asked to call.

import { getCity } from './cities';
import { getProduct } from './products';

export const CHURA_HUB_PATH = '/fried-chura-manufacturer';
export const CHURA = getProduct('fried-chura');

const raw = [
  // ------------------------------------------------------------ Paschim Bardhaman
  {
    slug: 'raniganj',
    intro:
      'Kamal Brand Fried Chura is made right here in Raniganj. Our factory fries the chura, mixes in peanuts, sev, maize chips and curry leaves, seasons it and seals it into 200 g packs, so Raniganj shops and wholesalers buy from the manufacturer itself, a short call away.',
    sell:
      'In Raniganj, fried chura works best as the lighter choice next to the spicy coal-belt favourites. Kirana shops keep it for families who want a snack that is not too hot, tea stalls near the collieries put a few packs beside jhal chanachur, and caterers use it in snack plates for pujas and weddings.',
    season:
      'Stock up from Durga Puja through Kali Puja and Diwali, when Bijoya visits and Diwali guests mean plates of namkeen in every home. The winter picnic and wedding months keep it moving after that.',
    faq: {
      q: 'Can I collect Fried Chura stock from the Raniganj factory?',
      a: 'Raniganj buyers deal with the factory directly. Call +91 99322 59719 with the number of 200 g packs you need, and our team will tell you how the order can be handed over.',
    },
    near: ['asansol', 'durgapur', 'bankura', 'bishnupur'],
  },
  {
    slug: 'asansol',
    intro:
      'Looking for a fried chura manufacturer close to Asansol? Kamal Brand makes Fried Chura in Raniganj, about 18 km away on NH19, so Asansol wholesalers, shops and station vendors can order fresh 200 g packs from the factory and top up often.',
    sell:
      'Asansol has a large Hindi-speaking population alongside Bengali families, and many of them know this snack as chura or chivda. That makes it an easy sell in bazaar kirana shops, at bus-stand and station stalls where travellers want something light, and in township shops at Burnpur and Kulti.',
    season:
      'Diwali and Chhath are strong weeks for fried chura in Asansol, on top of Durga Puja. Holi brings a second spring peak, when families buy namkeen for guests.',
    faq: {
      q: 'Is fried chura the same as chivda?',
      a: 'Yes, they are close cousins. Fried chura (chire bhaja in Bengali) and poha chivda are both made from flattened rice fried until crisp. Kamal Brand adds peanuts, sev, maize chips and curry leaves, with a sweet, tangy and mildly spicy seasoning.',
    },
    near: ['raniganj', 'durgapur', 'purulia', 'bankura'],
  },
  {
    slug: 'durgapur',
    intro:
      'Kamal Brand is a fried chura manufacturer about 30 km from Durgapur, in Raniganj. We supply Durgapur shops, supermarkets, canteens and distributors with sealed 200 g Fried Chura packs straight from the factory.',
    sell:
      'Durgapur buyers like a mix of spicy and mild snacks, and Fried Chura is one of the mild ones that sells around festivals. Sector markets in the steel townships, supermarkets in City Centre and Benachity, and college canteens are all good outlets for a light 200 g pack.',
    season:
      'Durga Puja is the big week, with pandal crowds across the townships. Vishwakarma Puja in the factories, Diwali and the winter picnic season follow, and Fried Chura is an easy picnic snack to carry.',
    faq: {
      q: 'Does Fried Chura suit supermarket shelves in Durgapur?',
      a: 'Yes. It comes in a sealed, branded 200 g pack that fits neatly on organised retail shelves next to chanachur and bhujia. Tell us your store details and we will share wholesale terms.',
    },
    near: ['raniganj', 'asansol', 'bardhaman', 'bishnupur'],
  },

  // ------------------------------------------------ Bardhaman, Birbhum, Bankura & Purulia
  {
    slug: 'bardhaman',
    intro:
      'Kamal Brand makes Fried Chura (chire bhaja) in Raniganj and supplies Bardhaman, about 100 km east along NH19. Bardhaman wholesalers and sweet shops buy the 200 g packs directly from the manufacturer.',
    sell:
      'Bardhaman sits in the rice bowl of Bengal, and chire made from local rice is part of everyday food here, so a ready-to-eat chire bhaja is a natural fit. Sweet shops that sell mishti alongside namkeen often take Fried Chura with Mitha Chanachur, and kirana shops in Memari, Guskara and Kalna can be reached through a Bardhaman stockist.',
    season:
      'After the aman paddy harvest, Nabanna, the winter fairs and the wedding season all fall between November and February, which is the time to keep more Fried Chura on hand. Durga Puja and Bijoya visits come before that.',
    faq: {
      q: 'Can a Bardhaman sweet shop stock Fried Chura?',
      a: 'Yes. Fried Chura sits well next to mishti, and the 200 g pack is easy to sell as a take-home snack. Call us for wholesale prices for your shop.',
    },
    near: ['durgapur', 'katwa', 'bolpur', 'chinsurah'],
  },
  {
    slug: 'katwa',
    district: 'Purba Bardhaman',
    region: 'Bardhaman, Birbhum, Bankura & Purulia',
    route: 'In Purba Bardhaman, north of Bardhaman town',
    short: 'Riverside town in Purba Bardhaman, famous for its Kartik Puja.',
    nearby: ['Dainhat', 'Ketugram', 'Mangalkot', 'Purbasthali', 'Agradwip', 'Kalna'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal, and we supply Katwa shops and wholesalers with sealed 200 g packs of Fried Chura made in our own factory. There is no middle layer between the frying and your shelf.',
    sell:
      'Katwa is an old river town on the Bhagirathi and a market centre for the villages around it. Fried Chura suits the town\'s grocery and sweet shops, tea stalls near the station and the ferry ghats, and village shops in Dainhat and Ketugram that a Katwa stockist already serves.',
    season:
      'Katwa\'s Kartik Puja in November is its best-known festival, with large pujas and crowds across the town. That falls right after Kali Puja and Diwali, so autumn is the season to stock Fried Chura deeply.',
    faq: {
      q: 'Can I get Fried Chura stock for the Kartik Puja season in Katwa?',
      a: 'Yes. Call us a few weeks before the puja with the number of packs you expect to sell, so we can plan your order in good time.',
    },
    near: ['bardhaman', 'krishnanagar', 'bolpur', 'berhampore'],
  },
  {
    slug: 'bolpur',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj, about 90 km from Bolpur and Santiniketan. Shops, mela stalls and tourist counters in Bolpur can order the 200 g packs straight from the manufacturer.',
    sell:
      'Bolpur gets a steady flow of visitors to Santiniketan, and a light, travel-friendly snack sells well at tourist counters, lodges and stalls near the station. Local kirana and sweet shops in Bolpur, Prantik and Illambazar keep it for everyday tea time too.',
    season:
      'Poush Mela in December is the biggest week of the year, followed by the Joydev Kenduli mela in January and Basanta Utsav in spring. Stalls that stock Fried Chura before these dates sell the most.',
    faq: {
      q: 'Is the 200 g Fried Chura pack good for Poush Mela stalls?',
      a: 'Yes. The 200 g pack is light, sealed and easy to carry, which suits fair visitors and tourists. Call us well before the mela with the quantity you expect to sell.',
    },
    near: ['suri', 'bardhaman', 'katwa', 'durgapur'],
  },
  {
    slug: 'suri',
    intro:
      'Kamal Brand is a fried chura manufacturer about 70 km south of Suri, in Raniganj. We supply Suri wholesalers and shops across Birbhum with 200 g packs of Fried Chura made in our own factory.',
    sell:
      'Suri is the district town of Birbhum, and wholesalers here supply a wide spread of small towns and villages. Fried Chura works as a mild option next to spicy chanachur in those shops, and it suits stalls on the pilgrim routes to Bakreshwar and Tarapith where people want a light snack for the journey.',
    season:
      'Pilgrim traffic keeps demand steady through the year. The Joydev Kenduli mela in January, Durga Puja and the winter weddings bring the bigger peaks.',
    faq: {
      q: 'Can a Suri wholesaler supply Fried Chura to Rampurhat and Sainthia?',
      a: 'Yes. Tell us the towns and the number of shops you cover, and we will discuss a regular supply of Fried Chura and our other namkeen for that area.',
    },
    near: ['bolpur', 'raniganj', 'berhampore', 'durgapur'],
  },
  {
    slug: 'bankura',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj, about 60 km north of Bankura across the Damodar. Bankura shops and wholesalers buy the sealed 200 g packs directly from us, the manufacturer.',
    sell:
      'Spicy namkeen leads in Bankura, so Fried Chura fills the gap for families and children who prefer something milder. Bazaar kirana shops in Bankura town, weekly haats in the blocks, and stalls on the tourist routes to Mukutmanipur and Susunia are all good outlets.',
    season:
      'Winter is Bankura\'s busy season: the Bishnupur Mela in late December, Tusu and Makar Sankranti in January and weekend trips to the hills and the dam. Durga Puja and the post-harvest weddings add to it.',
    faq: {
      q: 'Is Fried Chura spicy?',
      a: 'Only mildly. Kamal Brand Fried Chura is sweet, tangy and mildly spicy, so it suits children and elders as well as people who want a lighter snack than jhal chanachur.',
    },
    near: ['bishnupur', 'raniganj', 'purulia', 'jhargram'],
  },
  {
    slug: 'bishnupur',
    district: 'Bankura',
    region: 'Bardhaman, Birbhum, Bankura & Purulia',
    route: 'In Bankura district, south of Raniganj',
    short: 'Temple town in Bankura district, known for terracotta and the Bishnupur Mela.',
    nearby: ['Joypur', 'Kotulpur', 'Sonamukhi', 'Patrasayer', 'Indas', 'Onda'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, in the neighbouring district, and we supply Bishnupur shops, wholesalers and tourist stalls with sealed 200 g packs of Fried Chura from our own factory.',
    sell:
      'Bishnupur is famous for its terracotta temples and Baluchari sarees, and it draws tourists for much of the year. A light 200 g snack pack sells well at stalls near the temples, at lodges and at the bus stand, while local kirana shops keep it for everyday tea time.',
    season:
      'The Bishnupur Mela in late December is the town\'s biggest event, and the winter tourist months around it are the best time for Fried Chura. Durga Puja and the winter weddings add to the demand.',
    faq: {
      q: 'Can tourist stalls in Bishnupur buy Fried Chura in small quantities?',
      a: 'Call us and tell us how many 200 g packs you need. Our team will explain the current order terms for your stall or shop.',
    },
    near: ['bankura', 'durgapur', 'medinipur', 'jhargram'],
  },
  {
    slug: 'purulia',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj, about 100 km from Purulia via Raghunathpur. Purulia wholesalers and shops can buy the 200 g packs directly from the manufacturer.',
    sell:
      'Purulia borders Jharkhand, and many buyers here know flattened-rice snacks as chura or chivda. Fried Chura suits town kirana shops, haats in blocks such as Jhalda and Manbazar, and stalls and lodges serving tourists in the Ajodhya Hills.',
    season:
      'Bandna after Kali Puja, Tusu Parab at Makar Sankranti and the winter tourist season in the hills are Purulia\'s strongest weeks. Chhau performances in spring bring another round of visitors.',
    faq: {
      q: 'Can a Purulia distributor cover Adra and Raghunathpur for Fried Chura?',
      a: 'Yes. Mention Adra, Raghunathpur or any other towns you supply when you contact us, and we will discuss the area and the product mix with you.',
    },
    near: ['asansol', 'bankura', 'raniganj', 'jhargram'],
  },

  // ------------------------------------------------------------ Kolkata & South Bengal
  {
    slug: 'kolkata',
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal, about 190 km from Kolkata along NH19. Kolkata wholesalers, distributors, sweet shops and retailers can buy our 200 g Fried Chura packs directly from the factory.',
    sell:
      'Chire bhaja is a classic Bengali tea-time snack, and Kolkata buys it in every form. Our sealed 200 g pack suits para grocery shops, sweet shops that sell namkeen at the counter, office and college canteens, and gift and hamper makers who need a light Bengali snack for festive boxes.',
    season:
      'Durga Puja and Bijoya are the biggest weeks, when guests are served sweets and namkeen in every home. Kali Puja, Diwali, the winter fairs and Poila Baisakh keep demand high after that.',
    faq: {
      q: 'Do you supply Fried Chura to Kolkata wholesale markets?',
      a: 'Yes. Kamal Brand supplies Kolkata buyers directly from our Raniganj factory. Call +91 99322 59719 with the quantity you need and your area in Kolkata.',
    },
    near: ['howrah', 'barasat', 'chinsurah', 'tamluk'],
  },
  {
    slug: 'howrah',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Howrah, about 185 km east on NH19. Howrah shops, wholesalers and factory canteens can buy the 200 g packs straight from the manufacturer.',
    sell:
      'Howrah is a city of workshops, factories and busy markets. Fried Chura fits factory canteens and tea stalls that want a lighter snack beside spicy namkeen, and the kirana shops of Bally, Liluah, Shibpur and Santragachi.',
    season:
      'Vishwakarma Puja in September is a special peak in Howrah, with feasts and tea for workers. Durga Puja, Kali Puja and Chhath follow straight after, so autumn is the time to stock up on Fried Chura.',
    faq: {
      q: 'Can I order Fried Chura for a Vishwakarma Puja in my Howrah factory?',
      a: 'Yes. Call us a few weeks before the puja with the number of packs you need, and our team will plan the order with you.',
    },
    near: ['kolkata', 'chinsurah', 'tamluk', 'barasat'],
  },
  {
    slug: 'chinsurah',
    district: 'Hooghly',
    region: 'Kolkata & South Bengal',
    route: 'In Hooghly district, on the west bank of the Hooghly river',
    short: 'Hooghly district headquarters, next to Chandannagar and Bandel.',
    alt: ['Hooghly-Chinsurah'],
    nearby: ['Chandannagar', 'Bandel', 'Hooghly', 'Serampore', 'Pandua', 'Tarakeswar'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal, and we supply Chinsurah and the Hooghly riverside towns with sealed 200 g packs of Fried Chura made in our own factory.',
    sell:
      'Chinsurah, Chandannagar and Bandel form a long, busy belt of old riverside towns with dense markets. Fried Chura suits the grocery and sweet shops of these towns, station stalls on the Howrah–Bandel line, and stalls at the Tarakeswar pilgrimage route.',
    season:
      'Chandannagar\'s Jagaddhatri Puja in November, with its famous lights, brings huge crowds into the area, right after Durga Puja and Kali Puja. That makes October and November the strongest months for Fried Chura here.',
    faq: {
      q: 'Can a Chinsurah distributor also cover Chandannagar and Serampore?',
      a: 'Yes. Tell us which towns along the river you supply, and we will discuss a regular Fried Chura supply for that area.',
    },
    near: ['howrah', 'kolkata', 'bardhaman', 'krishnanagar'],
  },
  {
    slug: 'barasat',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Barasat, about 210 km away via Kolkata. Barasat wholesalers and shops across North 24 Parganas can buy the 200 g packs directly from us.',
    sell:
      'In North 24 Parganas, Fried Chura is a festival favourite next to jhal and mitha chanachur. Barasat stockists supply shops in Madhyamgram, Habra, Ashoknagar and Bongaon, and the sealed pack keeps well on a busy shop shelf.',
    season:
      'Barasat\'s Kali Puja is one of the biggest in Bengal, and it comes right after Durga Puja, so October and November are the months to stock deeply. The winter wedding season follows.',
    faq: {
      q: 'Can I order Fried Chura in time for Kali Puja in Barasat?',
      a: 'Yes. Call us a few weeks before Durga Puja with the quantity you expect to sell over both pujas, so we can plan your order early.',
    },
    near: ['kolkata', 'howrah', 'krishnanagar', 'chinsurah'],
  },
  {
    slug: 'krishnanagar',
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, about 190 km from Krishnanagar via Bardhaman. Shops and wholesalers in Nadia can buy our 200 g Fried Chura packs directly from the factory.',
    sell:
      'Nadia\'s buyers have a sweet tooth, and Fried Chura\'s sweet and tangy taste suits them well. Krishnanagar sweet shops, kirana shops and stockists supplying Nabadwip, Shantipur and Ranaghat are the natural buyers, along with stalls serving pilgrims at Mayapur.',
    season:
      'Krishnanagar\'s Jagaddhatri Puja in November is the biggest event of the year, Rash in Shantipur and Nabadwip comes close behind, and Gaura Purnima brings pilgrims in spring.',
    faq: {
      q: 'Is Fried Chura sweet or spicy?',
      a: 'Both, gently. Kamal Brand Fried Chura is sweet, tangy and mildly spicy, which is why it is popular with buyers who find jhal chanachur too hot.',
    },
    near: ['katwa', 'barasat', 'chinsurah', 'berhampore'],
  },
  {
    slug: 'kharagpur',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Kharagpur, about 170 km south via Bankura. Kharagpur shops, canteens and wholesalers can buy our 200 g packs straight from the manufacturer.',
    sell:
      'Kharagpur is a railway town and a campus town. Fried Chura suits station and railway-colony shops, hostel and campus canteens where students want a light snack, and market shops in Hijli, Salua and Debra.',
    season:
      'Durga Puja and Chhath in the railway colonies are strong weeks, and IIT Kharagpur\'s student festivals in winter and spring bring visitors to the town. Term time keeps campus shops busy for most of the year.',
    faq: {
      q: 'Can a college canteen in Kharagpur order Fried Chura regularly?',
      a: 'Yes. Tell us how many packs you use each month, and our team will discuss a regular supply for your canteen.',
    },
    near: ['medinipur', 'jhargram', 'tamluk', 'howrah'],
  },
  {
    slug: 'medinipur',
    intro:
      'Kamal Brand is a fried chura manufacturer about 155 km from Medinipur, in Raniganj. Medinipur wholesalers and shops can buy our sealed 200 g Fried Chura packs directly from the factory.',
    sell:
      'As the headquarters of Paschim Medinipur, the town is a supply base for a large rural district. Fried Chura suits Medinipur\'s kirana and sweet shops, college-area stalls, and stockists who supply Salboni, Keshpur and Garbeta.',
    season:
      'The busiest stretch runs from Durga Puja through Kali Puja to the winter weddings. Winter picnics along the Kangsabati add weekend demand for light, easy-to-carry snacks.',
    faq: {
      q: 'Can a Medinipur stockist supply Fried Chura to Garbeta and Salboni?',
      a: 'Yes. Tell us the blocks and towns you cover, and we will discuss a regular supply for that area.',
    },
    near: ['kharagpur', 'jhargram', 'bankura', 'bishnupur'],
  },
  {
    slug: 'jhargram',
    district: 'Jhargram',
    region: 'Kolkata & South Bengal',
    route: 'In Jhargram district, beyond Bankura and Medinipur',
    short: 'Forest district town, known for its Rajbari and tourism in Belpahari.',
    nearby: ['Gopiballavpur', 'Belpahari', 'Lodhasuli', 'Binpur', 'Nayagram', 'Silda'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal. We supply Jhargram shops, wholesalers and tourist stalls with sealed 200 g packs of Fried Chura made in our own factory.',
    sell:
      'Jhargram is a green, forested district that draws weekend visitors to the Rajbari, Kankrajhor and Belpahari. A light 200 g pack suits lodges, homestays and roadside stalls on these routes, as well as town kirana shops and haats in the blocks.',
    season:
      'Winter is the main tourist season, and Makar Sankranti and Tusu bring local fairs in January. Durga Puja and the winter weddings add further demand.',
    faq: {
      q: 'Do you supply Fried Chura to homestays and lodges in Jhargram?',
      a: 'Yes. The 200 g pack suits guest rooms and lodge counters. Call us with your location and the number of packs you need.',
    },
    near: ['medinipur', 'kharagpur', 'bankura', 'purulia'],
  },
  {
    slug: 'tamluk',
    district: 'Purba Medinipur',
    region: 'Kolkata & South Bengal',
    route: 'In Purba Medinipur, on the Rupnarayan river',
    short: 'Purba Medinipur headquarters on the Rupnarayan, the ancient port of Tamralipta.',
    nearby: ['Mecheda', 'Panskura', 'Kolaghat', 'Mahishadal', 'Nandakumar', 'Haldia'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal, and we supply Tamluk shops and wholesalers with sealed 200 g packs of Fried Chura made in our own factory.',
    sell:
      'Tamluk is the headquarters of Purba Medinipur and an old town on the Rupnarayan, known in history as the port of Tamralipta. Fried Chura suits the town\'s grocery and sweet shops, stalls near the Bargabhima temple, and stockists who supply Mecheda, Panskura and Nandakumar.',
    season:
      'Durga Puja, Kali Puja and the winter wedding season are the busiest months. The winter tourist rush to the coast also passes through the district.',
    faq: {
      q: 'Can a Tamluk wholesaler cover Panskura and Mecheda?',
      a: 'Yes. Mention the towns you supply when you call, and we will discuss a regular Fried Chura supply for your area.',
    },
    near: ['haldia', 'contai', 'kharagpur', 'howrah'],
  },
  {
    slug: 'haldia',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Haldia, about 280 km away via Kharagpur. Haldia shops, canteens and wholesalers can buy our 200 g packs directly from the manufacturer.',
    sell:
      'Haldia is a port and industrial town, with factory canteens and township markets that buy namkeen steadily. Fried Chura is a lighter option for those canteens and for shops in Mahishadal and Nandigram that a Haldia stockist can reach.',
    season:
      'Vishwakarma Puja in September is a reliable peak for Haldia\'s factories, followed by Durga Puja. The Puja and winter holidays also bring tourists through the district to the coast.',
    faq: {
      q: 'Do you supply Fried Chura to factory canteens in Haldia?',
      a: 'Yes. Tell us how many packs your canteen uses, and our team will discuss a regular supply.',
    },
    near: ['tamluk', 'contai', 'kharagpur', 'medinipur'],
  },
  {
    slug: 'contai',
    district: 'Purba Medinipur',
    region: 'Kolkata & South Bengal',
    route: 'In Purba Medinipur, near the Digha coast',
    short: 'Coastal town in Purba Medinipur, the gateway to Digha and Mandarmani.',
    alt: ['Kanthi'],
    nearby: ['Digha', 'Mandarmani', 'Ramnagar', 'Egra', 'Junput', 'Shankarpur'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal. We supply Contai (Kanthi) shops, wholesalers and the beach towns around it with sealed 200 g packs of Fried Chura from our own factory.',
    sell:
      'Contai is the market town for Digha, Mandarmani and Shankarpur, some of the busiest beach destinations in Bengal. Tourists want light, sealed snacks for the beach and the bus ride home, so Fried Chura suits hotel shops, beach-road stalls and Contai wholesalers who supply them.',
    season:
      'The coast is busiest in the winter months, the Puja holidays and long weekends. Stalls that stock up before these breaks sell the most.',
    faq: {
      q: 'Is the 200 g Fried Chura pack good for beach stalls in Digha?',
      a: 'Yes. It is a sealed, light pack that tourists can carry easily. Call us with your stall or shop location and the quantity you need.',
    },
    near: ['haldia', 'tamluk', 'kharagpur', 'medinipur'],
  },

  // ------------------------------------------------------------ Central & North Bengal
  {
    slug: 'berhampore',
    intro:
      'Kamal Brand is a fried chura manufacturer about 175 km from Berhampore, in Raniganj. Shops and wholesalers in Murshidabad district can buy our 200 g Fried Chura packs directly from the factory.',
    sell:
      'Berhampore is the supply base for Murshidabad district. Fried Chura suits town kirana and sweet shops, stalls serving visitors to the historic sites at Murshidabad and Lalbagh, and stockists who supply Jiaganj, Kandi and Beldanga.',
    season:
      'Eid and Durga Puja are both big seasons for snacks in Murshidabad, and the winter months bring tourists to the old Nawabi sites. The wedding season keeps caterers ordering from November to February.',
    faq: {
      q: 'Can I order Fried Chura for Eid and Puja season in Berhampore?',
      a: 'Yes. Call us a few weeks ahead with the quantity you expect to sell, so we can plan your order in time.',
    },
    near: ['katwa', 'malda', 'krishnanagar', 'suri'],
  },
  {
    slug: 'malda',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Malda (English Bazar), about 260 km north via NH12. Malda wholesalers and shops can buy our 200 g packs straight from the manufacturer.',
    sell:
      'Malda is the gateway to North Bengal, with busy wholesale markets and highway traffic. Fried Chura suits English Bazar kirana shops, highway dhabas and bus-stand stalls, and stockists who supply Old Malda, Kaliachak and Gazole.',
    season:
      'The mango season from May to July brings traders and trucks into the district, which keeps highway stalls busy. Eid, Durga Puja and the Ramkeli mela add further peaks.',
    faq: {
      q: 'Can a Malda distributor also supply Raiganj with Fried Chura?',
      a: 'Yes, many Malda distributors cover towns up the highway. Tell us the area you serve, and we will discuss it with you.',
    },
    near: ['raiganj', 'berhampore', 'siliguri', 'jalpaiguri'],
  },
  {
    slug: 'raiganj',
    district: 'Uttar Dinajpur',
    region: 'Central & North Bengal',
    route: 'North of Malda on the highway to Siliguri',
    short: 'Uttar Dinajpur headquarters, between Malda and Siliguri.',
    nearby: ['Kaliyaganj', 'Itahar', 'Hemtabad', 'Karandighi', 'Islampur', 'Dalkhola'],
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, West Bengal. We supply Raiganj wholesalers and shops in Uttar Dinajpur with sealed 200 g packs of Fried Chura made in our own factory.',
    sell:
      'Raiganj is the headquarters of Uttar Dinajpur and sits on the main highway between Malda and Siliguri. Fried Chura suits town kirana shops, highway stalls and bus-stand vendors, and stockists who supply Kaliyaganj, Itahar and Islampur.',
    season:
      'Durga Puja, Kali Puja and Eid are the strongest weeks, followed by the winter wedding season. Highway traffic keeps travel-snack sales steady through the year.',
    faq: {
      q: 'Do you supply Fried Chura to Raiganj?',
      a: 'Yes. Call +91 99322 59719 with the quantity you need and your location in Raiganj or Uttar Dinajpur, and our team will explain the order terms.',
    },
    near: ['malda', 'siliguri', 'jalpaiguri', 'berhampore'],
  },
  {
    slug: 'siliguri',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Siliguri, about 510 km north via Malda. Siliguri wholesalers can buy our 200 g packs from the manufacturer and supply the hills and the Dooars.',
    sell:
      'Siliguri is where travellers stock up on the way to Darjeeling, Sikkim and the Dooars. The 200 g Fried Chura pack is a light travel snack, so it suits shops near the bus terminus and the railway station, highway stalls, and wholesalers who supply Kurseong and Darjeeling.',
    season:
      'The tourist seasons, roughly March to June and October to December, are the strongest. Durga Puja, Diwali and Chhath fall in the autumn window too.',
    faq: {
      q: 'Can a Siliguri wholesaler supply Fried Chura to Darjeeling and Kurseong?',
      a: 'Yes. Tell us the hill towns and the number of shops you supply, and we will discuss a regular order with you.',
    },
    near: ['jalpaiguri', 'cooch-behar', 'raiganj', 'malda'],
  },
  {
    slug: 'jalpaiguri',
    intro:
      'Kamal Brand is a fried chura manufacturer in Raniganj, about 550 km from Jalpaiguri via Siliguri. Jalpaiguri wholesalers and shops can buy our 200 g Fried Chura packs directly from the factory.',
    sell:
      'Jalpaiguri sits at the edge of the Dooars tea country. Fried Chura suits tea-garden market shops, town kirana shops, and stalls and resorts on the tourist routes to Lataguri, Gorumara and Malbazar.',
    season:
      'The Dooars forests reopen after the monsoon, so tourist demand runs from autumn to early summer. The Jalpesh mela at Shivratri and Durga Puja are the local peaks.',
    faq: {
      q: 'Do you supply Fried Chura to resorts in the Dooars?',
      a: 'Yes. Call us with your resort or shop location and the number of 200 g packs you need, and our team will explain the order terms.',
    },
    near: ['siliguri', 'cooch-behar', 'raiganj', 'malda'],
  },
  {
    slug: 'cooch-behar',
    intro:
      'Kamal Brand makes Fried Chura in Raniganj and supplies Cooch Behar, about 650 km away via Siliguri. Cooch Behar wholesalers and shops can buy our 200 g packs straight from the manufacturer.',
    sell:
      'Cooch Behar is the palace town of North Bengal and a market centre for the district. Fried Chura is a good festival-season line for town shops and for mela stalls, and stockists can supply Dinhata, Tufanganj and Mathabhanga.',
    season:
      'The Rash Mela in November is Cooch Behar\'s biggest event, drawing visitors from across North Bengal and Assam for weeks. The Baradevi Durga Puja comes before it, so October and November are the months to stock deeply.',
    faq: {
      q: 'Can I get Fried Chura stock for Rash Mela in Cooch Behar?',
      a: 'Yes. Call us well before the mela with the quantity you expect to sell, so we can plan your order. Because of the distance, earlier is better.',
    },
    near: ['jalpaiguri', 'siliguri', 'raiganj', 'malda'],
  },
];

export const CHURA_REGIONS = ['Paschim Bardhaman', 'Bardhaman, Birbhum, Bankura & Purulia', 'Kolkata & South Bengal', 'Central & North Bengal'];

export const CHURA_CITIES = raw.map((c) => {
  const base = getCity(c.slug);
  const merged = base
    ? {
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
      }
    : { alt: [], km: null, mixturePath: null, ...c };
  if (!merged.name) merged.name = c.slug.charAt(0).toUpperCase() + c.slug.slice(1);
  return {
    ...merged,
    path: `${CHURA_HUB_PATH}/${c.slug}`,
    displayName: merged.alt.length ? `${merged.name} (${merged.alt[0]})` : merged.name,
    distanceText: merged.km === 0 ? 'Made here, at our factory' : merged.km ? `About ${merged.km} km by road` : 'Supplied from Raniganj',
  };
});

export const getChuraCity = (slug) => CHURA_CITIES.find((c) => c.slug === slug);

export const churaCityFaqs = (city) => [
  {
    q: `Is Kamal Brand a fried chura manufacturer in ${city.name}?`,
    a:
      city.km === 0
        ? `Yes. Kamal Brand makes Fried Chura at its factory in ${city.name}. Shops, wholesalers and distributors here buy directly from the manufacturer.`
        : `Kamal Brand makes Fried Chura at its own factory in Raniganj, West Bengal${city.km ? `, about ${city.km} km from ${city.name}` : ''}, and supplies buyers in ${city.name} directly. You deal with the manufacturer, not a middle layer.`,
  },
  {
    q: `What pack size of Fried Chura can I buy in ${city.name}?`,
    a: `Kamal Brand Fried Chura comes in a sealed 200 g pack. Shops and wholesalers in ${city.name} order it in bulk, by the number of packs. Call +91 99322 59719 for the current wholesale price.`,
  },
  city.faq,
  {
    q: `How do I get a Fried Chura distributorship in ${city.name}?`,
    a: `Apply on our dealership page or call +91 99322 59719. Mention ${city.name} and the towns you cover (for example ${city.nearby.slice(0, 3).join(', ')}), and our team will call you to discuss the area, products and terms.`,
  },
];

export const CHURA_HUB_FAQS = [
  {
    q: 'What is fried chura?',
    a: 'Fried chura is flattened rice (chura, chire or poha) fried until light and crisp. In Bengal it is called chire bhaja, and in other parts of India poha chivda. Kamal Brand mixes it with peanuts, sev, maize chips and curry leaves, with a sweet, tangy and mildly spicy seasoning.',
  },
  {
    q: 'Where is Kamal Brand Fried Chura made?',
    a: 'At our own factory in Raniganj, Paschim Bardhaman district, West Bengal. We are the manufacturer, so wholesale buyers deal with us directly.',
  },
  {
    q: 'What pack size is Kamal Brand Fried Chura?',
    a: 'It comes in a sealed 200 g pack. Wholesale buyers order it by the number of packs.',
  },
  {
    q: 'What is the wholesale price of Fried Chura?',
    a: 'The price depends on the quantity and your location, and it can change with the cost of raw materials. Call +91 99322 59719 or send an enquiry and our team will share the current wholesale price.',
  },
  {
    q: 'Can I order Fried Chura together with other namkeen?',
    a: 'Yes. You can combine Fried Chura with Jhal and Mitha Chanachur, Bhujia, Sev, Gathiya and our other namkeen in one order.',
  },
  {
    q: 'My town is not listed. Can I still buy Fried Chura?',
    a: 'Yes. The cities listed are our main markets, but you can contact us from any town in West Bengal. Tell us your location and the quantity you need.',
  },
];

export const churaEnquiry = (city) => ({
  formType: 'bulk_order',
  heading: city ? `Fried Chura wholesale price for ${city.name}` : 'Fried Chura wholesale price',
  subheading: 'Tell us how many 200 g packs you need and our team will call you back with the price and supply details.',
  message: city
    ? `I am in ${city.name} (${city.district}) and want the wholesale price for Kamal Brand Fried Chura (200 g packs). Quantity: `
    : 'I want the wholesale price for Kamal Brand Fried Chura (200 g packs). My town and quantity: ',
});
