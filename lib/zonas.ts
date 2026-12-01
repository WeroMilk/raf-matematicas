/**
 * Mapeo escuela secundaria técnica (número) → zona
 * Cada zona es responsable de ciertas escuelas.
 */
const ESCUELA_A_ZONA: Record<number, number> = {
  1: 5,
  2: 3,
  3: 7,
  4: 8,
  5: 1,
  6: 10,
  7: 1,
  8: 2,
  9: 13,
  10: 9,
  11: 7,
  12: 8,
  14: 16,
  15: 2,
  16: 2,
  17: 6,
  18: 16,
  19: 4,
  20: 18,
  21: 16,
  22: 3,
  23: 17,
  24: 3,
  25: 1,
  26: 17,
  27: 12,
  28: 17,
  29: 13,
  30: 4,
  31: 11,
  32: 4,
  33: 6,
  34: 7,
  35: 18,
  36: 18,
  37: 18,
  38: 1,
  39: 6,
  40: 6,
  41: 15,
  42: 8,
  44: 13,
  45: 1,
  46: 11,
  47: 9,
  48: 11,
  49: 13,
  50: 9,
  51: 12,
  52: 9,
  53: 17,
  54: 12,
  55: 1,
  56: 11,
  57: 5,
  58: 18,
  59: 4,
  60: 10,
  61: 12,
  62: 14,
  63: 9,
  64: 3,
  65: 3,
  66: 5,
  67: 12,
  68: 13,
  69: 8,
  70: 2,
  71: 4,
  72: 10,
  73: 14,
  74: 15,
  75: 8,
  76: 14,
  77: 14,
  78: 15,
  79: 9,
  80: 7,
  81: 15,
};

/** Extrae el número de escuela del CCT (ej: 26DST0001P → 1) */
export function getNumeroEscuela(cct: string): number | null {
  const match = cct.match(/26DST(\d{4})/i);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  return num > 0 ? num : null;
}

/** Obtiene la zona de una escuela por su CCT. Devuelve null si no hay mapeo. */
export function getZonaFromCct(cct: string): number | null {
  const num = getNumeroEscuela(cct);
  if (num == null) return null;
  return ESCUELA_A_ZONA[num] ?? null;
}

/** Solo zonas que tienen escuelas asignadas (del mapeo) */
export const ZONAS_DISPONIBLES = [...new Set(Object.values(ESCUELA_A_ZONA))].sort((a, b) => a - b);
