// Paint Art Studio - All site content and data

export interface ArtworkItem {
  id: string;
  title: string;
  category: 'original' | 'print' | 'commission';
  dimensions: string;
  medium: string;
  year: string;
  price?: string;
  imageUrl: string;
  description: string;
  sold?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
  caseStudy?: {
    clientType: string;
    challenge: string;
    solution: string;
    result: string;
  };
}

export const siteContent = {
  meta: {
    title: 'Paint Art Studio',
    description: 'Distinctive contemporary paintings and commissioned works for collectors who seek art that reflects their unique aesthetic and space. Original art by Paint Art Studio.',
  },
  
  header: {
    logo: 'Paint Art Studio',
    nav: [
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Commissions', href: '#commissions' },
      { label: 'About', href: '#about' },
      { label: 'Shop', href: '#shop' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'Start a Commission',
  },
  
  hero: {
    badge: 'Original Contemporary Art',
    headline: 'Every piece is an original vision',
    subtext: 'Distinctive contemporary paintings and commissioned works for collectors who seek art that reflects their unique aesthetic and space.',
    primaryCta: 'View the Portfolio',
    secondaryCta: 'Commission a Piece →',
    scrollIndicator: 'Scroll to explore',
    featuredArtwork: {
      title: 'Convergence',
      dimensions: '48×60"',
      medium: 'Oil on canvas',
      year: '2024',
      imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1600&q=80',
    },
  },
  
  portfolio: {
    overline: 'The Work',
    heading: 'Portfolio',
    subtext: 'Original paintings, limited edition prints, and commissioned pieces.',
    filters: ['All', 'Originals', 'Prints', 'Commissions'],
    artworks: [
      {
        id: '1',
        title: 'Convergence',
        category: 'original' as const,
        dimensions: '48×60"',
        medium: 'Oil on canvas',
        year: '2024',
        price: '$8,500',
        imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80',
        description: 'A dynamic exploration of form and color, where abstract shapes meet in harmonious tension.',
      },
      {
        id: '2',
        title: 'Coastal Memory',
        category: 'original' as const,
        dimensions: '36×48"',
        medium: 'Acrylic on canvas',
        year: '2024',
        price: '$6,200',
        imageUrl: 'https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=800&q=80',
        description: 'Soft, dreamlike layers evoke the feeling of standing at the edge of the sea.',
      },
      {
        id: '3',
        title: 'Urban Rhythms',
        category: 'original' as const,
        dimensions: '30×40"',
        medium: 'Mixed media on canvas',
        year: '2023',
        price: '$4,800',
        imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80',
        description: 'Geometric forms and bold strokes capture the energy of city life.',
      },
      {
        id: '4',
        title: 'Golden Hour',
        category: 'print' as const,
        dimensions: '24×32"',
        medium: 'Limited edition print (1/25)',
        year: '2024',
        price: '$450',
        imageUrl: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?auto=format&fit=crop&w=800&q=80',
        description: 'Warm, glowing abstract that brings light into any space.',
      },
      {
        id: '5',
        title: 'Serenity in Blues',
        category: 'original' as const,
        dimensions: '40×50"',
        medium: 'Oil on canvas',
        year: '2024',
        imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80',
        description: 'Deep blues and soft textures create a meditative atmosphere.',
        sold: true,
      },
      {
        id: '6',
        title: 'Corporate Lobby Commission',
        category: 'commission' as const,
        dimensions: '72×96"',
        medium: 'Acrylic on canvas',
        year: '2023',
        imageUrl: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=800&q=80',
        description: 'Large-scale work designed to complement modern architecture and brand identity.',
      },
      {
        id: '7',
        title: 'Tranquil Passage',
        category: 'original' as const,
        dimensions: '24×36"',
        medium: 'Watercolor and ink',
        year: '2024',
        price: '$3,200',
        imageUrl: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?auto=format&fit=crop&w=800&q=80',
        description: 'Delicate washes create ethereal, flowing forms.',
      },
      {
        id: '8',
        title: 'Minimalist Study No. 3',
        category: 'print' as const,
        dimensions: '18×24"',
        medium: 'Limited edition print (1/50)',
        year: '2024',
        price: '$280',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
        description: 'Clean lines and restrained palette for modern interiors.',
      },
      {
        id: '9',
        title: 'Residential Dining Room',
        category: 'commission' as const,
        dimensions: '48×60"',
        medium: 'Oil on canvas',
        year: '2024',
        imageUrl: 'https://images.unsplash.com/photo-1576089172869-4f5f6f315620?auto=format&fit=crop&w=800&q=80',
        description: "Custom piece created to harmonize with client's interior palette and architectural style.",
      },
    ],
  },
  
  commissions: {
    overline: 'Work With Me',
    heading: 'Commission Process',
    subtext: 'Collaborate to create an original artwork that perfectly suits your space, vision, and story.',
    steps: [
      {
        number: '01',
        title: 'Discovery & Vision',
        description: 'We begin with a conversation about your space, aesthetic preferences, and what you want the artwork to evoke.',
        details: [
          'Initial consultation (virtual or in-person)',
          'Space assessment and measurements',
          'Color palette and style exploration',
          'Budget and timeline discussion',
        ],
        caseStudy: {
          clientType: 'Private Collector — Modern Loft',
          challenge: 'Client wanted a large-scale piece that would complement industrial architecture while adding warmth.',
          solution: 'Created a 6×8ft abstract using earthy ochres and deep charcoals, balancing raw texture with refined composition.',
          result: 'The piece became the focal point of the living area, featured in Architectural Digest\'s "Collector Homes" series.',
        },
      },
      {
        number: '02',
        title: 'Concept & Approval',
        description: 'I develop sketches, color studies, and mockups so you can visualize the final piece before I begin.',
        details: [
          'Preliminary sketches and digital mockups',
          'Material and technique selection',
          'Up to two rounds of revisions',
          '50% deposit to begin production',
        ],
      },
      {
        number: '03',
        title: 'Creation & Delivery',
        description: 'Your artwork is painted with care and delivered ready to install, with full documentation and care instructions.',
        details: [
          'Regular progress updates with photos',
          'Typical timeline: 4–8 weeks',
          'Professional packaging and shipping',
          'Installation assistance available',
        ],
      },
    ],
    cta: 'Start Your Commission',
  },
  
  about: {
    overline: 'The Artist',
    heading: 'Creating art that lives with you',
    paragraphs: [
      'For over a decade, I\'ve been exploring the intersection of color, form, and emotion through contemporary painting. My work has found homes in private collections, corporate spaces, and galleries across the country.',
      'Every piece I create—whether an original painting or a commissioned work—begins with careful consideration of how it will exist in its space. I believe art should not just hang on a wall; it should become part of the story of the place it inhabits.',
      'Based in a light-filled studio where experimentation and intention meet, I work primarily in oils and acrylics, often incorporating mixed media to achieve depth and texture that invites closer inspection.',
    ],
    studioImageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1600&q=80',
    signature: 'Paint Art Studio',
    credentials: [
      'BFA, Rhode Island School of Design',
      'Featured in Contemporary Art Collector Magazine',
      'Over 200 commissioned works completed',
    ],
  },
  
  shop: {
    overline: 'Available Now',
    heading: 'Featured Works',
    subtext: 'Original paintings and limited edition prints ready to ship.',
    cta: 'View Full Shop',
    featured: [
      {
        id: '1',
        title: 'Convergence',
        price: '$8,500',
        dimensions: '48×60"',
        medium: 'Oil on canvas',
        imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80',
        badge: 'Original',
      },
      {
        id: '2',
        title: 'Coastal Memory',
        price: '$6,200',
        dimensions: '36×48"',
        medium: 'Acrylic on canvas',
        imageUrl: 'https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=800&q=80',
        badge: 'Original',
      },
      {
        id: '4',
        title: 'Golden Hour',
        price: '$450',
        dimensions: '24×32"',
        medium: 'Limited edition print',
        imageUrl: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?auto=format&fit=crop&w=800&q=80',
        badge: 'Print',
      },
      {
        id: '7',
        title: 'Tranquil Passage',
        price: '$3,200',
        dimensions: '24×36"',
        medium: 'Watercolor and ink',
        imageUrl: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?auto=format&fit=crop&w=800&q=80',
        badge: 'Original',
      },
    ],
  },
  
  contact: {
    overline: 'Get In Touch',
    heading: 'Let\'s create something together',
    subtext: 'Whether you\'re interested in a commission, purchasing available work, or simply want to connect, I\'d love to hear from you.',
    whatsapp: {
      label: 'Message on WhatsApp',
      number: '+1234567890',
      message: 'Hi! I\'m interested in learning more about your artwork.',
    },
    email: 'hello@paintartstudio.com',
    social: [
      { platform: 'Instagram', handle: '@paintartstudio', url: '#' },
      { platform: 'Pinterest', handle: 'paintartstudio', url: '#' },
    ],
    form: {
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email',
      messagePlaceholder: 'Tell me about your project or interest...',
      submitLabel: 'Send Message',
    },
  },
  
  footer: {
    tagline: 'Original contemporary art for collectors and spaces.',
    links: [
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Commissions', href: '#commissions' },
      { label: 'About', href: '#about' },
      { label: 'Shop', href: '#shop' },
      { label: 'Contact', href: '#contact' },
    ],
    newsletter: {
      heading: 'Stay Connected',
      subtext: 'Receive updates on new work, studio news, and available pieces.',
      placeholder: 'Your email address',
      buttonLabel: 'Subscribe',
    },
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Sale', href: '#' },
    ],
    copyright: '© 2024 Paint Art Studio. All rights reserved.',
  },
};