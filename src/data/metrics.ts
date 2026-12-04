import type { ResultId } from '../types'

/**
 * Único lugar para las cifras de resultados.
 * null = no medido todavía → la UI muestra "PENDIENTE".
 */
export const resultValues: Record<ResultId, string | null> = {
  score: null,
  inference: null,
  range: '-12 … 24 °C',
}
