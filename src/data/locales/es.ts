import type {
  CampoCase,
  ChatMessage,
  FaqItem,
  FeatureTab,
  FooterLink,
  NavItem,
  ProductStep,
  ResultMetric,
  StoryBeat,
  ThesisCard,
} from '../../types'

export const es = {
  meta: {
    lang: 'es',
    ogLocale: 'es_PE',
    intl: 'es-PE',
    title: 'Wayra — Pronóstico de los Andes, valle por valle',
    description:
      'Wayra convierte pronósticos globales de 27 km en mapas de temperatura de 3 km para andinistas y guías de montaña. Hecho por Kairox.',
  },

  ui: {
    pending: 'PENDIENTE',
    skipLink: 'Saltar al contenido',
    mainNavLabel: 'Principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    changeLanguage: 'Cambiar idioma',
    loadingSection: 'Cargando sección…',
    errorTitle: 'Algo falló',
    errorBody: 'Recarga la página. Si el problema continúa, avísanos.',
    reload: 'Recargar',
    scrollHint: 'Desplázate para continuar',
  },

  brand: {
    meaning: 'Wayra (quechua: "viento")',
  },

  nav: {
    items: [
      { id: 'producto', label: 'Producto', href: '#producto' },
      { id: 'manifiesto', label: 'Manifiesto', href: '#manifiesto' },
      { id: 'equipo', label: 'Equipo', href: '#equipo' },
      { id: 'faq', label: 'FAQ', href: '#faq' },
    ] satisfies NavItem[],
    cta: 'Probar demo',
  },

  hero: {
    title: 'El viento de los Andes, valle por valle.',
    subtitle:
      'Wayra convierte pronósticos de 27 km en mapas de 3 km en una fracción de segundo.',
    primaryCta: 'Probar la demo',
    secondaryCta: 'Cómo funciona',
    videoLabel: 'Paisaje andino en movimiento',
  },

  manifiesto: {
    label: '01 · MANIFIESTO',
    lead: 'Las diferencias no aparecen de la nada.',
    highlight:
      'En los Andes el clima cambia cada pocos kilómetros. Hoy una sola cifra describe un valle y un nevado.',
    closing: 'Wayra los distingue.',
    beatLabel: 'Mostrar',
    cue: 'Wayra entra aquí',
    mapLabel: 'Cordillera ilustrativa',
    mapCount: '8 zonas',
    beats: [
      {
        id: 'global',
        title: 'Una cifra para todo',
        description:
          'El GFS entrega una celda de ~27 km. Valle y nevado quedan en el mismo número.',
      },
      {
        id: 'relief',
        title: 'El relieve decide',
        description:
          'Entre 115 y 5,780 m la temperatura puede variar más de 30 °C a la misma hora.',
      },
      {
        id: 'decision',
        title: 'La decisión de subir',
        description:
          'Guías y andinistas necesitan viento y frío en la ruta, no un promedio regional.',
      },
      {
        id: 'late',
        title: 'Cuando ya es tarde',
        description:
          'Sin detalle local, la ventana horaria se pierde. Wayra la anticipa.',
        accent: true,
      },
    ] satisfies StoryBeat[],
    metrics: [
      {
        id: 'resolution',
        label: 'Resolución del mapa',
        value: 27,
        suffix: ' km → 3 km',
      },
      {
        id: 'delta',
        label: 'Diferencia en pocos kilómetros',
        value: 30,
        prefix: '+',
        suffix: ' °C',
      },
      {
        id: 'speed',
        label: 'Tiempo de respuesta',
        value: 'segundos',
        suffix: ', no horas',
      },
    ],
  },

  producto: {
    label: '02 · PRODUCTO',
    eyebrow: 'Wayra en segundos',
    titleParts: ['Entrar.', 'Integrar.'],
    titleHighlight: 'Ver.',
    subtitle: 'Del GFS global al mapa de 3 km que cabe en la decisión de ruta.',
    what: 'Wayra es un downscaling meteorológico con IA: toma el pronóstico global, suma el relieve y entrega temperatura a 3 km.',
    who: 'Pensado para andinistas y guías de la Cordillera Blanca. También sirve a agricultores y municipios cuando el detalle por zona importa.',
    decision: 'Si se sube o no, y a qué hora, según viento y frío en la ruta.',
    cta: 'Abrir Wayra',
    visualPlaceholder: 'Visual de producto (imagen pendiente)',
    videoTour: 'Recorrido del producto',
    videoSlot: 'Aquí va el video',
    steps: [
      {
        id: 'in',
        number: '01',
        title: 'Entra el GFS',
        description: 'Pronóstico global Open-Meteo, celdas de ~27 km, cada 6 h.',
      },
      {
        id: 'model',
        number: '02',
        title: 'La IA suma el relieve',
        description: 'Elevación y contexto orográfico entran al modelo junto al GFS.',
      },
      {
        id: 'out',
        number: '03',
        title: 'Sale el mapa de 3 km',
        description: 'Temperatura local en una fracción de segundo, lista para la ruta.',
      },
    ] satisfies ProductStep[],
    tabs: [
      {
        id: 'ver',
        index: '/01',
        label: 'Ver',
        title: 'Mapa de temperatura a 3 km',
        description:
          'Cada tramo de la ruta con su frío real. Ya no un solo número para valle y cumbre.',
        bullets: [
          'Resolución 3 km sobre Cordillera Blanca',
          'Rango de ejemplo: -12 a 24 °C',
          'Actualización anclada al ciclo GFS',
        ],
      },
      {
        id: 'anticipar',
        index: '/02',
        label: 'Anticipar',
        title: 'Ventana horaria antes de encordarse',
        description:
          'Compara sensación térmica y viento en la ruta para elegir la hora de salida.',
        bullets: [
          'Lectura por tramo, no por región',
          'Alerta cuando el frío cruza un umbral',
          'Sin horas de cómputo de un modelo físico',
        ],
      },
      {
        id: 'actuar',
        index: '/03',
        label: 'Actuar',
        title: 'Decisión clara: subir o esperar',
        description:
          'El mapa se traduce a una recomendación concreta para el equipo en campo.',
        bullets: [
          'Recomendación en lenguaje natural',
          'Opcional en quechua',
          'Confirmación humana siempre',
        ],
      },
    ] satisfies FeatureTab[],
    mockup: {
      route: 'Ruta · Pisco',
      resolution: '3 km',
      mapPlaceholder: 'Mapa de ruta (imagen pendiente)',
      placeholderTag: 'placeholder',
      temperature: 'Temperatura',
      temperatureValue: '-6 °C',
      temperatureNote: 'Cumbre estimada',
      wind: 'Viento',
      windValue: '11 m/s',
      windNote: 'Arista NE',
      window: 'Ventana 04:30–07:00',
    },
  },

  tesis: {
    label: '03 · TESIS',
    eyebrow: 'Nuestra tesis',
    title: 'El detalle de 3 km, sin esperar horas.',
    titleLead: 'El detalle de 3 km, sin esperar',
    titleDim: 'horas.',
    hypothesis: '¿Puede una IA dar el detalle de 3 km en una fracción de segundo?',
    cards: [
      {
        id: 'global',
        title: 'Pronóstico global',
        resolution: '27 km',
        points: [
          'Gratis y frecuente (cada 6 h)',
          'Una sola cifra para valle y nevado',
          'No ve el relieve local',
        ],
        tone: 'muted',
      },
      {
        id: 'physical',
        title: 'Modelo físico regional',
        resolution: '3 km',
        points: ['Ve el relieve', 'Horas de cómputo', 'Requiere especialistas'],
        tone: 'accent',
      },
    ] satisfies ThesisCard[],
    architecture: {
      label: 'Arquitectura',
      steps: [
        { title: 'GFS + relieve', caption: 'Open-Meteo · elevación' },
        { title: 'Modelo IA', caption: 'entrenado a 3 km' },
        { title: 'Mapa 3 km', caption: 'temperatura local' },
      ],
      note: 'El modelo se entrena con datos de referencia a 3 km. En uso recibe el GFS de Open-Meteo como entrada y el relieve; no se reentrena con GFS.',
    },
    results: [
      {
        id: 'score',
        label: 'Puntaje del modelo vs. línea base (~0.40)',
        hint: 'Reemplazar con la métrica real del experimento.',
      },
      {
        id: 'inference',
        label: 'Tiempo de inferencia',
        hint: 'Medir en el entorno de demo y actualizar.',
      },
      {
        id: 'range',
        label: 'Rango de temperatura (ejemplo)',
        hint: 'Salida a 3 km · 24 jun 2024, 06:00 Lima',
      },
    ] satisfies ResultMetric[],
    slider: {
      ariaLabel: 'Comparador antes y después del downscaling',
      beforeLabel: 'Entrada GFS · 27 km',
      afterLabel: 'Salida Wayra · 3 km',
      beforePlaceholder: 'Imagen GFS 27 km (pendiente)',
      afterPlaceholder: 'Imagen Wayra 3 km (pendiente)',
    },
    exampleCaption:
      'Ejemplo: 24 de junio de 2024, 6:00 a. m. (Lima). Entrada -7 a 16 °C (27 km). Salida -12 a 24 °C (3 km).',
    githubLabel: 'Ver repositorio',
  },

  asistente: {
    label: '04 · ASISTENTE',
    eyebrow: 'Tu lectura del mapa',
    name: 'Wayra.',
    title: 'Del mapa a la recomendación.',
    subtitle:
      'Un asistente en lenguaje natural traduce temperatura y viento a una ventana horaria concreta. También puede responder en quechua.',
    mediaSlot: 'Aquí va el video o la imagen',
    points: [
      {
        id: 'fundamento',
        title: 'Con el mapa',
        description: 'Se apoya en la salida de 3 km, no en promedios regionales.',
      },
      {
        id: 'contexto',
        title: 'Con la ruta',
        description: 'Conoce tramos, elevación y la pregunta que importó al equipo.',
      },
      {
        id: 'decision',
        title: 'Tú decides',
        description: 'Propone una ventana. No sustituye el criterio del guía.',
      },
    ],
    messages: [
      { id: 'm1', role: 'user', content: '¿Puedo subir al Pisco mañana?' },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'Ventana sugerida: 04:30–07:00. Viento moderado en la arista; sensación térmica cerca de -8 °C en cumbre. Mejor salir temprano y evitar la tarde.',
      },
      {
        id: 'm3',
        role: 'assistant',
        content:
          'Recomendación: sí, con salida temprana y capas cortaviento. Si el viento supera el umbral en la arista, retrasar.',
      },
    ] satisfies ChatMessage[],
    chat: {
      title: 'Asistente Wayra',
      subtitle: 'Lenguaje natural · mapa 3 km',
      placeholder: 'Pregunta sobre tu ruta…',
    },
  },

  campo: {
    label: '05 · CAMPO',
    eyebrow: 'Wayra en campo',
    title: 'La decisión, donde importa.',
    titleLead: 'La decisión, donde',
    titleDim: 'importa.',
    subtitle: 'Casos reales donde el detalle de 3 km cambia la llamada del día.',
    cases: [
      {
        id: 'andinistas',
        title: 'Andinistas y guías',
        description: 'Viento y frío en la ruta: si se sube, y a qué hora.',
        highlight: true,
      },
      {
        id: 'agricultores',
        title: 'Agricultores',
        description: 'Alerta de heladas por zona, no por provincia entera.',
      },
      {
        id: 'municipios',
        title: 'Municipios',
        description: 'Reportes de riesgo térmico por distrito.',
      },
    ] satisfies CampoCase[],
    spotlight: {
      zoneLabel: 'Zona',
      timeLabel: 'Hora',
      decisionLabel: 'Decisión',
      zone: 'Cordillera Blanca · Áncash',
      time: '24 jun 2024 · 06:00 Lima',
      decision: 'Salida temprana al Pisco; evitar la arista después de las 09:00.',
    },
    imagePlaceholder: 'Imagen de caso',
    imageTag: 'placeholder vacío',
  },

  equipo: {
    label: 'EL EQUIPO',
    title: 'El equipo detrás de Wayra',
    subtitle: 'Kairox construye Wayra para quienes leen el viento en los Andes.',
    photoAlt: 'Foto de',
    emailLabel: 'Correo de',
    linkedinLabel: 'LinkedIn de',
  },

  faq: {
    label: 'FAQ',
    title: 'Preguntas frecuentes.',
    items: [
      {
        id: 'data',
        question: '¿De dónde sale la data?',
        answer:
          'En producción, Wayra recibe el pronóstico global GFS vía Open-Meteo y lo combina con el relieve. El modelo se entrenó con datos de referencia a 3 km; el GFS es solo entrada en inferencia, no se usa para reentrenarlo.',
      },
      {
        id: 'precision',
        question: '¿Qué tan precisa es?',
        answer:
          'Todavía no publicamos una cifra definitiva. Cuando el experimento esté cerrado, el puntaje frente a la línea base (~0.40) aparecerá aquí. Mientras tanto, tratamos cualquier número no medido como PENDIENTE.',
      },
      {
        id: 'senamhi',
        question: '¿Reemplaza a SENAMHI o a un modelo físico?',
        answer:
          'No. Wayra no sustituye a un servicio oficial ni a un modelo físico regional. Acelera un mapa local a 3 km para decisiones de ruta; la autoridad operativa y la validación en campo siguen siendo tuyas.',
      },
      {
        id: 'latency',
        question: '¿Cuánto demora?',
        answer:
          'La inferencia está pensada para completarse en una fracción de segundo. El tiempo exacto medido en el entorno de demo se publicará cuando esté disponible (hoy: PENDIENTE).',
      },
      {
        id: 'outside',
        question: '¿Funciona fuera de la zona de entrenamiento?',
        answer:
          'El ejemplo actual cubre de valles de la costa a la Cordillera Blanca. Fuera de esa zona el comportamiento no está validado; lo diremos con claridad antes de ampliar la cobertura.',
      },
      {
        id: 'local',
        question: '¿Cómo lo corro en local?',
        answer:
          'Clona el repositorio (enlace en Tesis), configura VITE_API_URL si tienes backend y ejecuta npm install && npm run dev. Sin API, la landing cae a modo mock automáticamente para que la demo no se rompa.',
      },
    ] satisfies FaqItem[],
  },

  demo: {
    label: 'DEMO',
    title: 'Probar Wayra',
    subtitle: 'La demo se conecta al backend si está disponible; si no, usa modo mock.',
    loading: 'Cargando demo…',
    error: 'No se pudo cargar la demo.',
    sourceLabel: 'Fuente',
    generatedLabel: 'Generado',
    health: {
      connected: 'API conectada',
      noUrl: 'Sin VITE_API_URL · modo mock activo',
      unreachable: 'API no responde · modo mock activo',
    },
  },

  footer: {
    description: 'Downscaling meteorológico con IA para los Andes.',
    madeBy: 'Hecho por Kairox',
    productTitle: 'Producto',
    companyTitle: 'Empresa',
    linksTitle: 'Enlaces',
    contactLabel: 'Contacto',
    links: [
      { id: 'github', label: 'GitHub' },
      { id: 'demo', label: 'Demo' },
      { id: 'video', label: 'Video' },
    ] satisfies FooterLink[],
  },
}

export type Content = typeof es
