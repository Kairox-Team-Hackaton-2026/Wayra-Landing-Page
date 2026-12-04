import type { Content } from './es'

/** Runasimi qillqa: qhichwa simi (kimsa unanchayuq). Suti-suti kaqkunaqa kastilla simipiraq. */
export const qu: Content = {
  meta: {
    lang: 'qu',
    ogLocale: 'qu_PE',
    intl: 'qu-PE',
    title: 'Wayra — Antikunapa willaynin, qhichwa qhichwapi',
    description:
      'Wayraqa 27 km pacha willayta 3 km temperatura saywaman tikran, urqu wichariqkunapaq, pusaqkunapaq ima. Kairox ruran.',
  },

  ui: {
    pending: 'SUYASQA',
    skipLink: 'Ima kaqman haykuy',
    mainNavLabel: 'Hatun',
    openMenu: 'Akllanakuyta kichay',
    closeMenu: 'Akllanakuyta wichqay',
    changeLanguage: 'Simita tikray',
    loadingSection: 'Rakiyta apamuchkan…',
    errorTitle: 'Imapas pantarun',
    errorBody: "P'anqata musuqmanta kichay. Mana allinchakuptinqa, willawayku.",
    reload: 'Musuqmanta kichay',
    scrollHint: 'Urayman suchuy, hinallata purinaykipaq',
  },

  brand: {
    meaning: 'Wayraqa runasimipi wayra ninmi',
  },

  nav: {
    items: [
      { id: 'producto', label: 'Rurasqa', href: '#producto' },
      { id: 'manifiesto', label: 'Rimay', href: '#manifiesto' },
      { id: 'equipo', label: 'Huñu', href: '#equipo' },
      { id: 'faq', label: 'Tapukuy', href: '#faq' },
    ],
    cta: 'Demota malliy',
  },

  hero: {
    title: 'Antikunapa wayran, qhichwa qhichwapi.',
    subtitle: 'Wayraqa 27 km willayta 3 km saywaman huk ratullapi tikran.',
    primaryCta: 'Demota malliy',
    secondaryCta: 'Imayna llamkan',
    videoLabel: "Antikunapa siq'in kuyuchkan",
  },

  manifiesto: {
    label: '01 · RIMAY',
    lead: 'Hukniraq kaykunaqa mana qunqayllamanta rikurinchu.',
    highlight:
      "Antikunapi pachaqa sapa iskay kimsa kilumitrupi hukniraynin. Kunan huk yupaylla qhichwata, rit'i urqutapas willan.",
    closing: 'Wayraqa huknirayninta riqsin.',
    beatLabel: 'Qhaway',
    cue: 'Wayra kaypi haykun',
    mapLabel: "Siq'isqa anti",
    mapCount: '8 suyu',
    beats: [
      {
        id: 'global',
        title: 'Huk yupaylla llapapaq',
        description:
          "GFS ~27 km kanchata qun. Qhichwapas, rit'i urqupas huk yupayllapi qhipan.",
      },
      {
        id: 'relief',
        title: 'Allpa qata akllan',
        description:
          '115 manta 5 780 m kama temperatura 30 °C aswan hukniray kanman, huk horallapi.',
      },
      {
        id: 'decision',
        title: 'Wichanapaq akllay',
        description:
          'Pusaqkunapas, urqu wichariqkunapas ñanpi wayrata, chirita munanku, manataq suyu chawpinchayta.',
      },
      {
        id: 'late',
        title: "P'isiyaptinña",
        description: "Suyu sut'i kaynin mana kaqtin, hora kichkana chinkan. Wayraqa ñawpaqta riqsin.",
        accent: true,
      },
    ],
    metrics: [
      {
        id: 'resolution',
        label: 'Saywapa sut\'i kaynin',
        value: 27,
        suffix: ' km → 3 km',
      },
      {
        id: 'delta',
        label: 'Iskay kimsa kilumitrupi hukniraq kay',
        value: 30,
        prefix: '+',
        suffix: ' °C',
      },
      {
        id: 'speed',
        label: 'Kutichiypa pachan',
        value: 'ratukuna',
        suffix: ', manataq horakuna',
      },
    ],
  },

  producto: {
    label: '02 · RURASQA',
    eyebrow: 'Wayra ratukunapi',
    titleParts: ['Haykuy.', 'Huñuy.'],
    titleHighlight: 'Qhaway.',
    subtitle: "Llapa suyupa GFS nisqanmanta 3 km saywakama, ñan akllaypi chayananpaq.",
    what: "Wayraqa IA nisqawan pacha willayta aswan sut'iman tikran: llapa suyu willayta hap'in, allpa qatata yapan, 3 km temperaturata qun.",
    who: "Yuyaypi Yuraq Urqupa wichariqkunapaq, pusaqkunapaq. Allpa llamkaqkunapaq, llaqtapaq ima llamkan, suyu sut'i kaynin munasqa kaptin.",
    decision: 'Wichana, manachu, hayk\'aqta, ñanpi wayraman, chiriman hina.',
    cta: 'Wayrata kichay',
    visualPlaceholder: 'Rurasqapa qhawana (siq\'i suyachkan)',
    videoTour: 'Rurasqapa puriynin',
    videoSlot: 'Kaypi videoyaqa kanqa',
    steps: [
      {
        id: 'in',
        number: '01',
        title: 'GFS haykun',
        description: 'Open-Meteo pacha willay, ~27 km kanchakuna, sapa 6 h.',
      },
      {
        id: 'model',
        number: '02',
        title: 'IA allpa qatata yapan',
        description: 'Hanaq kaypas, urqupa rikch\'ayninpas GFS wan kuska modeloman haykun.',
      },
      {
        id: 'out',
        number: '03',
        title: '3 km saywa lluqsin',
        description: 'Kay suyu temperatura huk ratullapi, ñanpaq listu.',
      },
    ],
    tabs: [
      {
        id: 'ver',
        index: '/01',
        label: 'Qhaway',
        title: '3 km temperatura saywa',
        description:
          "Sapa ñan rakinpi chiqaq chirin. Mananña huk yupaylla qhichwapaq, puntapaq ima.",
        bullets: [
          "3 km sut'i kay, Yuraq Urqupi",
          'Rikch\'ay: -12 manta 24 °C kama',
          'Musuqyayqa GFS muyuyman watasqa',
        ],
      },
      {
        id: 'anticipar',
        index: '/02',
        label: "Ñawpaqta riqsiy",
        title: 'Waskaykunanpaq ñawpaq hora kichkana',
        description:
          "Ñanpi q\'uñi-chiri musyasqata, wayrata ima tupan, lluqsiy horata akllanapaq.",
        bullets: [
          "Raki raki qhaway, manataq llapa suyuta",
          "Willay, chiri saywata yallispa",
          "Mana fisiku modelopa hora yupayninwan",
        ],
      },
      {
        id: 'actuar',
        index: '/03',
        label: 'Ruray',
        title: "Sut'i akllay: wichay icha suyay",
        description: 'Saywaqa chakra huñupaq chiqaq yuyayman tikrakun.',
        bullets: [
          'Yuyayqa runa simipi',
          'Munaspapas runasimipi',
          'Runapa chiqaqchaynin wiñay',
        ],
      },
    ],
    mockup: {
      route: 'Ñan · Pisco',
      resolution: '3 km',
      mapPlaceholder: "Ñan saywa (siq'i suyachkan)",
      placeholderTag: 'suyasqa',
      temperature: 'Temperatura',
      temperatureValue: '-6 °C',
      temperatureNote: 'Punta yupasqa',
      wind: 'Wayra',
      windValue: '11 m/s',
      windNote: 'NE qhipa',
      window: 'Kichkana 04:30–07:00',
    },
  },

  tesis: {
    label: '03 · YUYAY',
    eyebrow: 'Nuqayku yuyaynin',
    title: '3 km sut\'i kay, horakunata mana suyaspalla.',
    titleLead: '3 km sut\'i kay, mana suyaspalla',
    titleDim: 'horakunata.',
    hypothesis: 'IA hukninchu 3 km sut\'i kayta huk ratullapi quyta atinman?',
    cards: [
      {
        id: 'global',
        title: 'Llapa suyu willay',
        resolution: '27 km',
        points: [
          'Qispilla, sapa 6 h',
          "Huk yupaylla qhichwapaq, rit'i urqupaq ima",
          'Mana kay suyu allpa qatata rikunchu',
        ],
        tone: 'muted',
      },
      {
        id: 'physical',
        title: 'Suyu fisiku modeli',
        resolution: '3 km',
        points: ['Allpa qatata rikun', 'Yupaypa horankuna', 'Yachaqkunata munan'],
        tone: 'accent',
      },
    ],
    architecture: {
      label: "Imayna ruwasqa",
      steps: [
        { title: 'GFS + allpa qata', caption: 'Open-Meteo · hanaq kay' },
        { title: 'IA modeli', caption: '3 km pi yachachisqa' },
        { title: '3 km saywa', caption: 'kay suyu temperatura' },
      ],
      note: 'Modeliqa 3 km qhaway willaywan yachachisqa. Llamkachkaspapas Open-Meteo GFS nisqata, allpa qatata hap\'in; manataq GFS wan musuqmanta yachachikunchu.',
    },
    results: [
      {
        id: 'score',
        label: 'Modelipa yupaynin, qallariy saywaman hina (~0.40)',
        hint: 'Llank\'aypa chiqaq yupayninwan rantiy.',
      },
      {
        id: 'inference',
        label: 'Yuyaypa pachan',
        hint: 'Demo muyupi tupuypas, chaymanta musuqyay.',
      },
      {
        id: 'range',
        label: 'Temperatura saywa (rikch\'ay)',
        hint: '3 km lluqsiy · 24 hun 2024, 06:00 Lima',
      },
    ],
    slider: {
      ariaLabel: 'Ñawpaqta, qhipata downscaling qhawachiq',
      beforeLabel: 'GFS haykuy · 27 km',
      afterLabel: 'Wayra lluqsiy · 3 km',
      beforePlaceholder: "GFS 27 km siq'i (suyachkan)",
      afterPlaceholder: "Wayra 3 km siq'i (suyachkan)",
    },
    exampleCaption:
      "Rikch'ay: 24 hunyu 2024, 6:00 a.m. (Lima). Haykuy -7 manta 16 °C (27 km). Lluqsiy -12 manta 24 °C (3 km).",
    githubLabel: 'Waqaychasqata qhaway',
  },

  asistente: {
    label: '04 · YANAPAQ',
    eyebrow: 'Saywapa ñawiyki',
    name: 'Wayra.',
    title: 'Saywamanta yuyayman.',
    subtitle:
      "Runa simi yanapaqqa temperaturata, wayrata huk hora kichkaman tikran. Runasimipipas kutichiyta atin.",
    mediaSlot: "Kaypi video icha siq'i kanqa",
    points: [
      {
        id: 'fundamento',
        title: 'Saywawan',
        description: "3 km lluqsiypi sayan, manataq suyu chawpinchaypi.",
      },
      {
        id: 'contexto',
        title: 'Ñanwan',
        description: 'Rakin, hanaq kayta, huñu tapusqantapas riqsin.',
      },
      {
        id: 'decision',
        title: 'Qam akllanki',
        description: 'Huk kichkanata nin. Mana pusaqpa yuyayninta rantinchu.',
      },
    ],
    messages: [
      { id: 'm1', role: 'user', content: 'Pachariw Pisco urquman wichayta atinichu?' },
      {
        id: 'm2',
        role: 'assistant',
        content:
          "Yuyasqa kichkana: 04:30–07:00. Qhipapi chawpi wayra; puntapi q'uñi-chiri musyasqa -8 °C hina. Allinmi tutamanta lluqsiy, sukhata saqiy.",
      },
      {
        id: 'm3',
        role: 'assistant',
        content:
          "Yuyay: arí, tutamanta lluqsispa, wayra hark'aq p'achawan. Wayra qhipapi saywata yalliptinqa, suyay.",
      },
    ],
    chat: {
      title: 'Wayra yanapaq',
      subtitle: 'Runa simi · 3 km saywa',
      placeholder: 'Ñankiymanta tapuy…',
    },
  },

  campo: {
    label: '05 · CHAKRA',
    eyebrow: 'Wayra chakrallaqta',
    title: 'Akllay, maypi munasqa kaptin.',
    titleLead: 'Akllay, maypi',
    titleDim: 'munasqa.',
    subtitle: "Chiqaq kaqkuna, 3 km sut'i kay p'unchaw akllayta tikraq.",
    cases: [
      {
        id: 'andinistas',
        title: 'Urqu wichariqkuna, pusaqkuna',
        description: 'Ñanpi wayra, chiri: wichana, manachu, hayk\'aqta.',
        highlight: true,
      },
      {
        id: 'agricultores',
        title: 'Allpa llamkaqkuna',
        description: "Qasa willay suyu suyu, manataq llapa llaqtata.",
      },
      {
        id: 'municipios',
        title: 'Llaqtakuna',
        description: 'Distritupi chiri manchay willakuykuna.',
      },
    ],
    spotlight: {
      zoneLabel: 'Suyu',
      timeLabel: 'Hora',
      decisionLabel: 'Akllay',
      zone: 'Yuraq Urqu · Anqash',
      time: '24 hun 2024 · 06:00 Lima',
      decision: "Pisco man tutamanta lluqsiy; 09:00 qhipata qhipata saqiy.",
    },
    imagePlaceholder: "Kaqpa siq'in",
    imageTag: 'ch\'usaq suyasqa',
  },

  equipo: {
    label: 'HUÑU',
    title: 'Wayrapa qhipanpi kaq huñu',
    subtitle: 'Kairox Wayrata ruran, Antikunapi wayrata ñawiqkunapaq.',
    photoAlt: "Siq'in",
    emailLabel: 'Qillqa',
    linkedinLabel: 'LinkedIn',
  },

  faq: {
    label: 'TAPUKUY',
    title: 'Sapa kuti tapukuykuna.',
    items: [
      {
        id: 'data',
        question: 'Maymanta willay hamun?',
        answer:
          "Llamkachkaspapas Wayraqa GFS pacha willayta Open-Meteo nisqawan hap'in, allpa qatawan huñun. Modeliqa 3 km qhaway willaywan yachachisqa; GFS qa haykuylla, manataq musuq yachachinapaqchu.",
      },
      {
        id: 'precision',
        question: 'Hayk\'a chiqaqmi?',
        answer:
          "Manaraq huk chiqaq yupayta uyanchu. Llank'ay wichq\'akuptin, qallariy saywaman hina yupay (~0.40) kaypi rikurinqa. Chaykama, mana tupusqa yupayqa SUYASQA hinam.",
      },
      {
        id: 'senamhi',
        question: 'SENAMHI ta icha fisiku modelota rantinchu?',
        answer:
          "Manam. Wayraqa mana kamachiq llamkayta, mana suyupa fisiku modelontapas rantinchu. 3 km kay suyu saywata utqayllachin, ñan akllaypaq; kamachiy, chakra chiqaqchaypas qampaqraqmi.",
      },
      {
        id: 'latency',
        question: 'Hayk\'a unayta?',
        answer:
          "Yuyayqa huk ratupa rakinpi tukukunanpaq yuyasqa. Demo muyupi tupusqa chiqaq pachaqa, kanña kaptin, uyanchikunqa (kunan: SUYASQA).",
      },
      {
        id: 'outside',
        question: 'Yachachisqa suyumanta hawa llamkanchu?',
        answer:
          "Kunan rikch'ayqa lamar qhichwakunamanta Yuraq Urqukama. Chay suyumanta hawaqa manaraq chiqaqchasqachu; willasunmi, astawan hatunchayta munaspa.",
      },
      {
        id: 'local',
        question: 'Imaynata kaypi purichini?',
        answer:
          "Waqaychasqata uraykachiy (t\'inkiy Yuyaypi kachkan), VITE_API_URL ta churay backend niyki kaptin, chaymanta npm install && npm run dev nisqata purichiy. API mana kaptinqa, p'anqaqa kikinmanta mock muyuman urmaykun, demo ama pakikunanpaq.",
      },
    ],
  },

  demo: {
    label: 'DEMO',
    title: 'Wayrata malliy',
    subtitle: 'Demoqa backend man qatiqtin tinkin; mana kaptinqa, mock muyuta hap\'in.',
    loading: 'Demota apamuchkan…',
    error: 'Demoqa mana apamukurqanchu.',
    sourceLabel: 'Pukyu',
    generatedLabel: 'Rurasqa',
    health: {
      connected: 'API tinkisqa',
      noUrl: 'Mana VITE_API_URL · mock muyu kichasqa',
      unreachable: 'API mana kutichinchu · mock muyu kichasqa',
    },
  },

  footer: {
    description: 'IA nisqawan pacha willayta aswan sut\'iman tikray, Antikunapaq.',
    madeBy: 'Kairox ruran',
    productTitle: 'Rurasqa',
    companyTitle: 'Huñu',
    linksTitle: "T'inkikuna",
    contactLabel: 'Rimay',
    links: [
      { id: 'github', label: 'GitHub' },
      { id: 'demo', label: 'Demo' },
      { id: 'video', label: 'Video' },
    ],
  },
}
