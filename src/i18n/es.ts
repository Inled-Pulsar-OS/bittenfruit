import { media, poster } from '../data/media.ts';
import type { Content } from './en';

export const es: Content = {
  meta: {
    title: 'PulsarOS Bittenfruit: la experiencia macOS en Linux',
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
    theme: 'Cambiar modo oscuro',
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
      'La verdadera<br />experiencia <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-on-surface-default text-transparent bg-clip-text">OS</span><br />en Linux',
    aria: 'Resumen principal',
    download: 'Descargar',
    discord: 'Únete a Discord',
    madeBy: 'Hecho por la comunidad',
    trust: '+1.000 personas confían en PulsarOS',
    trustSource: '(datos de SourceForge)',
    seenOn: 'Visto en',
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
        title: 'Face Login & Touch Login',
        description: 'Inicia sesión y desbloquea con tu huella o con tu cara, como con Touch ID™ y Face ID™ en un Mac. Incluye soporte para camaras normales o infrarojos, para un nivel superior de seguridad.',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Fondos Animados (Live)',
        description:
          'Fondos animados en la pantalla de bloqueo y en tu escritorio, disfruta de los mejores.',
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
          'Una isla interactiva en la barra superior, en la línea de la Dynamic Island™, que reúne en un solo sitio lo que antes exigía instalar mil plugins, y te ofrecerá de un vistazo la información más importante.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Draw to Search y Shake to find',
        description:
          'Con Draw to Search rodeas cualquier cosa de la pantalla y la buscas en Google, le preguntas a Sayri o copias el texto con OCR. Con Shake to find agitas el ratón y el cursor se agranda para encontrarlo. Di hola al futuro.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'Cortafuegos de PulsarOS',
        description:
          'Olvídate de pelearte con incómodas configuraciones por terminal, proteje tu ordenador de forma sencilla',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'image',
      },
      {
        title: 'Menú global real',
        description:
          'Los menús de opciones de la barra superior, uno de los detalles más conocidos de macOS pero que menos se replican, nosotros lo ofrecemos.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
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
        media: media('flydrop'),
        poster: poster('flydrop'),
        kind: 'image' as const,
      },
      {
        title: 'FlyPlay',
        description:
          'Envía la pantalla y el audio a un Chromecast o a cualquier tele con Android TV.',
        media: media('flyplay'),
        poster: poster('flyplay'),
        kind: 'video' as const,
      },
      {
        title: 'Iconos tintados y Clear',
        description:
          'Estamos a la última tendencia, para que la disfrutes en tu PulsarOS',
        media: media('tinted-icons'),
        poster: poster('tinted-icons'),
        kind: 'image' as const,
      },
      {
        title: 'Restaurar sesión',
        description:
          'Reinicia o enciende el equipo y cada app, ventana y documento se reabre sola. Sigue justo donde lo dejaste. También admite hibernación a disco.',
        media: media('session-hibernation'),
        poster: poster('session-hibernation'),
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
        media: media('appinstall'),
        poster: poster('appinstall'),
        kind: 'image' as const,
      },
      {
        title: 'Flashback Machine',
        description:
          'Cuando actualizas el ordenador nunca más vas a tener un error, presentamos la Flashback Machine, que te permitirá restaurar el ordenador a su estado funcional hasta en las situaciones mñas difíciles',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Remapeo de teclado',
        description:
          '¿Eres más del universo Mac o prefieres mantener los atajos de Linux y Windows? Sin problema: cambia todos los atajos de Mac a Linux y viceversa.',
        media: media('keyboard-remap'),
        poster: poster('keyboard-remap'),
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
      { title: 'Ver tu PC', description: 'Las pantallas de tu PC en el móvil, con sonido.' },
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
    lead: 'Apps de otros sistemas, se ejecutan aqui.',
    ecosystemAlt: 'Logotipos de macOS, Windows, Android y Linux',
    reimsAlt: 'Logotipo de reims vGPU',
    windowsLogoAlt: 'Logotipo de Pulsar Windows',
    phoneLogoAlt: 'Logotipo de Pulsar Phone',
    cards: [
      {
        id: 'macos-apps',
        title: 'Apps de macOS',
        body: 'Descarga archivos .dmg desde Seafari e instalalos, ejecutando las aplicaciones como nativas. Utiliza una tecnología en fase de pruebas, y es externa a nosotros, no se distribuye desde nuestros repositorios.',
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

  news: {
    aria: 'Avisos y noticias',
    title: 'Avisos y noticias',
    lead: 'Novedades del equipo de Pulsar OS.',
    latest: 'Último aviso',
    more: 'Ver más avisos',
    less: 'Ver menos avisos',
  },
  noslop: {
    aria: 'Nuestra forma de trabajar con IA',
    title: 'Sin cutrezas, con IA',
    alt: 'Sello: Certified. No slop, yes AI. Don’t hate. Trust the distro.',
    paragraphs: [
      'Somos los primeros interesados en la seguridad y la calidad de Pulsar OS. Cada persona que colabora usa la IA como le parezca útil, y revisamos a fondo el sistema antes de publicar.',
      'La revisión es humana, así que siempre puede haber pequeños fallos, pero ofrece más confianza.',
      'No reinventamos lo crítico. Donde ya existe una solución madura, la usamos. Así Pulsar OS ofrece confianza y, a la vez, está a la última gracias a la IA.',
      'Para nosotros la IA es una herramienta: ni la odiamos ni estamos locos por ella.',
    ],
  },
  tech: {
    aria: 'Información técnica',
    title: 'Información técnica',
    lead: 'Lo que conviene saber antes de hacer una review de Pulsar OS.',
    items: [
      { label: 'Base', body: 'Está basado en GNOME: versión 48 en Debian y versión 51 en Arch.' },
      { label: 'Hecho por nosotros', body: 'La mayoría de las aplicaciones que incluye las hemos hecho nosotros. También usamos otros proyectos, que mencionamos en el README de PKG.', linkLabel: 'Leer el README de PKG' },
      { label: 'Finder', body: 'El Finder es propio. No es Nautilus.' },
      { label: 'Ajustes', body: 'La app de Ajustes también es propia.' },
      { label: 'Navegador', body: 'El navegador Seafari (ahora Sailor) también es nuestro.' },
      { label: 'Por qué «Preview»', body: 'La 2.0 se llama Preview porque todavía no es una release candidate (RC).' },
    ] as Array<{ label: string; body: string; linkLabel?: string }>,
  },
  reviews: {
    aria: 'Reviews en YouTube',
    title: 'Reviews en YouTube',
    lead: 'Lo que dicen los creadores tras probar Pulsar OS 2.0.',
    quote: 'Parece más macOS que macOS.',
    quoteBy: 'Mattscreative, en YouTube',
    teamLabel: 'Respuesta del equipo de Pulsar OS',
    play: 'Reproducir la review',
    responses: {
      sqQENxf1Xgo: 'Gracias por probar Pulsar OS 2.0 y por la review. Hemos solucionado todos los errores que aparecen en el vídeo y desplegaremos las correcciones pronto.',
    } as Record<string, string>,
  },
  video: {
    aria: 'Vídeo de Pulsar OS 2.0',
    play: 'Reproducir el vídeo de Pulsar OS 2.0',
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



  macbook: {
    aria: 'Del MacBook antiguo al PC insignia',
    title: 'Desde tu antiguo MacBook hasta tu nuevo PC insignia',
    lead: 'Pulsar OS se prueba en equipos de hace diez años y en portátiles actuales. Estas cifras son de un caso concreto, no una promesa general.',
    deviceTitle: 'Nuestro MacBook Air de 2014',
    deviceSpecs: 'Core i7-4650U · 8 GB de RAM · gráficos HD 5000',
    videoTitle: 'Face login funcionando en un MacBook Air de 2014',
    videoText: 'La cámara FaceTime HD, con driver libre, sirve para iniciar sesión con tu cara.',
    measuredNote: 'Medido en nuestro MacBook Air de 2014. No lo extrapoles a otros equipos.',
    stats: [
      { value: '2-3 %', label: 'de CPU en reposo', text: 'tras la optimización' },
      { value: '24 s → 15-17 s', label: 'de CPU al arrancar el escritorio', text: 'antes 24 s' },
      { value: '1,4 s', label: 'en despertar de suspensión', text: 'antes 31 s, por un bucle de la firmware ACPI' },
      { value: '1.x → 2.0', label: 'actualización probada aquí', text: '7 problemas corregidos' },
      { value: 'FaceTime HD', label: 'y Face login', text: 'cámara con driver libre' },
      { value: 'Wi-Fi Broadcom', label: 'sin buscar drivers', text: 'asistente Drivers en Ajustes' },
    ],
    flagshipTitle: 'Y en un portátil moderno',
    flagshipText: 'El mismo sistema funciona en un portátil moderno de resolución muy alta con dos pantallas, con Liquid Glass en modo Vivid.',
    extras: [
      { title: 'Hecho para durar.', text: 'Sin obsolescencia. Tu PC recibirá actualizaciones hasta que deje de poder funcionar.' },
      { title: 'Completamente gratis.', text: 'Sin licencias, sin suscripciones, sin cuentas. No cuesta nada, hoy y siempre.' },
      { title: 'Auditable de extremo a extremo.', text: 'La ISO se genera en GitHub Actions, con una configuración que puedes revisar.' },
    ],
  },

  brandPage: {
    metaTitle: 'Identidad de marca | Pulsar OS',
    description: 'Logotipo, tipografía y color de Pulsar OS, con los archivos del kit para descargar.',
    eyebrow: 'Marca',
    title: 'Identidad de marca',
    lead: 'Cómo se ve y se escribe Pulsar OS: logotipo, tipografía y color de destacado, con los archivos para descargar.',
    logoTitle: 'Logotipo',
    logoLightAlt: 'Logotipo horizontal de Pulsar OS para fondos claros',
    logoDarkAlt: 'Logotipo horizontal de Pulsar OS para fondos oscuros',
    logoNote: 'Dos esferas y el nombre en Open Runde. Usa la versión clara sobre fondos claros y la oscura sobre fondos oscuros.',
    markTitle: 'Isotipo y versiones monocromo',
    markColor: 'A color',
    markBlack: 'Negro',
    markWhite: 'Blanco',
    markBlue: 'Azul',
    typeTitle: 'Tipografía',
    typeRundeText: 'Títulos y destacados, y el reloj del sistema. Semibold y Bold. Licencia SIL OFL.',
    typeInterText: 'Texto, listas, menús, botones y etiquetas. Regular y Medium. Licencia SIL OFL.',
    colorTitle: 'Color de destacado',
    colorName: 'Azul',
    colorSampleButton: 'Botón principal',
    colorSampleLink: 'Enlace destacado',
    colorContrast: 'Texto blanco sobre este azul: contraste 4,7:1.',
    usageTitle: 'Uso básico',
    spaceTitle: 'Espacio y tamaño',
    space: [
      'Deja alrededor del logotipo un margen libre igual al diámetro de la esfera pequeña.',
      'Tamaño mínimo del logotipo horizontal: 24 px de alto en pantalla. Por debajo, usa solo el isotipo.',
      'Tamaño mínimo del isotipo: 16 px.',
    ],
    dontTitle: 'Qué no hacer',
    dont: [
      'Deformarlo, girarlo o separar las esferas.',
      'Cambiar sus colores o añadirle sombras, contornos o brillos.',
      'Reescribir el nombre con otra tipografía.',
      'Ponerlo sobre fotos con mucho detalle.',
    ],
    downloadsTitle: 'Descargas',
    downloads: [
      'Logotipo horizontal, fondo claro',
      'Logotipo horizontal, fondo oscuro',
      'Isotipo a color',
      'Isotipo monocromo negro',
      'Isotipo monocromo blanco',
      'Isotipo monocromo azul',
    ],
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
        question: '¿Es un sistema real?¿Es otra chapuza viveslopeada?',
        answer:
          'Actualmente estamos viendo un auge de distribuciones Linux o incluso sistemas operativos supuestamente hechos desde cero por gente con cero conocimientos, que algunos se definen como vive-coders, e incluso otros son estafas cuyos videos de demostracion son puros mockups html. No caiga en esos scams, confíe en el software libre que puede probar y revisar, como PulsarOS.',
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
        title: 'Identidad de marca',
        description:
          'Logotipos, tipografía y color de Pulsar OS, con los archivos para descargar.',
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
    brandLink: 'Identidad de marca',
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
    text: 'Atención! Estamos preparando la 2.0, este sitio contiene videos desactualizados por lo que recibirá updates pronto',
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
