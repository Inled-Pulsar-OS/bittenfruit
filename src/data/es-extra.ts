// Contenido SOLO en español, pensado para que Jaime lo edite a mano.
// Cada entrada lleva `verified`: pon `true` cuando hayas confirmado el dato.
// Los datos con `verified: true` se muestran igual en la web; en desarrollo
// (npm run dev) aparece además una etiqueta "sin verificar" para recordarlo.

export interface MacbookStat {
  id: string;
  value: string;
  label: string;
  text?: string;
  /** Medición propia en un equipo concreto, no un benchmark general. */
  measured: boolean;
  verified: boolean;
}

export const macbook = {
  aria: 'Del MacBook antiguo al PC insignia',
  title: 'Desde tu antiguo MacBook hasta tu nuevo PC insignia',
  lead: 'Pulsar OS se prueba en equipos de hace diez años y en portátiles actuales. Estas cifras son de un caso concreto, no una promesa general.',
  deviceTitle: 'Nuestro MacBook Air de 2014',
  deviceSpecs: 'Core i7-4650U · 8 GB de RAM · gráficos HD 5000',
  video: {
    src: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-macbook-air-face-id.webm',
    poster: '/assets/notable/macbook-face-login.webp',
    title: 'Face login funcionando en un MacBook Air de 2014',
    text: 'La cámara FaceTime HD, con driver libre, sirve para iniciar sesión con tu cara.',
  },
  measuredNote: 'Medido en nuestro MacBook Air de 2014. No lo extrapoles a otros equipos.',
  stats: [
    {
      id: 'cpu-reposo',
      value: '2-3 %',
      label: 'de CPU en reposo',
      text: 'tras la optimización',
      measured: true,
      verified: true,
    },
    {
      id: 'arranque',
      value: '24 s → 15-17 s',
      label: 'de CPU al arrancar el escritorio',
      text: 'antes 24 s',
      measured: true,
      verified: true,
    },
    {
      id: 'suspension',
      value: '1,4 s',
      label: 'en despertar de suspensión',
      text: 'antes 31 s, por un bucle de la firmware ACPI',
      measured: true,
      verified: true,
    },
    {
      id: 'actualizacion',
      value: '1.x → 2.0',
      label: 'actualización probada aquí',
      text: '7 problemas corregidos',
      measured: false,
      verified: true,
    },
    {
      id: 'camara',
      value: 'FaceTime HD',
      label: 'y Face login',
      text: 'cámara con driver libre',
      measured: false,
      verified: true,
    },
    {
      id: 'wifi',
      value: 'Wi-Fi Broadcom',
      label: 'sin buscar drivers',
      text: 'asistente Drivers en Ajustes',
      measured: false,
      verified: true,
    },
  ] as MacbookStat[],
  // TODO (Jaime): bloque editable para el lado "PC insignia". Solo hechos comprobables.
  flagship: {
    title: 'Y en un portátil moderno',
    text: 'El mismo sistema funciona en un portátil moderno de resolución muy alta con dos pantallas, con Liquid Glass en modo Vivid.',
    verified: true,
  },
  // Ventajas generales que ya estaban en la sección "Y mucho más".
  extras: [
    { title: 'Hecho para durar.', text: 'Sin obsolescencia. Tu PC recibirá actualizaciones hasta que deje de poder funcionar.' },
    { title: 'Completamente gratis.', text: 'Sin licencias, sin suscripciones, sin cuentas. No cuesta nada, hoy y siempre.' },
    { title: 'Auditable de extremo a extremo.', text: 'La ISO se genera en GitHub Actions, con una configuración que puedes revisar.' },
  ],
};

export const brand = {
  title: 'Identidad de marca',
  description: 'Logotipo, tipografía y color de Pulsar OS, con los archivos del kit para descargar.',
  // Colores del degradado del isotipo. Es el ÚNICO sitio donde se define para esta página.
  // Aún no está decidido si se queda índigo → rosa o pasa a azul: cámbialo aquí.
  // Los SVG descargables de public/brand/ llevan el degradado fijo y habría que regenerarlos.
  markGradient: { from: '#556BF7', to: '#F54EB8' },
  accent: '#0071E3',
};
