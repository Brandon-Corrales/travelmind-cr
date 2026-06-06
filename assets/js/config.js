/**
 * config.js — Constantes y configuración global
 *
 * En LOCAL: carga api-key.local.js (gitignored) que define window.__GROQ_KEY
 *           y llama directo a Groq con esa llave.
 *
 * En VERCEL: no existe api-key.local.js, el browser llama a /api/groq
 *            (función serverless) que tiene la llave como variable de entorno.
 *            La llave NUNCA llega al browser en producción.
 */

const _isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
const _hasLocalKey = typeof window !== 'undefined' && !!window.__GROQ_KEY;

const CONFIG = {
  API_URL: (_isLocal && _hasLocalKey)
    ? 'https://api.groq.com/openai/v1/chat/completions'
    : '/api/groq',

  API_KEY: window.__GROQ_KEY || '',

  get DEMO_MODE() {
    return _isLocal && !_hasLocalKey;
  },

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
