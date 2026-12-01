import { business } from '../content/business.ts';
import { absoluteAssetUrl, absoluteUrl } from './paths.ts';

/** HairSalon schema.org structured data derived directly from content/business.ts. */
export function businessStructuredData() {
  const { address } = business;
  const url = absoluteUrl('/');
  const image = absoluteAssetUrl('/og.png');
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: business.name,
    description: business.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    priceRange: business.priceRange,
    ...(address ? { address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetLine,
      addressLocality: address.locality,
      ...(address.region ? { addressRegion: address.region } : {}),
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.country,
    } } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(url ? { url } : {}),
    ...(image ? { image } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
