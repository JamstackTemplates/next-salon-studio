import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline = "The cut is the cover story.";
export const introduction = "Precision cutting, lived-in colour and occasion hair in Seven Dials, priced by the stylist you choose.";
export const publicEmail = "hello@atelierblush.co.uk";
export const publicPhone: string = "020 7946 0381";
export const studioAddress: string = "19 Earlham Street\nFirst floor\nSeven Dials\nLondon\nEngland\nWC2H 9LL\nGB";
export const openingSchedule = "Tu 10:00–19:00; We-Th 10:00–20:00; Fr 09:00–18:00; Sa 09:00–17:00; Su 11:00–16:00";
export const directions: string = "Thirty seconds from the Seven Dials sundial pillar; Covent Garden and Leicester Square stations are both a five-minute walk.";
export const accessibility: string = "First-floor studio reached by stairs; ground-floor appointments can be arranged at our sister room on request; please mention it in your enquiry.";

const showSevenDialsMap: boolean = true;
const galleryLabel: string = "Sample gallery studio";
const [street = '', unit = '', area = '', locality = '', region = '', postalCode = '', country = ''] = studioAddress.split('\n');
const streetLine = [unit, street].filter(Boolean).join(', ');
const townLine = [locality, region, postalCode].filter(Boolean).join(' ');
const place = [area, locality].filter(Boolean).join(', ');
const masthead = /^(.+?)\s+(Hair Studio|Hair Salon|Salon|Studio)$/i.exec(config.name);

export const business = {
  name: config.name,
  description: config.description,
  masthead: masthead?.[1] ?? config.name,
  mastheadSub: masthead?.[2] ?? '',
  issue: {
    number: 'No. 26',
    season: 'Autumn/Winter',
    shortSeason: 'AW26',
  },
  email: publicEmail,
  phone: publicPhone,
  phoneHref: publicPhone ? 'tel:' + publicPhone.replace(/[^\d+]/g, '') : '',
  priceRange: '££–£££',
  address: street ? {
    streetLine, locality, region, postalCode, country, place,
    localityLabel: area || locality,
    townLine: [area, townLine].filter(Boolean).join(', '),
    formatted: [streetLine, area, townLine].filter(Boolean).join(', '),
    mapQuery: [street, area, townLine, country].filter(Boolean).join(', '),
  } : null,
  directions,
  accessibility,
  showSevenDialsMap,
  galleryLabel,
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    title: 'Request an appointment',
    introduction:
      "Tell us what you'd like and when you're free. We'll reply within one working day to suggest a time. Your appointment is confirmed only when we reply.",
    usefulToInclude: [
      'the service or lookbook look you have in mind',
      'your preferred stylist or level, if any',
      'two or three days and times that suit you',
      'your current hair: length, and any colour or lightener in the last year',
      "whether you'd like a skin allergy alert test arranged first (needed for any colour service)",
    ],
  },
};

export type Business = typeof business;
