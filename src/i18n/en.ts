export const en = {
  locale: 'en-GB',
  seo: {
    title: 'Azure Apartments | A seaside stay in Naxos, Greece',
    description: 'A portfolio concept for a small Cycladic guesthouse in Naxos, with three sea-facing apartments and a little inspiration for your time on the island.',
  },
  nav: { about: 'About', apartments: 'Apartments', amenities: 'Amenities', gallery: 'Gallery', location: 'Location', contact: 'Contact' },
  a11y: { nav: 'Main navigation', footer: 'Footer navigation', skip: 'Skip to content', home: 'Azure Apartments, back to top', language: 'Choose language', menu: 'Open menu', closeMenu: 'Close menu', close: 'Close', previous: 'Previous photo', next: 'Next photo', openPhoto: 'View photo', photoCount: '{current} of {total}' },
  hero: {
    eyebrow: 'Naxos, Greece', title: ['Your little escape', 'by the sea.'],
    text: 'Wake up to the Aegean. Slow down in a collection of sunlit apartments made for easy island living.',
    explore: 'Explore Apartments', contact: 'Contact Us', scroll: 'Scroll to discover',
    region: 'Cyclades, Greek Islands',
    alt: 'Whitewashed Cycladic guesthouse with cobalt shutters and bougainvillea above the Aegean Sea',
  },
  about: {
    eyebrow: 'The Azure experience', title: 'A slower pace of island life.',
    text: 'Mornings on the balcony, afternoons by the water, and evenings that stretch into sunset. Azure Apartments is a small collection of stays inspired by the quiet side of Naxos, with open sea views and a warm Greek welcome.',
    highlights: ['Steps from the beach', 'Stunning sea views', 'Authentic island living'],
    alt: 'Sunlit whitewashed entrance with a blue door and pink bougainvillea',
  },
  stays: {
    eyebrow: 'Stay with us', title: 'Find your island retreat',
    intro: 'Three individual spaces, each with somewhere private to sit in the sun.',
    price: 'From {price} / night', guests: 'Up to {count} guests', area: '{size} m²', enquire: 'Enquire about this stay',
    rooms: [
      { name: 'The Azure Studio', description: 'A light-filled hideaway for two, with room for slow mornings and a first coffee on the balcony.', amenities: ['Private balcony', 'Kitchenette', 'Air conditioning'], alt: 'White studio bedroom with blue shutters, pale linen and an open view toward the sea' },
      { name: 'The Sea View Apartment', description: 'Settle in with family or friends, share a meal at home, and end the day on the sea-facing terrace.', amenities: ['Sea-view terrace', 'Fully equipped kitchen', 'Separate bedroom'], alt: 'Airy apartment living room with natural oak, a linen sofa and doors opening toward the Aegean' },
      { name: 'The Sunset Suite', description: 'Our most spacious stay, with considered interiors and a private terrace for watching the sky change.', amenities: ['Panoramic sea views', 'Large private terrace', 'Premium interior'], alt: 'Sunset Suite with natural textiles, arched terrace doors and warm late-afternoon light' },
    ],
  },
  amenities: {
    eyebrow: 'Make yourself at home', title: 'The little things, taken care of',
    items: [
      { title: 'Free Wi-Fi', text: 'Stay connected throughout your stay.' },
      { title: 'Air conditioning', text: 'Come home to a cool, comfortable room.' },
      { title: 'Private balconies', text: 'Your own spot for coffee or a nightcap.' },
      { title: 'Equipped kitchens', text: 'Make a quick breakfast or bring dinner home.' },
      { title: 'Free parking', text: 'A place to leave your car after a day out.' },
      { title: 'Beach access', text: 'Spend more of your day by the water.' },
    ],
  },
  gallery: {
    eyebrow: 'In pictures', title: 'Postcards from Azure',
    photos: [
      { caption: 'The Aegean from the balcony', alt: 'White terrace with woven chairs and a blue balustrade overlooking turquoise water' },
      { caption: 'A Cycladic welcome', alt: 'Cobalt entrance framed by bougainvillea against white Cycladic walls' },
      { caption: 'Quiet mornings in the studio', alt: 'Sunlight on a neatly made studio bed beside open blue shutters' },
      { caption: 'Breakfast in the open air', alt: 'Figs, yogurt and orange juice on a linen-covered table facing the sea' },
      { caption: 'A room with a view', alt: 'A linen sofa and oak furnishings beside open doors with an Aegean view' },
      { caption: 'Along the Naxos coast', alt: 'A long sandy beach in Naxos beside clear turquoise water and coastal grasses' },
      { caption: 'The last light over Naxos', alt: 'Apricot sunset over the Aegean and the white houses of Naxos Chora' },
    ],
  },
  location: {
    eyebrow: 'Discover Naxos', title: 'An island worth taking slowly.',
    intro: 'Follow the coast to long sandy beaches, then turn inland for marble lanes, olive groves and long lunches in village squares.',
    items: [
      { title: 'Find your favourite beach', text: 'Try the clear shallows of Agios Prokopios or the long sandy shore at Plaka.' },
      { title: 'Wander the old villages', text: 'Visit the marble lanes of Apeiranthos or pause for a coffee in Halki.' },
      { title: 'Eat with the seasons', text: 'Look for Naxian graviera, local potatoes and whatever is fresh at the taverna.' },
      { title: 'Stay out for sunset', text: 'Walk through Chora to the Portara for evening views across the Aegean.' },
    ],
    caption: 'The coast of Naxos, Cyclades',
    alt: 'A sandy Naxos beach meeting the clear blue Aegean',
  },
  contact: {
    eyebrow: 'Get in touch', title: 'See you by the sea.',
    intro: 'Have a question about the apartments or life on Naxos? Choose how you’d like to get in touch.',
    email: 'Email', phone: 'Telephone', chat: 'WhatsApp', location: 'Location', place: 'Naxos, Greece', sample: 'Example contact details', chatAction: 'Preview a chat', cta: 'Send an enquiry',
    dialogTitle: 'Enquiry preview', dialogIntro: 'This is an example {channel} enquiry. No message or call will be sent.',
    dialogMessage: 'Hello Azure Apartments, I’d love to learn more about staying with you in Naxos.',
    dialogRoom: 'Hello Azure Apartments, I’d love to learn more about {room}.',
    copy: 'Copy example', copied: 'Example copied.', copyError: 'Copying is unavailable. You can select the text and copy it manually.',
    disclaimer: 'Azure Apartments is fictional. This website is a portfolio demonstration with illustrative photography and example contact details.',
  },
  footer: { tagline: 'Your little escape by the sea.', copyright: 'Azure Apartments. Portfolio demonstration.', top: 'Back to top' },
}

export type Dictionary = typeof en
