/** Single source of truth for every project shown on the site.
 *  The Projects cards, their detail pages and the navbar dropdown all read from here.
 *
 *  Copy rule: no prices, no packages, no payment terms. Projects only. */

export interface ProjectLink {
  label: string
  href: string
  image?: string
}

export interface Project {
  slug: string
  index: string
  category: string
  title: string
  status: 'Deployed' | 'Sample'
  summary: string
  highlights: string[]
  /** The live address, when there is one. */
  href?: string
  /** Card image / screenshot. */
  cover?: string
  /** Campaign or screen gallery, shown on the project page. */
  gallery?: { src: string; alt: string }[]
  /** Extra demo links, each opened in a new tab. */
  samples?: ProjectLink[]
  detail: {
    heading: string
    intro: string
    includesTitle: string
    includes: string[]
    points?: string[]
    stack?: string[]
    why?: [string, string][]
    footnote: string
  }
}

export const PROJECTS: Project[] = [
  {
    slug: 'after-class',
    index: '02',
    category: 'Education · Deployed',
    title: 'After Class',
    status: 'Deployed',
    summary:
      'Campus discovery and RSVP for Amity University Kolkata — fests, clubs, tech sprints and student opportunities in one fast, zero-noise feed.',
    href: 'https://afterclass-amitykolkata.vercel.app/',
    cover: '/projects/afterclass/preview.png',
    highlights: [
      'Fests, clubs and RSVPs in one feed',
      'Built for Amity University Kolkata',
      'Campaign art, shot in-house',
    ],
    gallery: [
      { src: '/projects/afterclass/01.jpg', alt: 'Afterclass campaign poster — torn paper teaser' },
      { src: '/projects/afterclass/02.jpg', alt: 'Afterclass campaign poster — CRT screen' },
      { src: '/projects/afterclass/03.jpg', alt: 'Afterclass campaign poster — film title treatment' },
      { src: '/projects/afterclass/04.jpg', alt: 'Afterclass campaign poster — cinema seats' },
      { src: '/projects/afterclass/05.jpg', alt: 'Afterclass campaign poster — bold type over print' },
      { src: '/projects/afterclass/06.jpg', alt: 'Afterclass campaign poster — red headline' },
    ],
    detail: {
      heading: 'One feed for campus life',
      intro:
        'A campus discovery and RSVP platform built for Amity University Kolkata: fests, clubs, tech sprints and student opportunities collected into one fast, quiet experience.',
      includesTitle: 'What is in it',
      includes: [
        'Event listings with one-tap RSVP',
        'Club and society pages',
        'Tech sprint and opportunity boards',
        'Mobile-first, quick on a weak connection',
        'Campaign system: six original posters',
      ],
      points: ['Live on a real campus', 'Zero-noise information design', 'Shot and built in-house'],
      stack: ['React', 'Vite', 'Tailwind CSS'],
      footnote:
        'Live at afterclass-amitykolkata.vercel.app. Campaign artwork by the studio.',
    },
  },
  {
    slug: 'flatzy-kolkata',
    index: '03',
    category: 'Property · Deployed',
    title: 'Flatzy Kolkata',
    status: 'Deployed',
    href: 'https://flatzy.vercel.app',
    cover: '/projects/flatzy/desktop-01.png',
    summary:
      'Kolkata’s unified platform for verified flats, compatible roommates, serviced stays, and trusted local brokers.',
    highlights: [
      'Verified flats across New Town, Rajarhat, Salt Lake & Sector V',
      'Roommate matching, serviced stays, and instant WhatsApp enquiry',
      'Live on flatzy.vercel.app',
    ],
    detail: {
      heading: 'A deployed property project',
      intro:
        'Built and shipped by the studio. The full write-up — scope, screens and what changed after launch — is being added here.',
      includesTitle: 'What is in it',
      includes: [
        'Responsive, mobile-first layout',
        'Listing pages that stay readable on a phone',
        'Contact flow for enquiries',
      ],
      footnote: 'Live at flatzy.vercel.app.',
    },
  },
  {
    slug: 'wyrcan-media',
    index: '04',
    category: 'Digital Atelier · Deployed',
    title: 'Wyrcan Media',
    status: 'Deployed',
    href: 'https://wyrcan-media.vercel.app/',
    cover: '/projects/wyrcan/preview.webp',
    summary:
      'A digital atelier & creative media studio — built with bold typography, interactive motion, and dark editorial craft.',
    highlights: [
      'Creative media & digital exploration studio',
      'Interactive hero with custom motion and typography',
      'Live on wyrcan-media.vercel.app',
    ],
    detail: {
      heading: 'Beyond the ordinary',
      intro:
        'Built for Wyrcan Media — a digital atelier focused on creativity, innovation, and digital exploration.',
      includesTitle: 'What is in it',
      includes: [
        'Full-bleed interactive hero',
        'Custom typography and motion',
        'Philosophy and contact flows',
      ],
      footnote: 'Live at wyrcan-media.vercel.app.',
    },
  },
  {
    slug: 'redemy',
    index: '05',
    category: 'EdTech · Sample',
    title: 'Redemy',
    status: 'Sample',
    href: 'https://redemy.vercel.app/',
    cover: '/projects/redemy/preview.webp',
    summary:
      'An online learning & course marketplace platform — featuring category discovery, cart, learning dashboard, and instructor flows.',
    highlights: [
      'Course marketplace with search, categories, and cart',
      'My Learning, Redemy Business, and Teach on Redemy flows',
      'Live on redemy.vercel.app',
    ],
    detail: {
      heading: 'Skills that drive your future forward',
      intro:
        'A full-featured online learning platform built for discovering, purchasing, and tracking video courses across web development, AI, and design.',
      includesTitle: 'What is in it',
      includes: [
        'Course catalog with category filters and search',
        'Wishlist, cart, and checkout flow',
        'My Learning and instructor onboarding',
      ],
      footnote: 'Live at redemy.vercel.app.',
    },
  },
  {
    slug: 'studio-dashboard',
    index: '05',
    category: 'Dashboard · Sample',
    title: 'Studio Operations Dashboard',
    status: 'Sample',
    cover: '/projects/samples/dashboard.webp',
    summary:
      'An internal workspace dashboard for tracking leads, active clients, Excel imports, outreach pipelines, and monthly planning.',
    highlights: [
      'Live lead pipeline from New to Converted',
      'Outreach overview chart and website availability split',
      'Client management, Excel upload, and monthly planner',
    ],
    detail: {
      heading: 'One workspace for studio operations',
      intro:
        'A sample operations dashboard built to manage leads, active clients, weekly Excel uploads, and outreach analytics in one clean interface.',
      includesTitle: 'What it does',
      includes: [
        'KPI summary cards for leads, active clients, and planner',
        'Live lead pipeline stages',
        '6-month outreach overview chart',
      ],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
      why: [
        ['Lead Pipeline', 'Track every prospect from New to Converted without spreadsheets.'],
        ['Excel Imports', 'Upload weekly Apify or CRM sheets and qualify leads in seconds.'],
        ['Outreach Analytics', '6-month contacted vs. replies trend and website availability split.'],
      ],
      footnote: 'Sample concept, built in-house.',
    },
  },
  {
    slug: 'loktak-estates',
    index: '04',
    category: 'Real estate · Sample',
    title: 'Loktak Estates',
    status: 'Sample',
    href: '/loktak-demo/index.html',
    cover: '/projects/samples/loktak.jpg',
    summary:
      'An autonomous enquiry engine for a property desk — leads read, answered and booked without a front desk.',
    highlights: [
      'AI triage on every enquiry',
      'WhatsApp replies in seconds',
      'Viewings booked into one calendar',
    ],
    detail: {
      heading: 'The desk that never sleeps',
      intro:
        'A property site wired to an assistant that reads each enquiry, answers the obvious questions and books viewings straight into the agent’s calendar.',
      includesTitle: 'What it does',
      includes: [
        'Listing pages with map, price and floor plans',
        'Enquiry triage: budget, locality and intent, read automatically',
        'Instant WhatsApp replies with a human handoff when it matters',
        'Viewing slots booked into the agent’s calendar',
        'A weekly summary of what buyers actually asked for',
      ],
      points: ['Replies in seconds', 'Fewer dead leads', 'One agent, no front desk'],
      stack: ['Next.js', 'TypeScript', 'WhatsApp API'],
      footnote:
        'Sample concept, built in-house to show the pattern. Not a client deployment.',
    },
  },
  {
    slug: 'kanglei-weaves',
    index: '05',
    category: 'Commerce · Sample',
    title: 'Kanglei Weaves',
    status: 'Sample',
    href: '/kanglei-demo/index.html',
    cover: '/projects/samples/kanglei.jpg',
    summary:
      'A 3D commerce store for a handloom label — each piece turns in the browser before it is added to the bag.',
    highlights: [
      'Product spins in the browser',
      'Weave, dye and loom notes per piece',
      'Checkout that works on a slow phone',
    ],
    detail: {
      heading: 'Cloth you can look at properly',
      intro:
        'A store for a handloom label where the product turns in 3D, the story of the weave sits beside it, and the whole thing still loads on a weak connection.',
      includesTitle: 'What it does',
      includes: [
        '3D product viewer with drag-to-turn',
        'Piece pages with weave, dye and loom notes',
        'Size and care guidance written plainly',
        'Checkout tuned for slow mobile networks',
        'Studio page for commissions and wholesale',
      ],
      points: ['3D on a phone', 'Fast on 3G', 'Story beside the product'],
      stack: ['React', 'Three.js', 'Tailwind CSS'],
      footnote: 'Sample concept, built in-house. Not a client deployment.',
    },
  },
  {
    slug: 'sohra-trails',
    index: '08',
    category: 'Guided travel · Sample',
    title: 'Sohra Trails',
    status: 'Sample',
    href: '/sohra-demo/index.html',
    cover: '/projects/samples/sohra.jpg',
    summary:
      'A dark, photography-first trekking site for the living root bridges of Meghalaya — editorial route cards, guide profiles and a season that shuts for the monsoon.',
    highlights: [
      'Near-black gallery canvas, photography leads',
      'Oversized display type with hard scale contrast',
      'Editorial route cards and named local guides',
    ],
    detail: {
      heading: 'Walk to the root bridges',
      intro:
        'A booking site for Khasi guides working the Sohra paths, built like a photo exhibition: a near-black canvas, full-bleed photography, and one pink accent carrying every action.',
      includesTitle: 'What it does',
      includes: [
        'Full-bleed trek cards with scrims and arrow links',
        'Named guides with portraits, villages and years',
        'Package cards with what is actually included',
        'Testimonials with ratings and trek attribution',
        'Season grid that states the monsoon closure plainly',
      ],
      points: ['Photography-first', 'Editorial type scale', 'Single accent'],
      stack: ['HTML', 'CSS'],
      footnote: 'Sample concept, built in-house. Not a client deployment.',
    },
  },
  {
    slug: 'instamart-imphal',
    index: '11',
    category: 'Quick commerce · Sample',
    title: 'Instamart, Imphal',
    status: 'Sample',
    href: '/instamart-demo/index.html',
    cover: '/projects/samples/instamart.jpg',
    summary:
      'A quick-commerce storefront for Imphal in Swiggy Instamart’s own card language — discount badge, delivery clock, strikethrough MRP, ADD button that becomes a stepper.',
    highlights: [
      'Card anatomy copied from Instamart, recoloured red',
      'Working cart: ADD, stepper, live total, free-delivery threshold',
      'Category rail and search that filter the grid instantly',
    ],
    detail: {
      heading: 'Groceries in twelve minutes',
      intro:
        'A storefront for a quick-commerce operator serving Imphal, built in a red theme. The detail that matters is the card: discount badge on the image, a delivery clock, the weight in grey, price beside a struck-through MRP, and one ADD control that turns into a stepper the moment it is tapped.',
      includesTitle: 'What it does',
      includes: [
        'Eighteen products across six categories, drawn not photographed',
        'ADD → stepper, with a live cart total and free-delivery threshold',
        'Category rail and search that filter the grid without a reload',
        'Sticky cart bar that appears only once something is in the bag',
        'Location bar naming Imphal and its localities',
      ],
      points: ['Instamart card anatomy', 'Red theme', 'Working cart'],
      stack: ['HTML', 'CSS', 'JavaScript'],
      footnote: 'Sample concept, built in-house. Not a Swiggy Instamart deployment.',
    },
  },
  {
    slug: 'moksa-coffee',
    index: '12',
    category: 'Cafe Website · Sample',
    title: 'MOKSA Coffee House',
    status: 'Sample',
    href: '/moksa-demo/index.html',
    cover: '/moksa-preview.webp',
    summary:
      'One editorial scroll for a coffee house — menu, rooms and hours, with the door open or shut depending on the clock.',
    highlights: [
      'Type-led hero drawn in inline vector art',
      'Filterable menu with prices and visiting hours',
      'Live open or closed status by time of day',
    ],
    detail: {
      heading: 'Slow coffee, loud music',
      intro:
        'A single scrolling page for a coffee house that wanted atmosphere rather than a catalogue: one hero, one menu, one set of hours, and a status line that reads the clock so a customer never sets out for a closed door.',
      includesTitle: 'What it does',
      includes: [
        'Type-led hero with drawn vector art rather than stock photography',
        'Menu filterable by course, with prices',
        'Visiting hours and a live open or closed indicator',
      ],
      points: ['One-page editorial', 'Live opening status', 'Drawn artwork'],
      stack: ['HTML', 'CSS', 'JavaScript'],
      footnote: 'Sample concept, built in-house. Not a client deployment.',
    },
  },
  {
    slug: 'lazeez-gulmarg',
    index: '13',
    category: 'Restaurant Menu · Sample',
    title: 'Lazeez-a-Gulmarg',
    status: 'Sample',
    href: '/lazeez-demo/index.html',
    cover: '/lazeez-preview.webp',
    summary:
      'A printed-menu card rebuilt for the phone, holding four Kashmiri cuisines without losing the paper feel.',
    highlights: [
      'Menu card with signature dishes up front',
      'Sticky menu bar across four cuisines',
      'Real dish photography, optimised as WebP',
    ],
    detail: {
      heading: 'Four cuisines, one card',
      intro:
        'The menu a Kashmiri kitchen hands you at the table, rebuilt as a page that keeps its composure on a phone: biryani, Kashmiri, Chinese and continental, each with its own anchoring photograph.',
      includesTitle: 'What it does',
      includes: [
        'Signature dishes surfaced at the top of the menu',
        'Sticky category bar that follows the scroll',
        'Dish photography sourced, licensed and served as WebP',
      ],
      points: ['Menu-first layout', 'Four cuisine sections', 'Phone-legible prices'],
      stack: ['HTML', 'CSS', 'JavaScript'],
      footnote: 'Sample concept, built in-house. Not a client deployment.',
    },
  },
  {
    slug: 'hamlet-tea-room',
    index: '14',
    category: 'Restaurant & Tea Room · Sample',
    title: 'Hamlet Restaurant & Tea Room',
    status: 'Sample',
    href: '/hamlet-demo/index.html',
    cover: '/hamlet-preview.webp',
    summary:
      'A tea-room site built from the brand’s own colours and its oval cartouche, down to the live open or closed line.',
    highlights: [
      'Painterly hero in the brand’s own landscape palette',
      'Oval logo cartouche rebuilt as a stretched vector frame',
      'Live open or closed status against house hours',
    ],
    detail: {
      heading: 'A room that keeps its hours',
      intro:
        'A restaurant and tea room that already had a mark worth keeping. The site takes its palette and its oval cartouche from the signage and turns them into a layout, then tells a customer plainly whether the kitchen is open.',
      includesTitle: 'What it does',
      includes: [
        'Hero composed in the brand’s existing colour story',
        'Oval cartouche rebuilt as scalable vector artwork',
        'House hours with a live open or closed state',
        'Menu and room details on one continuous scroll',
      ],
      points: ['Brand-matched palette', 'Vector cartouche', 'Live hours'],
      stack: ['HTML', 'CSS', 'JavaScript'],
      footnote: 'Sample concept, built in-house. Not a client deployment.',
    },
  },
]

export const getProject = (slug?: string) => PROJECTS.find((project) => project.slug === slug)
