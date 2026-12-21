export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'leaf' | 'coffee' | 'utensils' | 'sparkles' | 'heart' | 'handshake';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'quality',
    title: 'Quality Ingredients',
    description: 'Delicious experiences made with carefully selected ingredients.',
    icon: 'leaf',
  },
  {
    id: 'coffee',
    title: 'Exceptional Coffee',
    description: 'Enjoy coffee crafted for flavour and satisfaction.',
    icon: 'coffee',
  },
  {
    id: 'food',
    title: 'Delicious Food',
    description: 'A delightful selection of food and refreshments.',
    icon: 'utensils',
  },
  {
    id: 'ambience',
    title: 'Premium Ambience',
    description: 'A welcoming environment designed for comfort and connection.',
    icon: 'sparkles',
  },
  {
    id: 'memories',
    title: 'Memorable Experiences',
    description: 'More than a café, a place to make memories.',
    icon: 'heart',
  },
  {
    id: 'hospitality',
    title: 'Hospitality & Service',
    description: 'A friendly atmosphere and customer-focused experience.',
    icon: 'handshake',
  },
];

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  availabilityNote?: string;
  ctaLabel: string;
  enquiryType: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'coffee-beverages',
    number: '01',
    title: 'Coffee & Beverages',
    description:
      'A delightful selection of freshly prepared coffee, chilled refreshments, and speciality drinks crafted for unhurried conversation.',
    ctaLabel: 'Enquire About Menu',
    enquiryType: 'Menu Enquiry',
  },
  {
    id: 'food-snacks',
    number: '02',
    title: 'Food & Snacks',
    description:
      'Explore café favourites, shareable snacks, and freshly presented dishes suited to casual visits and lingering catch-ups.',
    ctaLabel: 'Enquire About Menu',
    enquiryType: 'Menu Enquiry',
  },
  {
    id: 'desserts',
    number: '03',
    title: 'Desserts & Sweet Treats',
    description:
      'Enjoy layered cakes, warm brownies, chilled cheesecakes, and sweet pastries prepared to pair gracefully with your favourite brew.',
    ctaLabel: 'Enquire About Menu',
    enquiryType: 'Menu Enquiry',
  },
  {
    id: 'dining-experience',
    number: '04',
    title: 'Café Dining Experience',
    description:
      'Experience a calm, warmly lit setting designed for casual meetings, quiet moments, and meaningful conversations.',
    ctaLabel: 'Find Our Location',
    enquiryType: 'Location Enquiry',
  },
  {
    id: 'group-gatherings',
    number: '05',
    title: 'Group Gatherings',
    description:
      'A welcoming space for friends, families, and small groups looking to connect over coffee, food, and shared moments.',
    availabilityNote: 'Subject to outlet seating capacity',
    ctaLabel: 'Plan a Gathering',
    enquiryType: 'Group Gathering',
  },
  {
    id: 'special-occasions',
    number: '06',
    title: 'Special Occasions',
    description:
      'Reach out to our team to enquire about hosting suitable celebrations, intimate get-togethers, or milestone evenings.',
    availabilityNote: 'Availability confirmed per location',
    ctaLabel: 'Send Enquiry',
    enquiryType: 'Group Gathering',
  },
  {
    id: 'catering-events',
    number: '07',
    title: 'Catering & Events',
    description:
      'Enquire with us regarding potential hospitality, coffee bar, or refreshment support for upcoming gatherings and events.',
    availabilityNote: 'Subject to business availability',
    ctaLabel: 'Discuss an Event',
    enquiryType: 'Catering / Events',
  },
  {
    id: 'franchise',
    number: '08',
    title: 'Franchise Opportunities',
    description:
      'Invite potential business partners who share a passion for hospitality to explore growing alongside DOSTRO CAFE.',
    availabilityNote: 'By direct enquiry only',
    ctaLabel: 'Franchise Enquiry',
    enquiryType: 'Franchise Enquiry',
  },
];

export const CORE_VALUES = [
  {
    title: 'Quality',
    description: 'Every cup and plate begins with careful ingredient selection and attention to detail.',
  },
  {
    title: 'Hospitality',
    description: 'Warm, attentive service that makes every guest feel genuinely welcomed from the first greeting.',
  },
  {
    title: 'Passion',
    description: 'A sincere appreciation for coffee craft, comforting flavours, and inviting spaces.',
  },
  {
    title: 'Consistency',
    description: 'Thoughtful preparation aimed at delivering the same satisfying standard on every visit.',
  },
  {
    title: 'Togetherness',
    description: 'Spaces curated to slow down conversation and bring friends and families closer.',
  },
  {
    title: 'Customer Satisfaction',
    description: 'Listening closely to our guests so each experience feels personal and memorable.',
  },
];

export const BRAND_PILLARS = [
  {
    title: 'Our Coffee Culture',
    description:
      'From crisp morning espressos to lingering evening cappuccinos, coffee anchors the rhythm of conversation at DOSTRO.',
  },
  {
    title: 'Our Food Philosophy',
    description:
      'Familiar café favourites prepared thoughtfully for sharing, balancing comfort, presentation, and satisfying flavour.',
  },
  {
    title: 'Our Ambience',
    description:
      'Deep emerald surfaces, warm wood grain, soft pendant lighting, and calm acoustics designed for comfort and unhurried time.',
  },
  {
    title: 'Our Hospitality',
    description:
      'Unforced warmth and guest-first care that turn everyday visits into moments worth returning to.',
  },
];
