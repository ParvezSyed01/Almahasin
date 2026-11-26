// One place for company details and navigation.
// Change text here and it updates in the Header, Footer, pages and forms.

export const SITE = {
  name: 'Al Mahasin LLC',
  shortName: 'Al Mahasin',
  tagline: 'The Art of Excellence',
  slogan: 'One trusted partner · UAE & India',
  certification: 'UAE | India',
  phone: '+971 56 801 4032',
  phoneHref: 'tel:+971568014032',
  secondaryPhone: '+971 56 261 6216',
  secondaryPhoneHref: 'tel:+971562616216',
  whatsapp: '+91 7977 577 674',
  whatsappHref: 'https://wa.me/917977577674',
  // Digits only, used to build wa.me links in forms and the floating WhatsApp button
  uaeWhatsapp: '971562616216',
  indiaWhatsapp: '917977577674',
  email: 'info@almahasinllc.com',
  website: 'https://www.almahasinllc.com',
  websiteLabel: 'almahasinllc.com',
  uaeAddress: ['UAE office', 'Jambo Building 3/310, Sharaf DG Metro Exit 2, Dubai'],
  indiaAddress: ['India office', 'Hire Bay & Education Pvt. Limited, Mumbai, India'],
  address: ['Jambo Building 3/310, Sharaf DG Metro Exit 2, Dubai', 'Hire Bay & Education Pvt. Limited, Mumbai, India'],
};

// Main navigation. Each item is a real page (route), not a scroll section.
export const NAV_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'About Us', to: '/about' },
  { name: 'PRO Services', to: '/pro-services' },
  { name: 'HR Services', to: '/hr-services' },
  { name: 'Study Abroad', to: '/study-abroad' },
  { name: 'B2B', to: '/b2b' },
  { name: 'Contact', to: '/contact' },
];

export function waLink(number, text) {
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
