// Datos no textuales de las secciones MacBook y Marca. Los textos están en src/i18n/*.ts.

export const macbookMedia = {
  src: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-macbook-air-face-id.webm',
  poster: '/assets/notable/macbook-face-login.webp',
};

export const brand = {
  // Colores del degradado del isotipo. Es el ÚNICO sitio donde se define para la página de marca.
  // Aún no está decidido si se queda índigo → rosa o pasa a azul: cámbialo aquí.
  // Los SVG descargables de public/brand/ llevan el degradado fijo y habría que regenerarlos.
  markGradient: { from: '#556BF7', to: '#F54EB8' },
  accent: '#0071E3',
  downloads: [
    'pulsar-os-horizontal-B-light',
    'pulsar-os-horizontal-B-dark',
    'pulsar-mark',
    'pulsar-mark-mono-ink',
    'pulsar-mark-mono-white',
    'pulsar-mark-mono-blue',
  ],
};
