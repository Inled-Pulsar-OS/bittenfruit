import { media, poster, type Content } from './en';

export const es: Content = {
  meta: {
    title: 'PulsarOS Bitten Fruit: La experiencia macOS, sin un Mac',
    description:
      'PulsarOS Bittenfruit reproduce la interfaz y la experiencia de macOS con funciones innovadoras nunca vistas en Linux. Gratis, de código abierto y hecho por la comunidad.',
  },

  a11y: {
    skip: 'Saltar al contenido principal',
  },

  nav: {
    home: 'Inicio de PulsarOS Bitten Fruit',
    download: 'Descargar ISO',
    language: 'Cambiar idioma',
    primary: 'Navegación principal',
    overview: 'Resumen',
    features: 'Funciones',
    editions: 'Ediciones',
    faq: 'Preguntas',
    appStore: 'Pulsar Store',
    help: 'Ayuda',
    bug: 'Informar de un fallo',
    rss: 'RSS',
    resources: 'Recursos',
  },

  hero: {
    titleHtml:
      'La verdadera<br />experiencia <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span><br />en Linux',
    aria: 'Resumen principal',
    phrases: [
      'Sin reinventar la rueda',
      'Basado en necesidades reales de los usuarios',
      'No es otro GNOME/KDE con un tema encima',
      'Sin AI slop o hate - La IA como ayuda',
      'Con un ecosistema real, del móvil a Windows',
      'Con soporte directo de los desarrolladores',
    ],
    comingSoon: 'Próximamente',
    discord: 'Únete a Discord',
    madeBy: 'Hecho por la comunidad',
    trust: '+1.000 personas confían en PulsarOS',
    trustSource: '(datos de SourceForge)',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Funciones de Pulsar OS',
    heading: '¡Pulsar OS puede hacer más que otros sistemas!',
    subheading:
      'Pulsar OS 2.0 es el mejor clon de macOS hasta la fecha.',
    items: [
      {
        title: 'Apps propias',
        description:
          'Files (nuestro Finder™), Player, Ajustes del Sistema, Monitor del Sistema y más ya no son apps de GNOME. Son nuestras, hechas para replicar las de macOS, y más fáciles de mantener. No usan GTK, usan Pulsar UIKit, con el que cualquiera puede hacer apps. La tienda de apps también lo usa. Han sido hechas con esmero y cariño, y probadas como daily drivers durante meses para ofrecerte la mejor calidad.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Widgets',
        description:
          'Widgets de escritorio y en el centro de notificaciones, y puedes crear los tuyos propios gracias a WidgetKit de PulsarOS',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Centro de control y Centro de notificaciones',
        description:
          'Un nuevo Centro de control y un nuevo Centro de notificaciones que son como los de macOS e incluso mas bonitos. Puedes fijar ajustes del Centro de control como accesos directos en la barra superior.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Acceso por huella y acceso facial',
        description: 'Fingerprint login y Face login: inicia sesión y desbloquea con tu huella o con tu cara, como con Touch ID™ y Face ID™ en un Mac.',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Fondos Animados (Live)',
        description:
          'Fondos animados en el escritorio y en la pantalla de inicio de sesión. Ahora también funcionan en la pantalla de bloqueo.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'Un diseño de material translúcido en toda la interfaz, ahora con dos nuevos tipos de Liquid Glass. Hecho por nuestro colaborador Angelo, experto en interfaces.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Isle',
        description:
          'Una isla interactiva en la barra superior, en la línea de la Dynamic Island™, que reúne en un solo sitio lo que antes exigía instalar mil plugins.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Draw to Search y Shake to find',
        description:
          'Con Draw to Search rodeas cualquier cosa de la pantalla y la buscas en Google, le preguntas a Sayri o copias el texto con OCR. Con Shake to find agitas el ratón y el cursor se agranda para encontrarlo.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'Cortafuegos de PulsarOS',
        description:
          'PulsarOS incluye UFW por defecto con nuestra única interfaz de cortafuegos realmente fácil de configurar. Cuando una app intenta escuchar en un puerto, Pulsar te pregunta, así no tienes que pelearte con la configuración.',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'video',
      },
      {
        title: 'Menú global real',
        description:
          'Ninguna distro de Linux lo tiene en GNOME. Una verdadera barra de menú global en la parte superior de la pantalla, como en macOS, para todas las apps.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
      },
      {
        title: 'Pulsar VPN',
        description:
          'Olvídate del dolor de cabeza de Wireguard: Pulsar OS incluye una interfaz sencilla para Tailscale. Inicia sesión y listo.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-vpn-pulsarvpn-phone-2.0.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-vpn-pulsarvpn-phone-2.0.png',
        kind: 'image',
      },
      {
        title: 'DiskVault (cifrado de disco)',
        description:
          'Cifra tu disco y protege tus datos: si te roban el ordenador, no se llevarán lo más importante, su contenido.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video',
      },
      {
        title: 'Search Hub',
        description:
          'Si echas de menos Spotlight™, aquí tienes Search Hub: apps, archivos y ajustes desde un solo sitio. También encuentra las cosas por el nombre que tenían en macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video',
      },
      {
        title: 'FlyDrop',
        description:
          'Envía archivos y texto a dispositivos cercanos. Viene integrado y es compatible con las apps de LocalSend y con Pulsar Phone.',
        media: 'https://hosted.inled.es/cdn/flydrop.svg',
        poster: 'https://hosted.inled.es/cdn/flydrop.svg',
        kind: 'image' as const,
      },
      {
        title: 'FlyPlay',
        description:
          'Envía la pantalla y el audio a un Chromecast o a cualquier tele con Android TV.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-flyplay.webm',
        poster: '/assets/notable/flyplay.webp',
        kind: 'video' as const,
      },
      {
        title: 'Iconos tintados y Clear',
        description:
          'Iconos del sistema redibujados por nosotros, en tinte de color o en gris.',
        media: '/assets/notable/tinted-icons.webp',
        poster: '/assets/notable/tinted-icons.webp',
        kind: 'image' as const,
      },
      {
        title: 'Restaurar sesión',
        description:
          'Reinicia o enciende el equipo y cada app, ventana y documento se reabre sola. Sigue justo donde lo dejaste. También admite hibernación a disco.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png',
        kind: 'image' as const,
      },
      {
        title: 'Asistente de IA Sayri',
        description:
          '¡La alternativa segura, más barata y funcional a Openclaw! Pruébala ahora.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video',
      },
      {
        title: 'Gestión de ventanas',
        description:
          'Vista dividida, gestos al estilo Mission Control™, pantalla completa en espacios de trabajo dinámicos y ajuste fluido de ventanas para usuarios avanzados.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video',
      },
      {
        title: 'AppInstall',
        description:
          'Instala cualquier paquete (pkg, deb, aur, extensión de gnome, pulsar store), pregunta a la IA por la seguridad de una app y cuál es la mejor app para ti. Ahora hecha con Pulsar UIKit.',
        media: 'https://hosted.inled.es/cdn/appinstall-appstore-pulsar-uikit-2.0-pulsaros.png',
        poster: 'https://hosted.inled.es/cdn/appinstall-appstore-pulsar-uikit-2.0-pulsaros.png',
        kind: 'image' as const,
      },
      {
        title: 'Flashback Machine',
        description:
          'Copias de todo tu sistema, al estilo de Time Machine™, guardadas donde quieras: un servidor de red, uno de los 50 servicios en la nube o un USB. Si tu ordenador se rompe, vuelve a ponerlo todo.',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Remapeo de teclado',
        description:
          '¿Eres más del universo Mac o prefieres mantener los atajos de Linux y Windows? Sin problema: cambia todos los atajos de Mac a Linux y viceversa.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-keyboard-remap.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-keyboard-remap.png',
        kind: 'image' as const,
      },
    ],
  },
  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Logotipo de Pulsar Phone',
    eyebrow: 'Pulsar Phone',
    title: 'Tu móvil y tu PC, juntos',
    body: 'Pulsar Phone es una app de Android para Pulsar OS. Sin cables y sin cuentas.',
    items: [
      { title: 'Ve tu PC', description: 'Las pantallas de tu PC en el móvil, con sonido.' },
      { title: 'El móvil en tu PC', description: 'La pantalla del móvil en el escritorio, controlada con ratón y teclado.' },
      { title: 'Terminal completa', description: 'Una shell de verdad con teclas especiales.' },
      { title: 'Portapapeles y FlyDrop', description: 'Portapapeles compartido, y archivos, texto y enlaces en ambos sentidos.' },
      { title: 'Touchpad remoto', description: 'El móvil como trackpad y teclado del PC.' },
      { title: 'Notificaciones', description: 'Las notificaciones del móvil en el escritorio de Pulsar OS.' },
    ],
    more: 'Todas las funciones y descarga',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Ver todas las funciones de Pulsar Phone en pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibilidad',
    title: 'Compatibilidad',
    lead: 'Apps de otros sistemas, en tu lista de aplicaciones.',
    ecosystemAlt: 'Logotipos de macOS, Windows, Android y Linux',
    reimsAlt: 'Logotipo de reims vGPU',
    windowsLogoAlt: 'Logotipo de Pulsar Windows',
    phoneLogoAlt: 'Logotipo de Pulsar Phone',
    cards: [
      {
        id: 'macos-apps',
        title: 'Apps de macOS',
        body: 'Descarga archivos .dmg en Seafari y ejecuta las apps como nativas, sin máquina virtual. Está muy verde y depende de un componente externo y cerrado que no distribuimos.',
        demoAria: 'Demo de apps de macOS',
      },
      {
        id: 'windows',
        title: 'Apps y sistema Windows',
        body: 'Un Windows real funciona por debajo, sin emulación y con compatibilidad del 100%. Sus apps aparecen en la lista de aplicaciones como nativas. Basado en WinBoat.',
        demoAria: 'Demo de Pulsar Windows',
      },
      {
        id: 'macos-full',
        title: 'Sistema macOS completo',
        body: 'OS VM: una máquina virtual de macOS completa con aceleración gráfica, con nuestra interfaz para el proyecto reims vGPU.',
        demoAria: 'Demo de macOS completo',
      },
      {
        id: 'phone-apps',
        title: 'Apps del móvil',
        body: 'Muestra las apps de tu móvil en el PC con Pulsar Phone.',
        imageAlt: 'Pulsar Phone mostrando una app del móvil en el PC',
        link: 'Saber más',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  fly: {
    aria: 'FlyDrop y FlyPlay',
    flydrop: {
      logoAlt: 'Logotipo de FlyDrop',
      title: 'FlyDrop',
      body: 'Envía archivos y texto a dispositivos cercanos, como AirDrop™. Viene integrado en Pulsar OS y se basa en el protocolo de LocalSend, así que es compatible con las apps de LocalSend y con Pulsar Phone.',
      demoAria: 'Vídeo de demo de FlyDrop',
      demoPlay: 'Reproducir la demo de FlyDrop',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'Logotipo de FlyPlay',
      title: 'FlyPlay',
      body: 'Como AirPlay™: envía tu pantalla y el audio a un Chromecast o a cualquier tele con Android TV, usando el protocolo de Chromecast.',
      soon: 'Vídeo de demo próximamente',
    },
  },

  community20: {
    aria: 'Progreso de Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Progreso de la 2.0',
    subtitle:
      'Capturas y clips que los colaboradores suben a Discord mientras trabajan. Pueden no reflejar el estado de la versión publicada.',
    cta: 'Ver más en 2.inled.es',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Anterior',
    next: 'Siguiente',
    slide: 'Diapositiva {n} de {total}',
    by: 'Compartido por {name}',
  },

  benefits: {
    aria: 'Por qué Pulsar OS',
    heading: 'Y mucho más.',
    items: [
      {
        title: 'Cada vez mejor',
        description:
          'Gracias a nuestra increible comunidad, somos muchas personas atentas a diferentes cosas y por ello somos capaces de encontrar cosas que mejorar e implementarlas para que tú disfrutes de la comodidad.',
      },
      {
        title: 'Hecho para durar.',
        description:
          'Sin obsolescencia. Tu PC recibirá actualizaciones hasta que deje de poder funcionar.',
      },
      {
        title: 'Completamente gratis.',
        description:
          'Sin licencias, sin suscripciones, sin cuentas. Descárgalo, instálalo, úsalo. No cuesta nada, hoy y siempre.',
      },
      {
        title: 'La primera distro auditable de extremo a extremo',
        description:
          'Todo se procesa en un sistema llamado Github Actions, cuya configuración puedes revisar. La ISO se genera allí, no en nuestros ordenadores, así que somos la primera distro auditable de extremo a extremo.',
      },
      {
        title: 'Una nueva vida para tu viejo Mac o PC',
        description:
          'Ese Mac que junta polvo en un cajón puede sentirse nuevo otra vez: la misma comodidad, la misma familiaridad, años más de uso.',
      },
      {
        title: 'Gratis y cómodo.',
        description:
          'Sal del ecosistema de Apple sin renunciar a nada de comodidad. Todo está donde esperas, tal y como ya lo conoces.',
      },
    ],
  },

  cloud: {
    badge: 'Integración con Files',
    title: 'Compatibilidad nativa con 55 servicios en la nube',
    subtitle:
      'Accede a OneDrive, Google Drive, iCloud, Dropbox, Nextcloud y Proton Drive directamente dentro de Files, sin latencia de sincronización.',
    more: '+ 47 más vía Rclone',
  },

  editions: {
    aria: 'Ediciones y descarga',
    title: 'Instala y descarga',
    subtitle: 'Arch es la edición en la que más nos centramos. Debian es más estable.',
    cards: [
      {
        name: 'Edición Arch',
        headline: 'Nuestra recomendación.',
        description: 'La edición en la que más nos centramos.',
        badge: 'Recomendada',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Edición Debian',
        headline: 'La más estable.',
        description: 'Una base más estable.',
        badge: 'Estable',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'Las dos ediciones incluyen rEFInd y GRUB. La ISO de instalación arranca con rEFInd.',
    uefiTitle: 'Solo UEFI',
    uefiBodyHtml:
      'Pulsar OS no está pensado para dispositivos con BIOS. Son muy antiguos y GNOME no funcionaría. Para dispositivos antiguos lanzaremos pronto la 3.0, basada en Hyprland.',
    installTitle: 'Se instala en cerca de un minuto',
    installBody:
      'Como Omarchy. El tiempo puede variar según tu hardware: nosotros lo probamos en una máquina virtual.',
    installDemoAria: 'Demo de la instalación de Pulsar OS 2.0',
    requirementsTitle: 'Qué necesitas',
    requirements: [
      { id: 'arch', text: 'Un procesador de 64 bits (AMD64)' },
      { id: 'ram', text: '4 GB de RAM' },
      { id: 'disk', text: '20 GB de espacio libre en disco' },
      { id: 'usb', text: 'Un USB de 8 GB' },
    ],
    usbBodyHtml:
      'Para grabar la ISO en el USB: en Windows usa <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> en <strong>modo DD</strong>, y en Linux usa <strong>Discos de GNOME</strong> (Restaurar imagen de disco). No uses Etcher ni Ventoy.',
    downloadsTitle: '¿Listo para descargar Pulsar OS?',
    downloadsBody: 'Puedes probarlo en vivo desde el USB sin instalar nada.',
    downloadsCta: 'Ir a descargas',
  },

  recovery: {
    aria: 'Recuperación',
    eyebrow: 'Recuperación',
    title: 'Recuperación',
    lead: 'Pulsar OS tiene un entorno de recuperación, al estilo de macOS Recovery. La ISO Live también lo incluye, con entradas de Instalador, Depuración y Recuperación en rEFInd. Esto es todo lo que hace.',
    imageAlt: 'Recuperación de Pulsar OS',
    groups: [
      {
        title: 'Restaurar',
        items: [
          { title: 'Instantáneas del sistema', description: 'Vuelve al estado anterior a una actualización. Las instantáneas btrfs se hacen solas antes de actualizar, o a mano, y se restauran desde Recuperación.' },
          { title: 'Reinstalar Pulsar OS', description: 'Usa la imagen guardada en el equipo. Conserva tus cuentas y /home.' },
          { title: 'Restaurar desde USB', description: 'Busca imágenes .squashfs en un USB, o te deja elegir un archivo.' },
          { title: 'Recuperación por Internet', description: 'Descarga un sistema nuevo. Eliges sistema, versión y mirror. Muestra velocidad y tiempo restante, se puede cancelar y comprueba SHA-256. Solo sustituye el sistema y conserva /home.' },
          { title: 'Sin imagen', description: 'Si no hay imagen de recuperación, una página lo explica y ofrece USB o Internet.' },
          { title: 'Disco de destino y cifrado', description: 'Elige dónde restaurar y desbloquea discos cifrados con LUKS con tu contraseña.' },
          { title: 'Elige tus apps', description: 'Marca qué apps y controladores se reinstalan tras la restauración.' },
          { title: 'Wi-Fi', description: 'Conéctate a redes, también ocultas, desde la página de Wi-Fi o la barra de menús.' },
        ],
      },
      {
        title: 'Herramientas',
        items: [
          { title: 'Utilidad de Discos', description: 'Gestiona discos y particiones con GParted.' },
          { title: 'Rescatar archivos', description: 'Copia tus carpetas de usuario a un USB.' },
          { title: 'Terminal del sistema', description: 'Una terminal root dentro de tu sistema instalado.' },
          { title: 'Terminal', description: 'Una terminal root del propio sistema de recuperación.' },
          { title: 'Registros y compartir', description: 'Consulta los registros y compártelos con un QR animado (escanéalo en qrs.inled.es) o con FlyDrop.' },
          { title: 'Seafari', description: 'Un navegador web para buscar ayuda.' },
          { title: 'Distribución de teclado', description: 'Elige entre 8 distribuciones. Reiniciar y Apagar están en la barra de menús.' },
          { title: '8 idiomas', description: 'La interfaz está traducida a 8 idiomas.' },
        ],
      },
    ],
  },

  faq: {
    badge: '¿Preguntas? Respuestas.',
    title: 'Preguntas frecuentes',
    subtitle: 'Todo lo que necesitas saber sobre la edición PulsarOS Bitten Fruit.',
    items: [
      {
        question: '¿Por qué debería elegir Pulsar OS y no otras distros tipo Mac?',
        answer:
          'La mayoría de las distribuciones tipo Mac que existen ahora las desarrolla una sola persona y solo se ven bien a primera vista, pero luego no son realmente usables. Otras dicen ejecutar apps de Mac, pero están hechas enteramente con IA.',
      },
      {
        question: '¿Es un sistema real?¿Es otra chapuza viveslopeada? NO.',
        answer:
          'Actualmente estamos viendo un auge de distribuciones Linux o incluso sistemas operativos supuestamente hechos desde cero por gente con cero conocimientos, que algunos se definen como vive-coders, e incluso otros son estafas cuyos videos de demostracion son puros mockups html. No caiga en esos scams, confíe en el software libre que puede probar y revisar.',
      },
      {
        question: '¿Puedo instalarlo en mi MacBook?',
        answer:
          'Claro que puedes en los MacBook con chip Intel (los fabricados antes de 2020). Estamos trabajando en una nueva versión que incluye todos los drivers para que todo funcione perfectamente en tu Mac.',
      },
      {
        question: '¿Puedo ejecutar aplicaciones de macOS, Windows y Android?',
        answer:
          'SÍ. Puedes ejecutar las apps de Windows sin emulacion, con un Windows real por debajo; también puedes ejecutar aplicaciones de MacOS como nativas, sin una maquina virtual, o un sistema macos completo. Y aplicaciones android de tu telefono en el pc tambien.',
      },
      {
        question: '¿Tiene tienda de aplicaciones?',
        answer:
          'Sí, AppInstall es nuestra tienda de aplicaciones: te permite instalar aplicaciones en varios formatos sin tocar código. También incluimos Pulsar Store, que permite instalar aplicaciones desarrolladas por gente que ama Pulsar OS, revisadas por inteligencia artificial.',
      },
    ],
    talkTitle: 'Únete y habla con la comunidad',
    talkBodyHtml:
      '¿Atascado con la instalación? ¿Alguna propuesta? ¿Solo quieres saludar? <strong class="text-on-surface-default">Nuestra comunidad es amable y estamos por aquí todos los días</strong>: cualquier duda que tengas, alguien responderá.',
    discordDesc: 'El sitio mas concurrido',
    telegramDesc: 'Preguntas rápidas y noticias.',
    matrixDesc: 'Abierto y ligero, para los curiosos.',
    githubDesc: 'Echa un vistazo a cómo está hecho todo.',
    auditBefore: '¿Prefieres comprobarlo tú mismo?',
    auditLink: 'Audita el código',
    auditAfter: 'Cada línea es pública.',
  },

  community: {
    aria: 'Personas detrás de Pulsar OS',
    title: 'Las personas que hay detrás',
    bodyHtml:
      'Cuando contribuyes a Pulsar OS, sea como sea, se reconoce tu contribución. Somos un equipo que crece, ¡únete! <br />Somos una comunidad amigable, sin elitismo, sin política ni ideología, sin malos humos y ayudándonos juntos.',
    order: '(En orden de incorporación)',
  },

  resources: {
    title: 'Enlaces útiles',
    subtitle: 'Enlaces que probablemente necesites, aquí a mano',
    open: 'Abrir',
    items: [
      {
        title: 'Pulsar Store',
        description: 'Instala apps creadas por la comunidad de PulsarOS, revisadas por IA.',
      },
      {
        title: 'Ayuda y documentación',
        description: 'Guías de instalación, hardware, contribución y mucho más.',
      },
      {
        title: 'Kit de prensa',
        description:
          '¿Quieres escribir sobre Pulsar OS en internet? Aquí tienes recursos preparados para ello.',
      },
      {
        title: 'Informar de un fallo',
        description: '¿Algo se ha roto? Cuéntanoslo en BugMe y lo arreglaremos.',
      },
      {
        title: 'Feed RSS',
        description: 'Suscríbete y recibe cada versión y noticia en tu lector.',
      },
    ],
  },

  footer: {
    aria: 'Navegación del pie de página',
    editionLabel: 'Edición Bitten Fruit',
    columns: [
      {
        title: 'Explora PulsarOS',
        links: ['Novedades de la 2.0', 'Compatibilidad', 'Pulsar Phone', 'Ediciones', 'Recuperación'],
      },
      {
        title: 'Descarga',
        links: ['Descargar ISO de Bitten Fruit', 'Notas de versión'],
      },
      {
        title: 'Comunidad',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Ayuda y código',
        links: ['Ayuda y documentación', 'Informar de un fallo', 'Feed RSS', 'Repositorio de GitHub'],
      },
    ],
    footnotes: [
      '1. Pulsar OS es un proyecto independiente de código abierto, sin afiliación, patrocinio ni respaldo de Apple Inc.',
      '2. ™ Apple, macOS, Mac, iCloud, Finder, QuickTime Player, Spotlight, Time Machine, Mission Control, Touch ID, Face ID, Dynamic Island, AirDrop y AirPlay son marcas comerciales de Apple Inc., registradas en EE. UU. y otros países y regiones. Se mencionan solo para indicar a qué función de macOS equivale cada función de Pulsar OS. Los nombres de las funciones de Pulsar OS son propios.',
      '3. Chromecast, Android TV y Google Drive son marcas de Google LLC; Windows, OneDrive y Microsoft son marcas de Microsoft Corporation. Los demás nombres y marcas pertenecen a sus respectivos propietarios.',
    ],
    moreWaysHtml:
      'Más formas de conseguir PulsarOS: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">descarga la ISO de Bittenfruit</a> o <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribuye en GitHub</a>.',
    creditsHtml:
      'Primera web desarrollada por nuestro gran colaborador <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (diseño principal)</a>. Nuevos cambios de <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Versiones',
      bug: 'Informar de un fallo',
      rss: 'Feed RSS',
      license: 'Licencia MIT-INLED',
    },
  },

  banner: {
    text: 'Estamos preparando la mayor actualización de Pulsar OS: la versión 2.0',
    link: 'Únete a Discord para estar al día →',
  },

  popup: {
    close: 'Cerrar ventana',
    comingSoon: 'Próximamente',
    body: 'El mayor cambio en Pulsar OS. Nadie hace lo que hacemos nosotros. Ninguna distro ha logrado esto. Estate atento!.',
    discord: 'Únete a Discord',
    progress: "Ver el progreso",
  },

  floating: {
    aria: 'Acciones rápidas',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Volver arriba',
    scrollAria: 'Volver al inicio de la página',
  },

  lightbox: {
    maximize: 'Maximizar {name}',
    close: 'Cerrar vídeo',
    seek: 'Posición del vídeo',
    play: 'Reproducir',
    pause: 'Pausar',
  },
} as Content;
