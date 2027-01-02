// Single source of truth for every media URL on the site (videos, posters,
// screenshots, logos). Translations and components refer to entries here by
// slug; nothing else in the repo should hardcode a media link.
// Fuente única de todos los enlaces multimedia de la web. Las traducciones y
// los componentes usan estos slugs: no se escriben URLs en ningún otro sitio.

export const HOSTED = 'https://hosted.inled.es/cdn/';
export const hosted = (name: string) => `${HOSTED}${name}`;

interface Entry {
  src: string;
  /** Poster/thumbnail. Defaults: hosted .webm -> same name .webp, images -> themselves, local -> /videos/<slug>.webp */
  poster?: string;
}

/** Feature gallery + sections, keyed by slug. */
const REGISTRY: Record<string, Entry> = {
  // Features (videos)
  'own-apps': { src: hosted('pulsar-pulsaros-2.0-our-apps-custom-apps.webm') },
  widgets: { src: hosted('pulsaros-2.0-widgets.webm') },
  'control-center': { src: hosted('pulsaros-2.0-cc-independientes.webm') },
  'touch-face-id': { src: hosted('pulsaros-pulsar-2.0-face-id.webm') },
  'live-wallpaper': { src: hosted('pulsar-pulsaros-2.0-live-wallpaper-supra.webm') },
  'liquid-glass': { src: hosted('pulsaros-2.0-widgets.webm'), poster: hosted('pulsaros-2.0-widgets.webp') },
  notch: { src: hosted('pulsar-pulsaros-2.0-notch-isle.webm') },
  'circle-to-search': {
    src: hosted('pulsar-pulsaros-2.0-circle-draw-shake-search.webm'),
    // Not uploaded to hosted yet: local frame until hosted has the .webp
    poster: '/videos/circle-draw-shake-search.webp',
  },
  'global-menu': { src: hosted('pulsar-pulsaros-2.0-global-menu.webm') },
  'pulsar-windows': { src: hosted('pulsar-windows-pulsar-demos.webm') },
  'macos-apps': { src: hosted('pulsar-pulsaros-2.0-mac-macos-apps-native.webm') },
  'macos-full': { src: hosted('pulsar-pulsaros-2.0-run-macos-full.webm') },
  encryption: { src: '/videos/encryption.webm' },
  spotlight: { src: hosted('pulsar-pulsaros-2.0-spotlight.webm') },
  'session-restore': { src: '/videos/session-restore.webm' },
  sayri: { src: '/videos/sayri.webm' },
  'window-mode': { src: hosted('pulsar-pulsaros-2.0-mission-control.webm') },
  'nautilus-providers': { src: '/videos/nautilus-providers.webm' },
  'app-store': { src: '/videos/app-store.webm' },
  'time-machine': { src: hosted('time-machine-pulsar-pulsaros-2.0.webm') },
  recovery: { src: '/videos/recovery.webm' },
  'remap-live-wallpaper': { src: '/videos/remap-live-wallpaper.webm' },

  // Features (images)
  firewall: { src: hosted('pulsar-pulsaros-2.0-firewall.png') },
  'session-hibernation': { src: hosted('pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png') },
  appinstall: { src: hosted('appinstall-appstore-pulsar-uikit-2.0-pulsaros.png') },
  'keyboard-remap': { src: hosted('pulsar-pulsaros-2.0-keyboard-remap.png') },
  'tinted-icons': { src: '/assets/notable/tinted-icons.webp' },
  flydrop: { src: hosted('flydrop.svg') },
  flyplay: { src: hosted('pulsar-pulsaros-2.0-flyplay.webm'), poster: '/assets/notable/flyplay.webp' },

  // Sections
  'macbook-face-login': {
    src: hosted('pulsar-pulsaros-2.0-macbook-air-face-id.webm'),
    poster: '/assets/notable/macbook-face-login.webp',
  },
  'install-demo': { src: hosted('pulsaros-2.0-installation-demo.webm') },
  'compat-windows': { src: hosted('pulsar-windows-pulsar-demos.webm') },
  'compat-macos-apps': { src: hosted('pulsar-pulsaros-2.0-mac-macos-apps-native.webm') },
  'compat-macos-full': { src: hosted('pulsar-pulsaros-2.0-run-macos-full.webm') },
  'recovery-screen': { src: hosted('pulsar-pulsaros-2.0-recovery.png') },
};

const defaultPoster = (slug: string, src: string) => {
  if (src.startsWith(HOSTED) && src.endsWith('.webm')) return src.replace(/\.webm$/, '.webp');
  if (/\.(png|webp|jpg|svg)$/.test(src)) return src;
  return `/videos/${slug}.webp`;
};

export const media = (slug: string) => REGISTRY[slug]?.src ?? '';
export const poster = (slug: string) => {
  const e = REGISTRY[slug];
  return e ? (e.poster ?? defaultPoster(slug, e.src)) : '';
};

/** Logos and loose images used by components. */
export const ASSETS = {
  logoLight: hosted('pulsar-os-horizontal-B-light.svg'),
  logoDark: hosted('pulsar-os-horizontal-B-dark.svg'),
  phoneLogo: hosted('pulsar-phone-logo-pulsarphone.png'),
  windowsLogo: hosted('pulsar-windows-logo.svg'),
  reimsImage: hosted('pulsar-pulsaros-2.0-mac-macos-reims-vgpu-vm.png'),
  ecosystemApps: hosted('pulsar-pulsaros-ecosystem-apps-2.0.png'),
  flydropLogo: hosted('flydrop.svg'),
  flyplayLogo: hosted('flyplay.svg'),
  /** YouTube presentation video (id) and its local poster */
  introVideoId: 'Gf3Q9v9xK6s',
  introVideoPoster: '/videos/pulsaros-2.0-video.webp',
  phoneDemoPoster: '/assets/phone/demo-movil-en-pc.webp',
  /** Open Graph preview */
  ogImage: '/og/pulsar-os-2.0-widgets.jpg',
  ogVideo: hosted('pulsaros-2.0-widgets.webm'),
} as const;

/** YouTube reviews of Pulsar OS. The team's reply for each one lives in i18n (`reviews.responses[id]`). */
export const REVIEWS = [
  {
    id: 'sqQENxf1Xgo',
    poster: '/videos/review-sqQENxf1Xgo.webp',
    title: 'Random Distro Episode 1| PulsarOS 2.0 NOT AI SLOP',
    channel: 'Mattscreative',
    channelUrl: 'https://www.youtube.com/@Mattscreative',
  },
] as const;
