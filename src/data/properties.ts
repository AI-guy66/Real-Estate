export type PropertyListingType = 'sale' | 'rent';
export type PropertyCategory = 'Apartment' | 'House' | 'Land';

export interface Property {
  id: string;
  title: string;
  purpose: PropertyListingType;
  category: PropertyCategory;
  neighborhood: string;
  locationLabel: string;
  priceKes: number;
  priceSuffix?: string;
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number;
  sizeLabel: string;
  featured?: boolean;
  titleStatus: string;
  shortSummary: string;
  description: string;
  images: string[];
  amenities: string[];
  nearbyLandmarks: string[];
  coordinatesLabel: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
  interestKey: 'Buying' | 'Renting' | 'Selling' | 'Management' | 'Valuation';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  credentials: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  neighborhood: string;
  quote: string;
}

export const BUSINESS_INFO = {
  name: 'Tsavo',
  legalName: 'Tsavo Real Estate Ltd.',
  phoneDisplay: '+254 712 345 678',
  phoneHref: 'tel:+254712345678',
  whatsappNumber: '254712345678',
  email: 'hello@tsavorealty.co.ke',
  address: 'Fedha Road Commercial Arcade, Suite 12, Embakasi, Nairobi',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { days: 'Sunday & Public Holidays', time: 'By Prior Appointment' },
  ],
};

export const EMBK_NEIGHBORHOODS = [
  'Nyayo Estate',
  'Fedha Estate',
  'Tassia',
  'Utawala',
  'Imara Daima',
  'Southfield / Outer Ring',
] as const;

export const PROPERTIES: Property[] = [
  {
    id: 'nyayo-stone-maisonette',
    title: '4-Bedroom Stone Maisonette with DSQ',
    purpose: 'sale',
    category: 'House',
    neighborhood: 'Nyayo Estate',
    locationLabel: 'Nyayo Estate, Embakasi',
    priceKes: 18500000,
    bedrooms: 4,
    bathrooms: 4,
    sizeSqm: 240,
    sizeLabel: '240 sqm',
    featured: true,
    titleStatus: 'Ready Clean Leasehold Title',
    shortSummary: 'Gated court family residence with solar water heating, cabro driveway, and 24-hour manned security.',
    description:
      'Positioned inside a quiet court in Nyayo Estate, this well-maintained 4-bedroom maisonette gives growing families space, privacy, and seamless access to Outer Ring Road and JKIA. Features a sunken lounge, separate dining room, fitted mahogany kitchen, detached servant quarter, and private landscaped garden.',
    images: [
      '/src/assets/images/prop_nyayo_maisonette_1795789467684.jpg',
      '/src/assets/images/prop_fedha_apartment_1795789467730.jpg',
      '/src/assets/images/prop_imara_penthouse_1795789469462.jpg',
    ],
    amenities: [
      '24/7 Gated Security & Patrol',
      'Solar Water Heating Installed',
      'Cabro Driveway (2-Car Parking)',
      'Detached Servant Quarter (DSQ)',
      'Borehole & City Council Water',
      'Private Rear Courtyard Garden',
    ],
    nearbyLandmarks: [
      '4 min drive to North Airport Road',
      '6 min walk to Nyayo Estate Shopping Centre',
      '12 min drive to JKIA Terminal 1',
    ],
    coordinatesLabel: '1.3204° S, 36.9012° E · Nyayo Estate, Embakasi',
  },
  {
    id: 'fedha-balcony-apartment',
    title: '3-Bedroom Master En-Suite Apartment',
    purpose: 'sale',
    category: 'Apartment',
    neighborhood: 'Fedha Estate',
    locationLabel: 'Fedha Estate, Embakasi',
    priceKes: 9800000,
    bedrooms: 3,
    bathrooms: 2,
    sizeSqm: 138,
    sizeLabel: '138 sqm',
    featured: true,
    titleStatus: 'Sectional Title Ready',
    shortSummary: 'Sunlit corner apartment featuring floor-to-ceiling balcony glass, fitted kitchen, and high rental yield.',
    description:
      'Designed for first-time homeowners and long-term investors, this 3-bedroom residence in Fedha Estate maximizes natural daylight and cross-ventilation. The open-plan lounge opens onto a wide balcony overlooking mature trees, paired with an adjacent dining bay and utility laundry area.',
    images: [
      '/src/assets/images/prop_fedha_apartment_1795789467730.jpg',
      '/src/assets/images/prop_southfield_duplex_1795789470430.jpg',
      '/src/assets/images/prop_tassia_studio_1795789468360.jpg',
    ],
    amenities: [
      'Master En-Suite with Walk-In Closet',
      'High-Speed Fibre Internet Ready',
      'Dedicated Shaded Parking Bay',
      'Backup Generator for Common Areas',
      'CCTV & Intercom Access Control',
      'Dedicated Dhobi / Laundry Balcony',
    ],
    nearbyLandmarks: [
      '2 min walk to Fedha Road Transit Stage',
      '5 min drive to Quickmart & Southfield Mall',
      '10 min drive to Nairobi Expressway Exit',
    ],
    coordinatesLabel: '1.3158° S, 36.8936° E · Fedha Estate, Embakasi',
  },
  {
    id: 'tassia-modern-one-bed',
    title: 'Modern 1-Bedroom Balcony Residence',
    purpose: 'rent',
    category: 'Apartment',
    neighborhood: 'Tassia',
    locationLabel: 'Tassia, Embakasi',
    priceKes: 28000,
    priceSuffix: '/ month',
    bedrooms: 1,
    bathrooms: 1,
    sizeSqm: 58,
    sizeLabel: '58 sqm',
    featured: true,
    titleStatus: 'Immediate Occupation',
    shortSummary: 'Clean open-plan starter apartment near transport links, ideal for young professionals and students.',
    description:
      'Located along a quiet tarmac street in Tassia, this bright 1-bedroom apartment offers modern granite kitchen counters, ample wardrobe storage, reliable water supply, and a private balcony. Easy commute to Nairobi CBD, Industrial Area, and JKIA.',
    images: [
      '/src/assets/images/prop_tassia_studio_1795789468360.jpg',
      '/src/assets/images/prop_southfield_duplex_1795789470430.jpg',
      '/src/assets/images/prop_fedha_apartment_1795789467730.jpg',
    ],
    amenities: [
      'Granite Kitchen Countertops',
      'Prepaid Token Electricity Meter',
      '24/7 Borehole Water Supply',
      'Controlled Keycard Gate Access',
      'High-Speed Fibre Ready',
      'Rooftop Clothes Drying Terrace',
    ],
    nearbyLandmarks: [
      '3 min walk to Outering Road Matatu Stage',
      '6 min drive to Eastgate Shopping Centre',
      '15 min to Industrial Area',
    ],
    coordinatesLabel: '1.3102° S, 36.8981° E · Tassia, Embakasi',
  },
  {
    id: 'utawala-family-bungalow',
    title: '4-Bedroom Contemporary Family Bungalow',
    purpose: 'sale',
    category: 'House',
    neighborhood: 'Utawala',
    locationLabel: 'Utawala, Embakasi East',
    priceKes: 14200000,
    bedrooms: 4,
    bathrooms: 3,
    sizeSqm: 210,
    sizeLabel: '210 sqm (on 50×100)',
    featured: false,
    titleStatus: 'Freehold Title Deed Ready',
    shortSummary: 'Newly built single-level bungalow on a 50×100 plot with manicured lawn, perimeter wall, and covered porch.',
    description:
      'Set on a full eighth-acre plot in a developed residential court in Utawala, this single-story bungalow blends stone cladding with warm timber accents. Ideal for families seeking step-free living, generous outdoor lawn space for children, and secure perimeter electric fencing.',
    images: [
      '/src/assets/images/prop_utawala_villa_1795789469995.jpg',
      '/src/assets/images/prop_nyayo_maisonette_1795789467684.jpg',
      '/src/assets/images/prop_fedha_apartment_1795789467730.jpg',
    ],
    amenities: [
      'Sitting on Full 50×100 Freehold Plot',
      'Stone Perimeter Wall & Electric Fence',
      'Covered Front Entertainment Verandah',
      '10,000L Underground Water Storage',
      'Automated Sliding Steel Gate',
      '3 En-Suite Bedrooms + Guest Cloakroom',
    ],
    nearbyLandmarks: [
      '5 min drive to Eastern Bypass',
      '7 min drive to Mihang’o & Githunguri Schools',
      '14 min drive to JKIA Cargo Terminal',
    ],
    coordinatesLabel: '1.2845° S, 36.9614° E · Utawala, Embakasi East',
  },
  {
    id: 'imara-skyline-two-bed',
    title: '2-Bedroom Executive Lounge Apartment',
    purpose: 'rent',
    category: 'Apartment',
    neighborhood: 'Imara Daima',
    locationLabel: 'Imara Daima, Embakasi',
    priceKes: 48000,
    priceSuffix: '/ month',
    bedrooms: 2,
    bathrooms: 2,
    sizeSqm: 105,
    sizeLabel: '105 sqm',
    featured: false,
    titleStatus: 'Available 1st Next Month',
    shortSummary: 'Upper-floor apartment with sunset views, engineered wood finishes, and quick access to Mombasa Road.',
    description:
      'Just minutes from Mombasa Road and the Imara Daima rail station, this spacious 2-bedroom en-suite apartment features recessed ceiling lighting, sleek fitted wardrobes, and a spacious balcony overlooking the Nairobi skyline.',
    images: [
      '/src/assets/images/prop_imara_penthouse_1795789469462.jpg',
      '/src/assets/images/prop_fedha_apartment_1795789467730.jpg',
      '/src/assets/images/prop_southfield_duplex_1795789470430.jpg',
    ],
    amenities: [
      'Both Bedrooms En-Suite',
      'High-Speed Passenger Lift',
      '2 Dedicated Basement Parking Bays',
      'Full Backup Generator',
      'Residents’ Gym & Rooftop Lounge',
      '24-Hour Manned Security & CCTV',
    ],
    nearbyLandmarks: [
      '4 min drive to Mombasa Road / Expressway',
      '5 min walk to Imara Daima Commuter Station',
      '8 min drive to Nextgen & Gateway Mall',
    ],
    coordinatesLabel: '1.3249° S, 36.8794° E · Imara Daima, Embakasi',
  },
  {
    id: 'utawala-surveyed-plot',
    title: 'Prime 50×100 Surveyed Residential Plot',
    purpose: 'sale',
    category: 'Land',
    neighborhood: 'Utawala',
    locationLabel: 'Utawala (Githunguri Rd), Embakasi',
    priceKes: 3600000,
    bedrooms: 0,
    bathrooms: 0,
    sizeSqm: 465,
    sizeLabel: '1/8 Acre (50×100 ft)',
    featured: false,
    titleStatus: 'Individual Freehold Title',
    shortSummary: 'Level red-soil corner plot with concrete beacons, water & power on site, ready for immediate build.',
    description:
      'An exceptional residential land opportunity off Githunguri Road in Utawala. This flat, well-drained red-soil eighth-acre parcel sits within an established neighborhood of modern family homes, complete with murramed all-weather access, KPLC pole on site, and verified survey beacons.',
    images: [
      '/src/assets/images/prop_utawala_land_1795789470264.jpg',
      '/src/assets/images/prop_utawala_villa_1795789469995.jpg',
      '/src/assets/images/prop_nyayo_maisonette_1795789467684.jpg',
    ],
    amenities: [
      'Individual Freehold Title Deed Verified',
      'Level Red Soil (Low Foundation Cost)',
      'Concrete Survey Beacons in Place',
      'Water & 3-Phase Electricity Adjacent',
      'All-Weather Graded Access Road',
      'Controlled Residential Zoning',
    ],
    nearbyLandmarks: [
      '400m off tarmac Githunguri Road',
      '6 min drive to Eastern Bypass',
      'Surrounded by occupied family homes',
    ],
    coordinatesLabel: '1.2791° S, 36.9688° E · Utawala, Embakasi',
  },
  {
    id: 'southfield-two-bed-sale',
    title: '2-Bedroom Investment Apartment near Outer Ring',
    purpose: 'sale',
    category: 'Apartment',
    neighborhood: 'Southfield / Outer Ring',
    locationLabel: 'Southfield, Embakasi',
    priceKes: 7400000,
    bedrooms: 2,
    bathrooms: 2,
    sizeSqm: 96,
    sizeLabel: '96 sqm',
    featured: false,
    titleStatus: 'Ready Title & Occupation Certificate',
    shortSummary: 'High-demand rental yield unit steps from Outer Ring Road, ideal for investors and young families.',
    description:
      'Positioned right near Southfield Mall and Outer Ring Road, this contemporary 2-bedroom residence delivers consistent 7.8% annual rental yields for buy-to-let investors and effortless commuting for resident owners. Features shaded ground parking and landscaped courtyard gardens.',
    images: [
      '/src/assets/images/prop_southfield_duplex_1795789470430.jpg',
      '/src/assets/images/prop_tassia_studio_1795789468360.jpg',
      '/src/assets/images/prop_fedha_apartment_1795789467730.jpg',
    ],
    amenities: [
      'Expected Rental Yield ~KES 42,000/mo',
      'Shaded Ground-Floor Parking Bay',
      'Landscaped Courtyard & Kids Play Area',
      'Borehole + Elevated Reserve Tanks',
      '24/7 Security Gatehouse',
      'Separate Guest Bathroom',
    ],
    nearbyLandmarks: [
      '2 min walk to Southfield Mall',
      '1 min access to Outer Ring Road',
      '10 min drive to JKIA & Mombasa Road',
    ],
    coordinatesLabel: '1.3182° S, 36.8891° E · Southfield, Embakasi',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Property Sales & Acquisition',
    audience: 'First-time buyers, families & diaspora investors',
    description:
      'Guided residential purchases across Embakasi from initial viewing and legal title search through mortgage coordination and final transfer.',
    deliverables: [
      'Official Lands Registry title verification',
      'Bank & SACCO mortgage valuation liaison',
      'Transparent sale agreement coordination',
    ],
    interestKey: 'Buying',
  },
  {
    number: '02',
    title: 'Rentals & Tenant Placement',
    audience: 'Students, young professionals & relocating families',
    description:
      'Fast matching to verified apartments, studios, and maisonettes near transport corridors, universities, and JKIA with clear lease terms.',
    deliverables: [
      'Same-week accompanied physical viewings',
      'Fair, documented tenancy agreements',
      'Zero hidden agent viewing surprises',
    ],
    interestKey: 'Renting',
  },
  {
    number: '03',
    title: 'Full Property Management',
    audience: 'Individual landlords & multi-unit apartment owners',
    description:
      'Reliable monthly rent collection, vetted tenant onboarding, preventative maintenance, and clear monthly owner statements.',
    deliverables: [
      'Tenant screening & deposit administration',
      'On-time rent disbursement & arrears follow-up',
      'Vetted artisan repairs with photo sign-off',
    ],
    interestKey: 'Management',
  },
  {
    number: '04',
    title: 'Verified Land & Plot Sales',
    audience: 'Self-builders & long-term land investors',
    description:
      'Freehold 50×100 and quarter-acre plots in Utawala and eastern Nairobi with confirmed survey beacons and clean history.',
    deliverables: [
      'On-site beacon & boundary confirmation',
      'Ardhisasa & registry green-card checks',
      'County rates & clearance verification',
    ],
    interestKey: 'Buying',
  },
  {
    number: '05',
    title: 'Property Valuation & Advisory',
    audience: 'Sellers, estate planners & financing applicants',
    description:
      'Data-backed market appraisals reflecting real Embakasi neighborhood comparables so you price right, sell faster, or refinance confidently.',
    deliverables: [
      'Comparative Embakasi neighborhood report',
      'Rental yield & renovation ROI assessment',
      'Pre-listing pricing & staging guidance',
    ],
    interestKey: 'Valuation',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'david-kamau',
    name: 'David Kamau',
    role: 'Managing Director & Principal Agent',
    credentials: '12+ Years · Embakasi & Nairobi East',
    bio: 'David founded Tsavo to bring transparent title verification and calm, client-first guidance to families and investors buying along the Outer Ring and Mombasa Road corridors.',
    image: '/src/assets/images/team_director_male_1795789471466.jpg',
  },
  {
    id: 'faith-wanjiku',
    name: 'Faith Wanjiku',
    role: 'Senior Property & Leasing Advisor',
    credentials: 'EARB Registered · Residential Specialist',
    bio: 'Faith oversees residential sales and rapid rental placements in Nyayo, Fedha, Tassia, and Imara Daima, helping first-time buyers and young professionals settle seamlessly.',
    image: '/src/assets/images/team_agent_female_1795789471706.jpg',
  },
  {
    id: 'brian-ochieng',
    name: 'Brian Ochieng',
    role: 'Licensed Valuer & Portfolio Manager',
    credentials: 'ISK Member · Asset & Land Advisory',
    bio: 'Brian leads land due diligence, market valuations, and landlord portfolio management, ensuring steady occupancy and zero maintenance headaches for property owners.',
    image: '/src/assets/images/team_valuer_male_1795789566812.jpg',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Mercy Njeri & Peter Mutua',
    role: 'First-Time Homebuyers',
    neighborhood: 'Purchased 3-Bed in Fedha Estate',
    quote:
      'We spent four months viewing overpriced apartments before meeting Faith at Tsavo. Within two weeks she verified the sectional title, connected us with our bank valuer, and we closed KES 400,000 below asking.',
  },
  {
    id: 't2',
    name: 'Samuel Kiprop',
    role: 'Apartment Owner (16 Units)',
    neighborhood: 'Managed Portfolio in Tassia',
    quote:
      'Before Tsavo took over management, rent collection dragged past the 15th every month. Now occupancy stays above 96%, repairs are documented upfront, and owner statements land on the 5th without fail.',
  },
  {
    id: 't3',
    name: 'Grace Achieng',
    role: 'Aviation Operations Specialist at JKIA',
    neighborhood: 'Rented 2-Bed in Imara Daima',
    quote:
      'I needed a safe, quiet apartment within 15 minutes of JKIA. Tsavo arranged three honest viewings on a Saturday morning and had my lease and keys ready by Monday afternoon.',
  },
];

export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`;
}

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
