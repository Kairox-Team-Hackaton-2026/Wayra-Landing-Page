/** Ids de sección en el orden de la página. Las etiquetas viven en data/locales. */
export const sectionIds = [
  'manifiesto',
  'producto',
  'tesis',
  'asistente',
  'campo',
  'equipo',
  'faq',
] as const

/** Enlaces externos. null = pendiente: la UI lo muestra como PENDIENTE. */
export const externalLinks: {
  github: string | null
  video: string | null
  contact: string | null
} = {
  github: null,
  video: null,
  contact: null,
}
