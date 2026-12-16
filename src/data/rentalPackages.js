/**
 * Canonical Venue Rental Package Data (8 fictional package concepts)
 * Single source of truth for all displayed rental fees and durations.
 */

export const RENTAL_PRICING_DISCLAIMER =
  'All displayed venue rental prices, durations, furniture arrangements and service inclusions are fictional demonstration examples. Catering, decoration, accommodation, electricity usage, audio-visual equipment, photography, entertainment, external vendor services, additional hours, applicable taxes and other charges are not automatically included. Actual rental terms must be confirmed with a real marriage hall provider.';

export const RENTAL_PACKAGES = [
  {
    id: 'pkg-raj-half',
    venueId: 'grand-raj-mahal',
    durationType: 'short',
    title: 'Grand Raj Mahal Half-Day',
    shortLabel: 'Short Celebration',
    durationLabel: 'Up to 6 hours',
    baseRentalFee: 160000,
    currency: 'INR',
    inclusions: [
      'Main hall use concept',
      'Dedicated preparation room concepts',
      'Dining hall access concept',
      'Basic venue furniture concept',
    ],
    exclusions: [
      'Catering, food service and kitchen consumables',
      'Stage decoration, floral styling and theme lighting',
      'Guest accommodation rooms (32 shared complex rooms)',
      'Electricity usage, audio-visual production, photography and applicable taxes',
    ],
  },
  {
    id: 'pkg-raj-full',
    venueId: 'grand-raj-mahal',
    durationType: 'full',
    title: 'Grand Raj Mahal Full-Day',
    shortLabel: 'Full-Day Celebration',
    durationLabel: 'Up to 12 hours',
    baseRentalFee: 275000,
    currency: 'INR',
    inclusions: [
      'Main marriage hall concept',
      'Dedicated preparation room concepts',
      'Dining hall access concept',
      'Basic venue furniture concept',
      'General venue coordination awareness',
    ],
    exclusions: [
      'Catering, food service and kitchen consumables',
      'Stage decoration, floral styling and theme lighting',
      'Guest accommodation rooms (32 shared complex rooms)',
      'Electricity usage, audio-visual production, photography and applicable taxes',
    ],
  },
  {
    id: 'pkg-lotus-half',
    venueId: 'lotus-mahal',
    durationType: 'short',
    title: 'Lotus Mahal Half-Day',
    shortLabel: 'Short Celebration',
    durationLabel: 'Up to 6 hours',
    baseRentalFee: 95000,
    currency: 'INR',
    inclusions: [
      'Main hall concept',
      'Preparation room concepts',
      'Dining environment access concept',
      'Basic venue furniture concept',
    ],
    exclusions: [
      'Catering, food service and kitchen consumables',
      'Stage decoration, floral styling and theme lighting',
      'Guest accommodation rooms and extra hours',
      'Electricity usage, audio-visual equipment and applicable taxes',
    ],
  },
  {
    id: 'pkg-lotus-full',
    venueId: 'lotus-mahal',
    durationType: 'full',
    title: 'Lotus Mahal Full-Day',
    shortLabel: 'Full-Day Celebration',
    durationLabel: 'Up to 12 hours',
    baseRentalFee: 165000,
    currency: 'INR',
    inclusions: [
      'Main hall use concept',
      'Dedicated preparation room concepts',
      'Dining hall access concept',
      'Basic venue furniture concept',
      'General venue coordination awareness',
    ],
    exclusions: [
      'Catering, food service and kitchen consumables',
      'Stage decoration, floral styling and theme lighting',
      'Guest accommodation rooms and extra hours',
      'Electricity usage, audio-visual equipment and applicable taxes',
    ],
  },
  {
    id: 'pkg-heritage-half',
    venueId: 'heritage-mandapam',
    durationType: 'short',
    title: 'Heritage Mandapam Half-Day',
    shortLabel: 'Short Celebration',
    durationLabel: 'Up to 6 hours',
    baseRentalFee: 55000,
    currency: 'INR',
    inclusions: [
      'Traditional hall concept',
      'Preparation room concepts',
      'Dining environment access concept',
      'Basic ceremonial furniture concept',
    ],
    exclusions: [
      'Catering, traditional feast service and kitchen consumables',
      'Mandapam floral decoration and brass ritual items',
      'Guest accommodation rooms and external vendor fees',
      'Electricity usage, sound systems and applicable taxes',
    ],
  },
  {
    id: 'pkg-heritage-full',
    venueId: 'heritage-mandapam',
    durationType: 'full',
    title: 'Heritage Mandapam Full-Day',
    shortLabel: 'Full-Day Celebration',
    durationLabel: 'Up to 12 hours',
    baseRentalFee: 95000,
    currency: 'INR',
    inclusions: [
      'Traditional marriage hall concept',
      'Preparation room concepts',
      'Dining hall access concept',
      'Basic venue furniture concept',
      'General venue coordination awareness',
    ],
    exclusions: [
      'Catering, traditional feast service and kitchen consumables',
      'Mandapam floral decoration and brass ritual items',
      'Guest accommodation rooms and external vendor fees',
      'Electricity usage, sound systems and applicable taxes',
    ],
  },
  {
    id: 'pkg-garden-short',
    venueId: 'garden-pavilion',
    durationType: 'short',
    title: 'Garden Pavilion Celebration',
    shortLabel: 'Short Celebration',
    durationLabel: 'Up to 5 hours',
    baseRentalFee: 45000,
    currency: 'INR',
    inclusions: [
      'Garden celebration environment',
      'Shared preparation room concept',
      'Basic outdoor furniture inspiration',
      'General venue coordination awareness',
    ],
    exclusions: [
      'Catering, outdoor dining setups and bar/beverage service',
      'Garden floral arches, canopies and weather contingency marquees',
      'Guest accommodation rooms and outdoor lighting rigs',
      'Additional hours, audio-visual production and applicable taxes',
    ],
  },
  {
    id: 'pkg-garden-full',
    venueId: 'garden-pavilion',
    durationType: 'full',
    title: 'Garden Pavilion Full-Day',
    shortLabel: 'Full-Day Celebration',
    durationLabel: 'Up to 12 hours',
    baseRentalFee: 75000,
    currency: 'INR',
    inclusions: [
      'Garden venue environment',
      'Shared preparation room concept',
      'Basic outdoor furniture inspiration',
      'General venue coordination awareness',
      'Illustrative outdoor hospitality space',
    ],
    exclusions: [
      'Catering, outdoor dining setups and beverage service',
      'Garden floral arches, canopies and weather contingency marquees',
      'Guest accommodation rooms and outdoor lighting rigs',
      'Additional hours, audio-visual production and applicable taxes',
    ],
  },
];

export function getPackageByVenueAndDuration(venueId, durationType) {
  return RENTAL_PACKAGES.find(
    (pkg) => pkg.venueId === venueId && pkg.durationType === durationType
  );
}

export function getFullDayPackageForVenue(venueId) {
  return RENTAL_PACKAGES.find(
    (pkg) => pkg.venueId === venueId && pkg.durationType === 'full'
  );
}
