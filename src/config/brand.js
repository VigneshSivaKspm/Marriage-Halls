/**
 * Centralised Brand Configuration for LEO Marriage Halls
 * Frontend-only demonstration venue identity and illustrative details.
 */

export const BRAND_CONFIG = {
  businessName: 'LEO Marriage Halls',
  shortName: 'LEO',
  supportingSubtitle: 'Wedding & Celebration Venues',
  tagline: 'Timeless Celebrations. Treasured Beginnings.',
  industry: 'Marriage Halls, Kalyana Mandapams, Wedding Venues, Banquet Halls & Premium Celebration Spaces',
  creativeDirection: 'THE CELEBRATION PALACE — Heritage, Hospitality & Happily Ever After',
  demonstrationStatus: 'Frontend-only static demonstration website. All venues, capacities, pricing, calendars and contact details are fictional examples.',

  logo: {
    officialUrl: 'https://www.legendaryone.in/logo.png',
    localPath: '/assets/branding/logo.png',
    alt: 'LEO Marriage Halls official brand emblem',
  },

  contact: {
    locationShort: 'Coimbatore, Tamil Nadu',
    locationFull: 'Coimbatore, Tamil Nadu, India',
    addressNote: 'Full venue address to be provided by the client.',
    telephone: '+91 XXXXX XXXXX',
    generalEmail: 'hello@leomarriagehalls.example',
    weddingEmail: 'weddings@leomarriagehalls.example',
    accommodationEmail: 'stay@leomarriagehalls.example',
    venueInfoEmail: 'venue@leomarriagehalls.example',
    officeHours: 'Monday – Sunday: 9:00 AM–7:00 PM',
    officeHoursNote: 'These are fictional enquiry-office hours, not verified venue operating hours or appointment availability.',
    headerNote: 'Illustrative demonstration contact details only',
  },

  navigation: {
    topStripStatement: "Beautiful spaces for life's most meaningful celebrations.",
    mainLinks: [
      { id: 'halls', label: 'Our Halls', href: '#halls', hasDropdown: 'halls' },
      { id: 'experiences', label: 'Wedding Experiences', href: '#traditional-weddings' },
      { id: 'facilities', label: 'Facilities', href: '#facilities', hasDropdown: 'facilities' },
      { id: 'gallery', label: 'Gallery', href: '#gallery' },
      { id: 'packages', label: 'Venue Packages', href: '#rental-packages' },
    ],
    hallsDropdown: [
      { id: 'grand-raj-mahal', label: 'The Grand Raj Mahal', href: '#venue-grand-raj-mahal', meta: '1,200 Seated · Indoor' },
      { id: 'lotus-mahal', label: 'The Lotus Mahal', href: '#venue-lotus-mahal', meta: '650 Seated · Indoor' },
      { id: 'heritage-mandapam', label: 'The Heritage Mandapam', href: '#venue-heritage-mandapam', meta: '350 Seated · Indoor' },
      { id: 'garden-pavilion', label: 'The Garden Pavilion', href: '#venue-garden-pavilion', meta: '150 Seated · Outdoor' },
      { id: 'compare-halls', label: 'Compare Our Halls', href: '#hall-comparison', meta: 'Side-by-Side Guide' },
    ],
    facilitiesDropdown: [
      { id: 'dining', label: 'Dining Facilities', href: '#dining-experience' },
      { id: 'accommodation', label: 'Guest Accommodation', href: '#guest-accommodation' },
      { id: 'preparation', label: 'Bridal and Groom Suites', href: '#preparation-rooms' },
      { id: 'parking', label: 'Parking', href: '#parking-transport' },
      { id: 'kitchen', label: 'Kitchen Facilities', href: '#kitchen-catering' },
      { id: 'accessibility', label: 'Guest Accessibility', href: '#accessibility-comfort' },
      { id: 'technology', label: 'Venue Technology', href: '#venue-technology' },
    ],
  },

  socialPlaceholders: [
    { name: 'Instagram', handle: '@leomarriagehalls.demo', note: 'Demonstration social placeholder' },
    { name: 'Facebook', handle: 'LEO Marriage Halls Demo', note: 'Demonstration social placeholder' },
    { name: 'YouTube', handle: 'LEO Celebration Venues', note: 'Demonstration social placeholder' },
    { name: 'Pinterest', handle: 'LEO Wedding Atelier', note: 'Demonstration social placeholder' },
  ],

  developer: {
    prefix: 'Crafted By',
    name: 'Legendary One',
    url: 'https://www.legendaryone.in/',
  },
};

export default BRAND_CONFIG;
