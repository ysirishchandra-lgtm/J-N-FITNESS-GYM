const RAW_WHATSAPP_NUMBER = '917993973636';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello JN FIT&GYM, I would like to know more about your gym facilities, membership fees and available timings. Could you please share the details?';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${RAW_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hello JN FIT&GYM, I am interested in ${serviceName}. Could you please share the available timings and fees?`;
  return buildWhatsAppUrl(message);
}

export const BUSINESS_INFO = {
  brandName: 'JN FIT&GYM',
  brandWordmarkParts: {
    primary: 'JN FIT',
    accent: '&',
    secondary: 'GYM',
  },
  category: 'Gym and Fitness Centre',
  localityTag: 'SECUNDERABAD',
  address: {
    building: 'Sri Gayatri Associates, Dolphin Square Building',
    street: '12-11-250/1, Namalagundu, Padmarao Nagar',
    cityStatePin: 'Secunderabad, Telangana 500061, India',
    shortAddress:
      'Sri Gayatri Associates, Dolphin Square Building, 12-11-250/1, Namalagundu, Padmarao Nagar, Secunderabad, Telangana 500061',
    fullFormattedLines: [
      'Sri Gayatri Associates,',
      'Dolphin Square Building,',
      '12-11-250/1, Namalagundu,',
      'Padmarao Nagar, Secunderabad,',
      'Telangana 500061, India.',
    ],
  },
  contact: {
    phoneDisplay: '+91 79939 73636',
    telHref: 'tel:+917993973636',
    whatsappBaseUrl: `https://wa.me/${RAW_WHATSAPP_NUMBER}`,
    whatsappDefaultUrl: buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=JN+FIT%26GYM+Namalagundu+Padmarao+Nagar+Secunderabad',
  },
  hours: {
    listedClosingTime: '10:30 PM',
    availabilityNote:
      'Listed closing time: 10:30 PM. Complete weekly timings are unavailable — contact us via Call or WhatsApp for session schedules.',
  },
  highlights: {
    googleRating: 4.9,
    googleRatingMax: 5,
    googleReviewsCount: 13,
    servicesCount: 17,
    snapshotNote: 'Supplied Google rating & review snapshot',
  },
} as const;
