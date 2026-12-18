// "Chanachur manufacturer" page: Kamal Brand's two chanachur lines (Jhal and Mitha).
// Product facts (taste, pack sizes, ingredients) come from products.js, which follows the
// official catalogue. Prices, minimum orders and delivery times are not stated: buyers are
// asked to call for the current rate.

import { getProduct } from './products';
import { BUSINESS } from './site';

export const CHANACHUR_PATH = '/chanachur-manufacturer';

export const JHAL = getProduct('jhal-chanachur');
export const MITHA = getProduct('mitha-chanachur');

export const CHANACHUR_FAQS = [
  {
    q: 'What is chanachur?',
    a: 'Chanachur is the crunchy namkeen mixture that Bengal eats with tea. It is made from besan (gram flour) sev, maize chips and peanuts, seasoned with spices and fried in edible oil. In West Bengal it is also simply called "mixture".',
  },
  {
    q: 'What is the difference between Jhal Chanachur and Mitha Chanachur?',
    a: 'Both use the same crunchy base of chana besan, maize chips and peanuts. Jhal Chanachur is spicy, with a bold house spice blend. Mitha Chanachur has a light sweet coating balanced with mild spices, so it suits children, elders and anyone who prefers less heat.',
  },
  {
    q: 'What pack sizes does Kamal Brand chanachur come in?',
    a: `Both Jhal Chanachur and Mitha Chanachur come in ${JHAL.sizesText} packs. Wholesale buyers order them by the number of packs, and can mix both sizes and both tastes in one order.`,
  },
  {
    q: 'What is the wholesale price of chanachur?',
    a: `The wholesale price depends on the pack size, the quantity and your delivery location. We do not publish a fixed rate, so call ${BUSINESS.phones[0].display} or send an enquiry and our team will share the current price for your order.`,
  },
  {
    q: 'Where is Kamal Brand chanachur made?',
    a: `At our own factory in ${BUSINESS.address.locality}, ${BUSINESS.address.district} district, West Bengal. We are the manufacturer, so shops, wholesalers and distributors buy directly from us.`,
  },
  {
    q: 'Can I order chanachur together with other namkeen?',
    a: 'Yes. You can add Bhujia, Sev, Papdi and Phool Gathiya, Chana Dal, Fried Chura, Salted Badam and Masala Matar to the same order as your chanachur.',
  },
  {
    q: 'Do you make chanachur for other brands?',
    a: 'Yes. Through our contract manufacturing service we can make chanachur mixture for your brand. Share the product, quantity, pack size and timeline on the Contract Manufacturing page and our team will confirm what is possible.',
  },
];

export const chanachurEnquiry = (product) => ({
  formType: 'bulk_order',
  heading: product ? `${product.name} wholesale price` : 'Chanachur wholesale price',
  subheading: 'Tell us the pack size, quantity and your town. Our team will call you back with the price and supply details.',
  message: product
    ? `I want the wholesale price for Kamal Brand ${product.name}. Pack size (${product.sizesText}), quantity and my town: `
    : `I want the wholesale price for Kamal Brand chanachur (Jhal / Mitha, ${JHAL.sizesText}). Quantity and my town: `,
});
