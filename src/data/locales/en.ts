import type { Content } from './es'

export const en: Content = {
  meta: {
    lang: 'en',
    ogLocale: 'en_US',
    intl: 'en-US',
    title: 'Wayra — Andean weather forecasts, valley by valley',
    description:
      'Wayra turns global 27 km forecasts into 3 km temperature maps for mountaineers and mountain guides. Made by Kairox.',
  },

  ui: {
    pending: 'PENDING',
    skipLink: 'Skip to content',
    mainNavLabel: 'Main',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    changeLanguage: 'Change language',
    loadingSection: 'Loading section…',
    errorTitle: 'Something went wrong',
    errorBody: 'Reload the page. If the problem continues, let us know.',
    reload: 'Reload',
    scrollHint: 'Scroll to continue',
  },

  brand: {
    meaning: 'Wayra (Quechua: "wind")',
  },

  nav: {
    items: [
      { id: 'producto', label: 'Product', href: '#producto' },
      { id: 'manifiesto', label: 'Manifesto', href: '#manifiesto' },
      { id: 'equipo', label: 'Team', href: '#equipo' },
      { id: 'faq', label: 'FAQ', href: '#faq' },
    ],
    cta: 'Try demo',
  },

  hero: {
    title: 'The wind of the Andes, valley by valley.',
    subtitle:
      'Wayra turns 27 km forecasts into 3 km maps in a fraction of a second.',
    primaryCta: 'Try the demo',
    secondaryCta: 'How it works',
    videoLabel: 'Andean landscape in motion',
  },

  manifiesto: {
    label: '01 · MANIFESTO',
    lead: 'Differences do not appear out of nowhere.',
    highlight:
      'In the Andes the weather changes every few kilometers. Today a single number describes a valley and a snow peak.',
    closing: 'Wayra tells them apart.',
    beatLabel: 'Show',
    cue: 'Wayra steps in here',
    mapLabel: 'Illustrative range',
    mapCount: '8 zones',
    beats: [
      {
        id: 'global',
        title: 'One number for everything',
        description:
          'GFS delivers a ~27 km cell. Valley and snow peak end up with the same number.',
      },
      {
        id: 'relief',
        title: 'Relief decides',
        description:
          'Between 115 and 5,780 m the temperature can vary by more than 30 °C at the same hour.',
      },
      {
        id: 'decision',
        title: 'The decision to climb',
        description:
          'Guides and mountaineers need wind and cold on the route, not a regional average.',
      },
      {
        id: 'late',
        title: 'When it is already too late',
        description:
          'Without local detail, the time window is lost. Wayra anticipates it.',
        accent: true,
      },
    ],
    metrics: [
      {
        id: 'resolution',
        label: 'Map resolution',
        value: 27,
        suffix: ' km → 3 km',
      },
      {
        id: 'delta',
        label: 'Difference within a few kilometers',
        value: 30,
        prefix: '+',
        suffix: ' °C',
      },
      {
        id: 'speed',
        label: 'Response time',
        value: 'seconds',
        suffix: ', not hours',
      },
    ],
  },

  producto: {
    label: '02 · PRODUCT',
    eyebrow: 'Wayra in seconds',
    titleParts: ['Ingest.', 'Integrate.'],
    titleHighlight: 'See.',
    subtitle: 'From global GFS to the 3 km map that fits the route decision.',
    what: 'Wayra is AI-based meteorological downscaling: it takes the global forecast, adds the terrain, and delivers temperature at 3 km.',
    who: 'Built for mountaineers and guides in the Cordillera Blanca. It also serves farmers and municipalities when zone-level detail matters.',
    decision: 'Whether to climb or not, and at what time, based on wind and cold on the route.',
    cta: 'Open Wayra',
    visualPlaceholder: 'Product visual (image pending)',
    videoTour: 'Product tour',
    videoSlot: 'Video goes here',
    steps: [
      {
        id: 'in',
        number: '01',
        title: 'GFS comes in',
        description: 'Global Open-Meteo forecast, ~27 km cells, every 6 h.',
      },
      {
        id: 'model',
        number: '02',
        title: 'AI adds the terrain',
        description: 'Elevation and orographic context enter the model alongside GFS.',
      },
      {
        id: 'out',
        number: '03',
        title: 'The 3 km map comes out',
        description: 'Local temperature in a fraction of a second, ready for the route.',
      },
    ],
    tabs: [
      {
        id: 'ver',
        index: '/01',
        label: 'See',
        title: 'Temperature map at 3 km',
        description:
          'Every stretch of the route with its real cold. No more single number for valley and summit.',
        bullets: [
          '3 km resolution over the Cordillera Blanca',
          'Example range: -12 to 24 °C',
          'Updates follow the GFS cycle',
        ],
      },
      {
        id: 'anticipar',
        index: '/02',
        label: 'Anticipate',
        title: 'Time window before roping up',
        description:
          'Compare wind chill and wind on the route to pick the departure time.',
        bullets: [
          'Reading per stretch, not per region',
          'Alert when the cold crosses a threshold',
          'No hours of compute like a physical model',
        ],
      },
      {
        id: 'actuar',
        index: '/03',
        label: 'Act',
        title: 'Clear decision: climb or wait',
        description:
          'The map becomes a concrete recommendation for the team in the field.',
        bullets: [
          'Plain-language recommendation',
          'Optional in Quechua',
          'Human confirmation always',
        ],
      },
    ],
    mockup: {
      route: 'Route · Pisco',
      resolution: '3 km',
      mapPlaceholder: 'Route map (image pending)',
      placeholderTag: 'placeholder',
      temperature: 'Temperature',
      temperatureValue: '-6 °C',
      temperatureNote: 'Estimated summit',
      wind: 'Wind',
      windValue: '11 m/s',
      windNote: 'NE ridge',
      window: 'Window 04:30–07:00',
    },
  },

  tesis: {
    label: '03 · THESIS',
    eyebrow: 'Our thesis',
    title: '3 km detail, without waiting hours.',
    titleLead: '3 km detail, without waiting',
    titleDim: 'hours.',
    hypothesis: 'Can an AI deliver 3 km detail in a fraction of a second?',
    cards: [
      {
        id: 'global',
        title: 'Global forecast',
        resolution: '27 km',
        points: [
          'Free and frequent (every 6 h)',
          'A single number for valley and snow peak',
          'Does not see local relief',
        ],
        tone: 'muted',
      },
      {
        id: 'physical',
        title: 'Regional physical model',
        resolution: '3 km',
        points: ['Sees the terrain', 'Hours of compute', 'Requires specialists'],
        tone: 'accent',
      },
    ],
    architecture: {
      label: 'Architecture',
      steps: [
        { title: 'GFS + terrain', caption: 'Open-Meteo · elevation' },
        { title: 'AI model', caption: 'trained at 3 km' },
        { title: '3 km map', caption: 'local temperature' },
      ],
      note: 'The model is trained on 3 km reference data. In use it receives Open-Meteo GFS as input plus the terrain; it is not retrained with GFS.',
    },
    results: [
      {
        id: 'score',
        label: 'Model score vs. baseline (~0.40)',
        hint: 'Replace with the real experiment metric.',
      },
      {
        id: 'inference',
        label: 'Inference time',
        hint: 'Measure in the demo environment and update.',
      },
      {
        id: 'range',
        label: 'Temperature range (example)',
        hint: '3 km output · Jun 24, 2024, 06:00 Lima',
      },
    ],
    slider: {
      ariaLabel: 'Before and after downscaling comparison',
      beforeLabel: 'GFS input · 27 km',
      afterLabel: 'Wayra output · 3 km',
      beforePlaceholder: 'GFS 27 km image (pending)',
      afterPlaceholder: 'Wayra 3 km image (pending)',
    },
    exampleCaption:
      'Example: June 24, 2024, 6:00 a.m. (Lima). Input -7 to 16 °C (27 km). Output -12 to 24 °C (3 km).',
    githubLabel: 'View repository',
  },

  asistente: {
    label: '04 · ASSISTANT',
    eyebrow: 'Your reading of the map',
    name: 'Wayra.',
    title: 'From the map to the recommendation.',
    subtitle:
      'A natural-language assistant turns temperature and wind into a concrete time window. It can also answer in Quechua.',
    mediaSlot: 'Video or image goes here',
    points: [
      {
        id: 'fundamento',
        title: 'With the map',
        description: 'It relies on the 3 km output, not on regional averages.',
      },
      {
        id: 'contexto',
        title: 'With the route',
        description: 'It knows stretches, elevation, and the question that mattered to the team.',
      },
      {
        id: 'decision',
        title: 'You decide',
        description: 'It proposes a window. It does not replace the guide’s judgment.',
      },
    ],
    messages: [
      { id: 'm1', role: 'user', content: 'Can I climb Pisco tomorrow?' },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'Suggested window: 04:30–07:00. Moderate wind on the ridge; wind chill near -8 °C at the summit. Better to leave early and avoid the afternoon.',
      },
      {
        id: 'm3',
        role: 'assistant',
        content:
          'Recommendation: yes, with an early start and windproof layers. If wind exceeds the threshold on the ridge, delay.',
      },
    ],
    chat: {
      title: 'Wayra assistant',
      subtitle: 'Natural language · 3 km map',
      placeholder: 'Ask about your route…',
    },
  },

  campo: {
    label: '05 · FIELD',
    eyebrow: 'Wayra in the field',
    title: 'The decision, where it matters.',
    titleLead: 'The decision, where it',
    titleDim: 'matters.',
    subtitle: 'Real cases where 3 km detail changes the call of the day.',
    cases: [
      {
        id: 'andinistas',
        title: 'Mountaineers and guides',
        description: 'Wind and cold on the route: whether to climb, and at what time.',
        highlight: true,
      },
      {
        id: 'agricultores',
        title: 'Farmers',
        description: 'Frost alerts by zone, not by entire province.',
      },
      {
        id: 'municipios',
        title: 'Municipalities',
        description: 'Thermal risk reports by district.',
      },
    ],
    spotlight: {
      zoneLabel: 'Zone',
      timeLabel: 'Time',
      decisionLabel: 'Decision',
      zone: 'Cordillera Blanca · Áncash',
      time: 'Jun 24, 2024 · 06:00 Lima',
      decision: 'Early start on Pisco; avoid the ridge after 09:00.',
    },
    imagePlaceholder: 'Case image',
    imageTag: 'empty placeholder',
  },

  equipo: {
    label: 'THE TEAM',
    title: 'The team behind Wayra',
    subtitle: 'Kairox builds Wayra for those who read the wind in the Andes.',
    photoAlt: 'Photo of',
    emailLabel: 'Email of',
    linkedinLabel: 'LinkedIn of',
  },

  faq: {
    label: 'FAQ',
    title: 'Frequently asked questions.',
    items: [
      {
        id: 'data',
        question: 'Where does the data come from?',
        answer:
          'In production, Wayra receives the global GFS forecast via Open-Meteo and combines it with terrain. The model was trained on 3 km reference data; GFS is only an input at inference time and is not used to retrain it.',
      },
      {
        id: 'precision',
        question: 'How accurate is it?',
        answer:
          'We have not published a final figure yet. Once the experiment is closed, the score against the baseline (~0.40) will appear here. Until then, any unmeasured number is treated as PENDING.',
      },
      {
        id: 'senamhi',
        question: 'Does it replace SENAMHI or a physical model?',
        answer:
          'No. Wayra does not replace an official service or a regional physical model. It speeds up a local 3 km map for route decisions; operational authority and field validation remain yours.',
      },
      {
        id: 'latency',
        question: 'How long does it take?',
        answer:
          'Inference is designed to complete in a fraction of a second. The exact time measured in the demo environment will be published when available (today: PENDING).',
      },
      {
        id: 'outside',
        question: 'Does it work outside the training area?',
        answer:
          'The current example covers coastal valleys up to the Cordillera Blanca. Outside that area behavior is not validated; we will say so clearly before expanding coverage.',
      },
      {
        id: 'local',
        question: 'How do I run it locally?',
        answer:
          'Clone the repository (link in Thesis), set VITE_API_URL if you have a backend, and run npm install && npm run dev. Without an API, the landing falls back to mock mode automatically so the demo never breaks.',
      },
    ],
  },

  demo: {
    label: 'DEMO',
    title: 'Try Wayra',
    subtitle: 'The demo connects to the backend when available; otherwise it uses mock mode.',
    loading: 'Loading demo…',
    error: 'Could not load the demo.',
    sourceLabel: 'Source',
    generatedLabel: 'Generated',
    health: {
      connected: 'API connected',
      noUrl: 'No VITE_API_URL · mock mode active',
      unreachable: 'API not responding · mock mode active',
    },
  },

  footer: {
    description: 'AI-based meteorological downscaling for the Andes.',
    madeBy: 'Made by Kairox',
    productTitle: 'Product',
    companyTitle: 'Company',
    linksTitle: 'Links',
    contactLabel: 'Contact',
    links: [
      { id: 'github', label: 'GitHub' },
      { id: 'demo', label: 'Demo' },
      { id: 'video', label: 'Video' },
    ],
  },
}
