export interface LocationData {
  id: string;
  name: string;
  city: string;
  address: string;
  phone1: string;
  phone2: string;
  email: string;
  mapImage: string;
  heroImages: { url: string; title: string; subtitle: string }[];
  rooms: { id: number; name: string; type: string; price: string; image: string; description: string; amenities: string[] }[];
  galleryImages: { id: number; url: string; title: string; span: string }[];
  description?: string;
  facilities?: { name: string; iconName?: string }[];
  rulesAndPolicies?: string[];
  depositInfo?: string;
  documentsRequired?: string[];
  propertyType?: string;
  capacity?: string;
  mapUrl?: string; // Link to Google Maps
}

export const locations: Record<string, LocationData> = {
  'gandhinagar': {
    id: 'gandhinagar',
    name: 'Sector 6-A Bungalow',
    city: 'Gandhinagar',
    address: 'Bungalow No 489/2, Sector 6-A, Opp Swaminaryan Temple, Gandhinagar-382007',
    phone1: '+91 99139 22255',
    phone2: '+91 99139 22255',
    email: 'rkintgnr@gmail.com',
    propertyType: '5 BHK Bungalow',
    capacity: '11 People',
    description: 'A fully furnished apartment functioning as a PG, specially tailored to offer maximum comfort with necessary amenities, in a prime location opposite the Swaminarayan Temple.',
    mapImage: "https://iili.io/BZ3HA3g.jpg",
    mapUrl: "https://maps.app.goo.gl/JL5VmksarZRgKcFA6",
    heroImages: [
      { url: 'https://iili.io/BZ3HA3g.jpg', title: 'Modern Living', subtitle: 'Experience the comfort of home.' },
      { url: 'https://iili.io/BZ3JFVI.jpg', title: 'Premium Interiors', subtitle: 'Fully furnished with modern amenities.' },
      { url: 'https://iili.io/BZ3Jhf1.jpg', title: 'Prime Location', subtitle: 'Deep in the heart of Gandhinagar.' }
    ],
    rooms: [
      {
        id: 1,
        name: '3 Sharing Non AC Room',
        type: 'Triple Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZz5TPa.jpg',
        description: 'Budget-friendly 3-sharing room, fully furnished. Includes all utility costs.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      },
      {
        id: 2,
        name: '2 Sharing Room (Non AC) - Standard',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZzK4ft.jpg',
        description: 'Comfortable double sharing room with standard access to washrooms.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      },
      {
        id: 3,
        name: '2 Sharing Room (Non AC) - Value',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZzfZ3F.jpg',
        description: 'Located on the 2nd floor with washroom access on the 1st floor.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      }
    ],
    facilities: [
      { name: 'Bed & Mattress', iconName: 'bed' },
      { name: 'Cupboard with Locker', iconName: 'lock' },
      { name: 'Working Table & Chair', iconName: 'monitor' },
      { name: 'RO Water', iconName: 'droplet' },
      { name: 'Fridge', iconName: 'refrigerator' },
      { name: 'Washing Machine', iconName: 'wind' },
      { name: 'Gas Stove with Pipeline', iconName: 'flame' },
      { name: 'Kitchen (Self Prep)', iconName: 'coffee' },
      { name: 'Geyser', iconName: 'thermometer' },
      { name: 'Unlimited Jio Fiber Wifi', iconName: 'wifi' },
      { name: 'Daily Cleaning', iconName: 'sparkles' },
      { name: 'Free Parking', iconName: 'car' },
      { name: 'Electricity Included', iconName: 'zap' }
    ],
    rulesAndPolicies: [
      'As per Gujarat Tenant Act, Tenant agreement and police verification is Mandatory.',
      'Tenant registration charge Rs 1000 which will be half borne by Tenant and half borne by owner.',
      'Smoking, Drinking, and Non-Veg food are strictly not permitted.',
      'Opposite Gender and Friends will not be permitted on premises.',
      'Bring or Prepare your own Food. We do not serve Food and do not charge for the same.'
    ],
    depositInfo: '1 Month Rent Refundable Deposit. A 30 days notice period is mandatory to get the full refund of the deposit.',
    documentsRequired: ['AADHAR Card', 'PAN Card', 'Voter ID', 'College or Office ID Card'],
    galleryImages: [
      { id: 1, url: 'https://iili.io/BZ3HA3g.jpg', title: 'Main View', span: 'col-span-1 row-span-1' },
      { id: 2, url: 'https://iili.io/BZ3JFVI.jpg', title: 'Living Space', span: 'col-span-1 row-span-1' },
      { id: 3, url: 'https://iili.io/BZ3Jhf1.jpg', title: 'Interior', span: 'col-span-1 row-span-1' },
      { id: 4, url: 'https://iili.io/BZ3d919.jpg', title: 'Room View', span: 'col-span-1 row-span-1' },
      { id: 5, url: 'https://iili.io/BZ3dsEP.jpg', title: 'Kitchen area', span: 'col-span-1 row-span-1' },
      { id: 6, url: 'https://iili.io/BZ3dMkG.jpg', title: 'Dining', span: 'col-span-1 row-span-1' },
      { id: 7, url: 'https://iili.io/BZ2yHAl.jpg', title: 'External View', span: 'col-span-1 row-span-1' },
      { id: 8, url: 'https://iili.io/BZ396QI.jpg', title: 'Common Area', span: 'col-span-1 row-span-1' },
      { id: 9, url: 'https://iili.io/BZ39Mkx.jpg', title: 'Aesthetic Corner', span: 'col-span-1 row-span-1' },
      { id: 10, url: 'https://iili.io/BZ32Kan.jpg', title: 'Balcony', span: 'col-span-1 row-span-1' }
    ]
  },
  'koba': {
    id: 'koba',
    name: 'Akshar Park: Koba',
    city: 'Gandhinagar',
    address: 'Flat No 104, Akshar Park Co Op Society, Beside Bansari Elegance, Near Kamalam BJP Main office Gandhinagar-Ahmedabad Main Service Road, Koba, Gandhinagar-382421',
    phone1: '+91 99139 22255',
    phone2: '+91 99139 22255',
    email: 'rkintgnr@gmail.com',
    propertyType: '4 BHK Flat',
    capacity: '8-9 People',
    description: 'A fully furnished 4 BHK apartment functioning as a comfortable PG with premium amenities including AC options, located near the main Gandhinagar-Ahmedabad service road.',
    mapImage: "https://iili.io/BZ32OtR.jpg",
    mapUrl: "https://maps.app.goo.gl/6Lq82sAPLWKKGcRx9",
    heroImages: [
      { url: 'https://iili.io/BZ32OtR.jpg', title: 'Akshar Park Life', subtitle: 'Modern amenities for modern living.' },
      { url: 'https://iili.io/BZ32Qol.jpg', title: 'Comfortable Bedrooms', subtitle: 'Designed for restful nights.' },
      { url: 'https://iili.io/BZ33IDv.jpg', title: 'Communal Spaces', subtitle: 'Connect with fellow residents.' }
    ],
    rooms: [
      {
        id: 1,
        name: '2 Sharing Non AC Room',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZz0Gi7.jpg',
        description: 'Comfortable double sharing room without AC. Includes all utility costs.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      },
      {
        id: 2,
        name: '2 Sharing AC Room',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZzSixI.jpg',
        description: 'Premium double sharing room with Air Conditioning. AC light bill will be extra as per usage.',
        amenities: ['Bed & Mattress', 'Air Conditioner', 'Cupboard with Locker', 'Working Table & Chair']
      },
      {
        id: 3,
        name: '3 Sharing AC Room',
        type: 'Triple Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZzgLas.jpg',
        description: 'Spacious triple sharing room with Air Conditioning. AC light bill will be extra as per usage.',
        amenities: ['Bed & Mattress', 'Air Conditioner', 'Cupboard with Locker', 'Working Table & Chair']
      }
    ],
    facilities: [
      { name: 'Bed & Mattress', iconName: 'bed' },
      { name: 'Air Conditioner (in specific rooms)', iconName: 'wind' },
      { name: 'Cupboard with Locker', iconName: 'lock' },
      { name: 'Working Table & Chair', iconName: 'monitor' },
      { name: 'RO Water', iconName: 'droplet' },
      { name: 'Fridge', iconName: 'refrigerator' },
      { name: 'Washing Machine', iconName: 'wind' },
      { name: 'Gas Stove with Pipeline', iconName: 'flame' },
      { name: 'Kitchen (Self Prep)', iconName: 'coffee' },
      { name: 'Geyser', iconName: 'thermometer' },
      { name: 'Unlimited Jio Fiber Wifi', iconName: 'wifi' },
      { name: 'Daily Cleaning', iconName: 'sparkles' },
      { name: 'Free Parking', iconName: 'car' },
      { name: 'Electricity Included', iconName: 'zap' }
    ],
    rulesAndPolicies: [
      'As per Gujarat Tenant Act, Tenant agreement and police verification is Mandatory.',
      'Tenant registration charge Rs 1000 which will be half borne by Tenant and half borne by owner.',
      'Smoking, Drinking, and Non-Veg food are strictly not permitted.',
      'Opposite Gender and Friends will not be permitted on premises.',
      'Bring or Prepare your own Food. We do not serve Food and do not charge for the same.'
    ],
    depositInfo: '1 Month Rent Refundable Deposit. A 30 days notice period is mandatory to get the full refund of the deposit.',
    documentsRequired: ['AADHAR Card', 'PAN Card', 'Voter ID', 'College or Office ID Card'],
    galleryImages: [
      { id: 1, url: 'https://iili.io/BZ32OtR.jpg', title: 'Living Area', span: 'col-span-1 row-span-1' },
      { id: 2, url: 'https://iili.io/BZ32Qol.jpg', title: 'Bedroom View', span: 'col-span-1 row-span-1' },
      { id: 3, url: 'https://iili.io/BZ33IDv.jpg', title: 'Dining Space', span: 'col-span-1 row-span-1' },
      { id: 4, url: 'https://iili.io/BZ33Ws2.jpg', title: 'Bathroom', span: 'col-span-1 row-span-1' },
      { id: 5, url: 'https://iili.io/BZ33Pg1.jpg', title: 'Balcony', span: 'col-span-1 row-span-1' },
      { id: 6, url: 'https://iili.io/BZ3FddX.jpg', title: 'Kitchen', span: 'col-span-1 row-span-1' },
      { id: 7, url: 'https://iili.io/BZ3FI29.jpg', title: 'Storage', span: 'col-span-1 row-span-1' },
      { id: 8, url: 'https://iili.io/BZ3FMkg.jpg', title: 'Entryway', span: 'col-span-1 row-span-1' },
      { id: 9, url: 'https://iili.io/BZ3FNBp.jpg', title: 'Living Details', span: 'col-span-1 row-span-1' },
      { id: 10, url: 'https://iili.io/BZ3FSvn.jpg', title: 'Sunset View', span: 'col-span-1 row-span-1' },
      { id: 11, url: 'https://iili.io/BZ3fhfp.jpg', title: 'Main Bedroom', span: 'col-span-1 row-span-1' },
      { id: 12, url: 'https://iili.io/BZ3fDzb.jpg', title: 'Secondary Room', span: 'col-span-1 row-span-1' },
      { id: 13, url: 'https://iili.io/BZ3Fyjj.jpg', title: 'Hallway', span: 'col-span-1 row-span-1' },
      { id: 14, url: 'https://iili.io/BZ3KoZv.jpg', title: 'Window View', span: 'col-span-1 row-span-1' },
      { id: 15, url: 'https://iili.io/BZ3KEMl.jpg', title: 'Evening Ambiance', span: 'col-span-1 row-span-1' },
      { id: 16, url: 'https://iili.io/BZ3KwAu.jpg', title: 'Final View', span: 'col-span-1 row-span-1' }
    ]
  },
  'infocity': {
    id: 'infocity',
    name: 'Infocity E-502',
    city: 'Gandhinagar',
    address: 'Infocity Township, Infocity, Gandhinagar - 382007',
    phone1: '+91 99139 22255',
    phone2: '+91 99139 22255',
    email: 'rkintgnr@gmail.com',
    propertyType: '3 BHK Flat',
    capacity: '9 People',
    description: 'A premium, fully furnished 3 BHK apartment operating as a PG. Situated in the well-known Infocity Township.',
    mapImage: "https://iili.io/BZ3oKap.jpg",
    mapUrl: "https://maps.app.goo.gl/t1WJVLLQGHjMVBiV8",
    heroImages: [
      { url: 'https://iili.io/BZ3oKap.jpg', title: 'Infocity Premium', subtitle: 'Stay in the heart of the tech hub.' },
      { url: 'https://iili.io/BZ3xdb9.jpg', title: 'Sophisticated Interiors', subtitle: 'Modern furniture and fittings.' },
      { url: 'https://iili.io/BZ3o1ou.jpg', title: 'Cozy Atmosphere', subtitle: 'Feel right at home from day one.' }
    ],
    rooms: [
      {
        id: 1,
        name: '2 Sharing AC Room',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZIq81S.jpg',
        description: 'Premium double sharing room with Air Conditioning. AC light bill will be extra as per usage.',
        amenities: ['Bed & Mattress', 'Air Conditioner', 'Cupboard with Locker', 'Working Table & Chair']
      },
      {
        id: 2,
        name: '3 Sharing AC Room',
        type: 'Triple Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZIROfs.jpg',
        description: 'Spacious triple sharing room with Air Conditioning. AC light bill will be extra as per usage.',
        amenities: ['Bed & Mattress', 'Air Conditioner', 'Cupboard with Locker', 'Working Table & Chair']
      },
      {
        id: 3,
        name: '2 Sharing Room (Non AC)',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZzZPPR.jpg',
        description: 'Comfortable double sharing room without AC. Includes all utility costs.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      }
    ],
    facilities: [
      { name: 'Bed & Mattress', iconName: 'bed' },
      { name: 'Air Conditioner (in specific rooms)', iconName: 'wind' },
      { name: 'Cupboard with Locker', iconName: 'lock' },
      { name: 'Working Table & Chair', iconName: 'monitor' },
      { name: 'RO Water', iconName: 'droplet' },
      { name: 'Fridge', iconName: 'refrigerator' },
      { name: 'Washing Machine', iconName: 'wind' },
      { name: 'Gas Stove with Pipeline', iconName: 'flame' },
      { name: 'Kitchen (Self Prep)', iconName: 'coffee' },
      { name: 'Geyser', iconName: 'thermometer' },
      { name: 'Unlimited Jio Fiber Wifi', iconName: 'wifi' },
      { name: 'Daily Cleaning', iconName: 'sparkles' },
      { name: 'Free Parking', iconName: 'car' },
      { name: 'Electricity Included', iconName: 'zap' }
    ],
    rulesAndPolicies: [
      'As per Gujarat Tenant Act, Tenant agreement and police verification is Mandatory.',
      'Tenant registration charge Rs 1000 which will be half borne by Tenant and half borne by owner.',
      'Smoking, Drinking, and Non-Veg food are strictly not permitted.',
      'Opposite Gender and Friends will not be permitted on premises.',
      'Bring or Prepare your own Food. We do not serve Food and do not charge for the same.'
    ],
    depositInfo: '1 Month Rent Refundable Deposit. A 30 days notice period is mandatory to get the full refund of the deposit.',
    documentsRequired: ['AADHAR Card', 'PAN Card', 'Voter ID', 'College or Office ID Card'],
    galleryImages: [
      { id: 1, url: 'https://iili.io/BZ3oKap.jpg', title: 'Main Hall', span: 'col-span-1 row-span-1' },
      { id: 2, url: 'https://iili.io/BZ3xdb9.jpg', title: 'Bedroom A', span: 'col-span-1 row-span-1' },
      { id: 3, url: 'https://iili.io/BZ3o1ou.jpg', title: 'Bedroom B', span: 'col-span-1 row-span-1' },
      { id: 4, url: 'https://iili.io/BZ3npu1.jpg', title: 'Dining', span: 'col-span-1 row-span-1' },
      { id: 5, url: 'https://iili.io/BZ3n8a2.jpg', title: 'Kitchen View', span: 'col-span-1 row-span-1' },
      { id: 6, url: 'https://iili.io/BZ3CZmX.jpg', title: 'Bathroom', span: 'col-span-1 row-span-1' },
      { id: 7, url: 'https://iili.io/BZ3nGYN.jpg', title: 'Entryway', span: 'col-span-1 row-span-1' },
      { id: 8, url: 'https://iili.io/BZ3COdB.jpg', title: 'Interior Detail', span: 'col-span-1 row-span-1' },
      { id: 9, url: 'https://iili.io/BZ3q7hG.jpg', title: 'Corridor', span: 'col-span-1 row-span-1' },
      { id: 10, url: 'https://iili.io/BZ3qNCx.jpg', title: 'Storage Space', span: 'col-span-1 row-span-1' },
      { id: 11, url: 'https://iili.io/BZ3x61j.jpg', title: 'Window View', span: 'col-span-1 row-span-1' },
      { id: 12, url: 'https://iili.io/BZ3qZ3N.jpg', title: 'Night Scene', span: 'col-span-1 row-span-1' },
      { id: 13, url: 'https://iili.io/BZ3BB99.jpg', title: 'Morning Light', span: 'col-span-1 row-span-1' },
      { id: 14, url: 'https://iili.io/BZ3BwAX.jpg', title: 'Soft Furnishing', span: 'col-span-1 row-span-1' },
      { id: 15, url: 'https://iili.io/BZ3BsDu.jpg', title: 'Table Setup', span: 'col-span-1 row-span-1' },
      { id: 16, url: 'https://iili.io/BZ3CdDg.jpg', title: 'Perspective View', span: 'col-span-1 row-span-1' }
    ]
  },
  'rajdhani-vibhaag-3': {
    id: 'rajdhani-vibhaag-3',
    name: 'Rajdhani Vibhag 3',
    city: 'Gandhinagar',
    address: 'Rajdhani Vibhag 3, Near Reliance Cross Road, Kudasan, Gandhinagar-382421',
    phone1: '+91 99139 22255',
    phone2: '+91 99139 22255',
    email: 'rkintgnr@gmail.com',
    propertyType: '3 BHK Bungalow',
    capacity: '9 People',
    description: 'A premium co-living space in a fully furnished 3 BHK bungalow, located in the peaceful society of Rajdhani Vibhag 3 near Reliance Cross Road.',
    mapImage: "https://iili.io/BZ3zL6G.jpg",
    mapUrl: "https://maps.app.goo.gl/HP4bL3MTK3Zb8FUn9",
    heroImages: [
      { url: 'https://iili.io/BZ3zL6G.jpg', title: 'Modern Living', subtitle: 'Peaceful and safe environment for all.' },
      { url: 'https://iili.io/BZ3IFFj.jpg', title: 'Bungalow Comfort', subtitle: 'Independent living with all facilities.' },
      { url: 'https://iili.io/BZ3IAKJ.jpg', title: 'Prime Location', subtitle: 'Near Reliance Cross Road, Kudasan.' }
    ],
    rooms: [
      {
        id: 1,
        name: '3 Sharing Non AC Room',
        type: 'Triple Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZI0GEP.jpg',
        description: 'Comfortable triple sharing room without AC. Includes all utility costs.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      },
      {
        id: 2,
        name: '2 Sharing Room (Non AC)',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZIlAOv.jpg',
        description: 'Comfortable double sharing room without AC. Includes all utility costs.',
        amenities: ['Bed & Mattress', 'Cupboard with Locker', 'Working Table & Chair', 'Non AC']
      },
      {
        id: 3,
        name: '2 Sharing AC Room',
        type: 'Double Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZIq81S.jpg',
        description: 'Premium double sharing room with Air Conditioning. AC light bill will be extra as per usage.',
        amenities: ['Bed & Mattress', 'Air Conditioner', 'Cupboard with Locker', 'Working Table & Chair']
      },
      {
        id: 4,
        name: '3 Sharing AC Room',
        type: 'Triple Occupancy',
        price: 'Inquire for Price',
        image: 'https://iili.io/BZIROfs.jpg',
        description: 'Spacious triple sharing room with Air Conditioning. AC light bill will be extra as per usage.',
        amenities: ['Bed & Mattress', 'Air Conditioner', 'Cupboard with Locker', 'Working Table & Chair']
      }
    ],
    facilities: [
      { name: 'Bed & Mattress', iconName: 'bed' },
      { name: 'Cupboard with Locker', iconName: 'lock' },
      { name: 'Working Table & Chair', iconName: 'monitor' },
      { name: 'RO Water', iconName: 'droplet' },
      { name: 'Fridge', iconName: 'refrigerator' },
      { name: 'Washing Machine', iconName: 'wind' },
      { name: 'Gas Stove with Pipeline', iconName: 'flame' },
      { name: 'Kitchen (Self Prep)', iconName: 'coffee' },
      { name: 'Geyser', iconName: 'thermometer' },
      { name: 'Unlimited Jio Fiber Wifi', iconName: 'wifi' },
      { name: 'Daily Cleaning', iconName: 'sparkles' },
      { name: 'Free Parking', iconName: 'car' },
      { name: 'Electricity Included', iconName: 'zap' }
    ],
    rulesAndPolicies: [
      'As per Gujarat Tenant Act, Tenant agreement and police verification is Mandatory.',
      'Tenant registration charge Rs 1000 which will be half borne by Tenant and half borne by owner.',
      'Smoking, Drinking, and Non-Veg food are strictly not permitted.',
      'Opposite Gender and Friends will not be permitted on premises.',
      'Bring or Prepare your own Food. We do not serve Food and do not charge for the same.'
    ],
    depositInfo: '1 Month Rent Refundable Deposit. A 30 days notice period is mandatory to get the full refund of the deposit.',
    documentsRequired: ['AADHAR Card', 'PAN Card', 'Voter ID', 'College or Office ID Card'],
    galleryImages: [
      { id: 1, url: 'https://iili.io/BZ3zL6G.jpg', title: 'Facade', span: 'col-span-1 row-span-1' },
      { id: 2, url: 'https://iili.io/BZ3IFFj.jpg', title: 'Sitting Room', span: 'col-span-1 row-span-1' },
      { id: 3, url: 'https://iili.io/BZ3zd2R.jpg', title: 'Bedroom 1', span: 'col-span-1 row-span-1' },
      { id: 4, url: 'https://iili.io/BZ3IAKJ.jpg', title: 'Bedroom 2', span: 'col-span-1 row-span-1' },
      { id: 5, url: 'https://iili.io/BZ3I1oX.jpg', title: 'Dining', span: 'col-span-1 row-span-1' },
      { id: 6, url: 'https://iili.io/BZ3T9JR.jpg', title: 'Terrace', span: 'col-span-1 row-span-1' },
      { id: 7, url: 'https://iili.io/BZ3IZWF.jpg', title: 'Entry', span: 'col-span-1 row-span-1' },
      { id: 8, url: 'https://iili.io/BZ3u4wB.jpg', title: 'Bathroom', span: 'col-span-1 row-span-1' },
      { id: 9, url: 'https://iili.io/BZ3AJnt.jpg', title: 'Kitchen', span: 'col-span-1 row-span-1' },
      { id: 10, url: 'https://iili.io/BZ3TMzP.jpg', title: 'Side View', span: 'col-span-1 row-span-1' },
      { id: 11, url: 'https://iili.io/BZ3zE3x.jpg', title: 'Interior Details', span: 'col-span-1 row-span-1' },
      { id: 12, url: 'https://iili.io/BZ3TyBe.jpg', title: 'Staircase', span: 'col-span-1 row-span-1' },
      { id: 13, url: 'https://iili.io/BZ3unCF.jpg', title: 'Hallway', span: 'col-span-1 row-span-1' },
      { id: 14, url: 'https://iili.io/BZ3ucCX.jpg', title: 'Garden Space', span: 'col-span-1 row-span-1' },
      { id: 15, url: 'https://iili.io/BZ3zd2R.jpg', title: 'Extra Bedroom', span: 'col-span-1 row-span-1' }
    ]
  }
};

export const locationOptions = Object.values(locations).map(l => ({ id: l.id, name: l.name, city: l.city }));
