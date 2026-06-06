/**
 * config.js — Constantes y configuración global de TravelMind CR
 */

const CONFIG = {
  API_KEY:    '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',
  DEMO_MODE:  false,
  API_URL:    'https://api.groq.com/openai/v1/chat/completions',
  MODEL:      'llama-3.3-70b-versatile',
  MAX_TOKENS: 4096,

  HISTORY_KEY: 'travelmind_history_v2',
  HISTORY_MAX: 6,
};

const SPINNER_MESSAGES = [
  'Consultando a la inteligencia artificial...',
  'Explorando los mejores destinos...',
  'Calculando actividades personalizadas...',
  'Optimizando tu presupuesto de viaje...',
  'Preparando recomendaciones únicas...',
  'Casi listo, finalizando tu itinerario...',
];
