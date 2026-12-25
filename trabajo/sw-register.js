// Registra el modo sin conexión (solo en https o localhost, nunca dentro de la app de escritorio).
if ('serviceWorker' in navigator && !window.__TAURI_INTERNALS__ && (location.protocol === 'https:' || location.hostname === 'localhost')) { navigator.serviceWorker.register('sw.js').catch(function () {}); }
