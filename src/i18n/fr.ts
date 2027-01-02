import { media, poster } from '../data/media.ts';
import type { Content } from './en';

export const fr: Content = {
  meta: {
    title: 'PulsarOS Bittenfruit : l’expérience macOS sous Linux',
    description:
      'PulsarOS Bittenfruit reproduit l’interface et l’expérience de macOS, avec des fonctions innovantes jamais vues sous Linux. Gratuit, open source et fait par la communauté.',
  },

  a11y: {
    skip: 'Aller au contenu principal',
  },

  nav: {
    home: 'Accueil de PulsarOS Bitten Fruit',
    download: 'Télécharger l’ISO',
    language: 'Changer de langue',
    theme: 'Activer ou désactiver le mode sombre',
    primary: 'Navigation principale',
    overview: 'Aperçu',
    features: 'Fonctionnalités',
    editions: 'Éditions',
    faq: 'Questions',
    appStore: 'Pulsar Store',
    help: 'Aide',
    bug: 'Signaler un bug',
    rss: 'RSS',
    resources: 'Ressources',
  },

  hero: {
    titleHtml:
      'La véritable<br />expérience <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-on-surface-default text-transparent bg-clip-text">OS</span><br />sous Linux',
    aria: 'Aperçu principal',
    download: 'Télécharger',
    discord: 'Rejoindre Discord',
    madeBy: 'Fait par la communauté',
    trust: '+1 000 personnes font confiance à PulsarOS',
    trustSource: '(données SourceForge)',
    seenOn: 'Vu sur',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Fonctionnalités de Pulsar OS',
    heading: 'Pulsar OS peut faire plus que les autres systèmes !',
    subheading:
      'Pulsar OS 2.0 est le meilleur clone de macOS à ce jour.',
    items: [
      {
        title: 'Nos propres applis',
        description:
          'Files (notre Finder™), Player, Réglages Système, Moniteur Système et d’autres ne sont plus des applis GNOME. Ce sont les nôtres, conçues pour reproduire celles de macOS, et plus faciles à maintenir. Elles n’utilisent pas GTK, mais Pulsar UIKit, avec lequel tout le monde peut créer des applis. La boutique d’applis l’utilise aussi. Elles ont été faites avec soin et passion, et testées comme daily drivers pendant des mois pour vous offrir la meilleure qualité.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Widgets',
        description:
          'Des widgets sur le bureau et dans le centre de notifications, et vous pouvez créer les vôtres grâce à WidgetKit de PulsarOS',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Centre de contrôle et Centre de notifications',
        description:
          'Un nouveau Centre de contrôle et un nouveau Centre de notifications qui ressemblent à ceux de macOS, et sont même plus beaux. Vous pouvez épingler des réglages du Centre de contrôle comme raccourcis dans la barre du haut.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Face Login & Touch Login',
        description: 'Connectez-vous et déverrouillez avec votre empreinte ou votre visage, comme avec Touch ID™ et Face ID™ sur un Mac. Prend en charge les caméras normales ou infrarouges, pour un niveau de sécurité supérieur.',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Fonds d’écran animés (Live)',
        description:
          'Des fonds d’écran animés sur l’écran de verrouillage et sur votre bureau, profitez des meilleurs.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'Un design de matière translucide sur toute l’interface, avec désormais deux nouveaux types de Liquid Glass. Créé par notre collaborateur Angelo, expert en interfaces.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Isle',
        description:
          'Une île interactive dans la barre du haut, dans la lignée de la Dynamic Island™, qui réunit au même endroit ce qui exigeait avant d’installer mille plugins, et vous donnera d’un coup d’œil les informations les plus importantes.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Draw to Search et Shake to find',
        description:
          'Avec Draw to Search, vous entourez n’importe quoi à l’écran et vous le cherchez sur Google, vous posez la question à Sayri ou vous copiez le texte par OCR. Avec Shake to find, vous secouez la souris et le curseur grossit pour le retrouver. Dites bonjour au futur.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'Pare-feu de PulsarOS',
        description:
          'Oubliez les configurations pénibles dans le terminal, protégez votre ordinateur simplement',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'image',
      },
      {
        title: 'Vrai menu global',
        description:
          'Les menus d’options de la barre du haut, l’un des détails les plus connus de macOS mais l’un des moins reproduits : nous l’offrons.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
      },
      {
        title: 'DiskVault (chiffrement du disque)',
        description:
          'Chiffrez votre disque et protégez vos données : si on vous vole l’ordinateur, on ne repartira pas avec le plus important, son contenu.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video',
      },
      {
        title: 'Search Hub',
        description:
          'Si Spotlight™ vous manque, voici Search Hub : applis, fichiers et réglages depuis un seul endroit. Il retrouve aussi les choses par le nom qu’elles avaient sous macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video',
      },
      {
        title: 'FlyDrop',
        description:
          'Envoyez des fichiers et du texte aux appareils proches. Intégré, et compatible avec les applis LocalSend et avec Pulsar Phone.',
        media: media('flydrop'),
        poster: poster('flydrop'),
        kind: 'image' as const,
      },
      {
        title: 'FlyPlay',
        description:
          'Envoyez l’écran et le son vers un Chromecast ou n’importe quelle télé sous Android TV.',
        media: media('flyplay'),
        poster: poster('flyplay'),
        kind: 'video' as const,
      },
      {
        title: 'Icônes teintées et Clear',
        description:
          'Nous suivons la toute dernière tendance, pour que vous en profitiez sur votre PulsarOS',
        media: media('tinted-icons'),
        poster: poster('tinted-icons'),
        kind: 'image' as const,
      },
      {
        title: 'Restauration de session',
        description:
          'Redémarrez ou allumez l’ordinateur, et chaque appli, fenêtre et document se rouvre tout seul. Vous reprenez exactement là où vous en étiez. Prend aussi en charge l’hibernation sur disque.',
        media: media('session-hibernation'),
        poster: poster('session-hibernation'),
        kind: 'image' as const,
      },
      {
        title: 'Assistant IA Sayri',
        description:
          'L’alternative sûre, moins chère et fonctionnelle à Openclaw ! Essayez-la dès maintenant.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video',
      },
      {
        title: 'Gestion des fenêtres',
        description:
          'Affichage divisé, gestes façon Mission Control™, plein écran dans des espaces de travail dynamiques et ajustement fluide des fenêtres pour les utilisateurs avancés.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video',
      },
      {
        title: 'AppInstall',
        description:
          'Installez n’importe quel paquet (pkg, deb, aur, extension GNOME, Pulsar Store), demandez à l’IA si une appli est sûre et quelle est la meilleure appli pour vous. Désormais fait avec Pulsar UIKit.',
        media: media('appinstall'),
        poster: poster('appinstall'),
        kind: 'image' as const,
      },
      {
        title: 'Flashback Machine',
        description:
          'Quand vous mettez à jour l’ordinateur, vous n’aurez plus jamais d’erreur : voici la Flashback Machine, qui vous permettra de remettre l’ordinateur dans un état de fonctionnement, même dans les situations les plus difficiles',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Remappage du clavier',
        description:
          'Vous êtes plutôt de l’univers Mac ou préférez garder les raccourcis de Linux et de Windows ? Pas de problème : changez tous les raccourcis de Mac vers Linux, et inversement.',
        media: media('keyboard-remap'),
        poster: poster('keyboard-remap'),
        kind: 'image' as const,
      },
    ],
  },
  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Logo de Pulsar Phone',
    eyebrow: 'Pulsar Phone',
    title: 'Votre mobile et votre PC, ensemble',
    body: 'Pulsar Phone est une appli Android pour Pulsar OS. Sans câbles et sans comptes.',
    items: [
      { title: 'Voir votre PC', description: 'Les écrans de votre PC sur le mobile, avec le son.' },
      { title: 'Le mobile sur votre PC', description: 'L’écran du mobile sur le bureau, contrôlé à la souris et au clavier.' },
      { title: 'Terminal complet', description: 'Un vrai shell avec des touches spéciales.' },
      { title: 'Presse-papiers et FlyDrop', description: 'Presse-papiers partagé, et fichiers, texte et liens dans les deux sens.' },
      { title: 'Pavé tactile à distance', description: 'Le mobile comme trackpad et clavier du PC.' },
      { title: 'Notifications', description: 'Les notifications du mobile sur le bureau de Pulsar OS.' },
    ],
    more: 'Toutes les fonctions et le téléchargement',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Voir toutes les fonctions de Pulsar Phone sur pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibilité',
    title: 'Compatibilité',
    lead: 'Des applis d’autres systèmes, qui s’exécutent ici.',
    ecosystemAlt: 'Logos de macOS, Windows, Android et Linux',
    reimsAlt: 'Logo de reims vGPU',
    windowsLogoAlt: 'Logo de Pulsar Windows',
    phoneLogoAlt: 'Logo de Pulsar Phone',
    cards: [
      {
        id: 'macos-apps',
        title: 'Applis macOS',
        body: 'Téléchargez des fichiers .dmg depuis Seafari et installez-les, en exécutant les applications comme si elles étaient natives. Elle utilise une technologie en phase de test, qui est externe à nous et n’est pas distribuée depuis nos dépôts.',
        demoAria: 'Démo des applis macOS',
      },
      {
        id: 'windows',
        title: 'Applis et système Windows',
        body: 'Un vrai Windows tourne en dessous, sans émulation et avec une compatibilité de 100 %. Ses applis apparaissent dans la liste des applications comme des applis natives. Basé sur WinBoat.',
        demoAria: 'Démo de Pulsar Windows',
      },
      {
        id: 'macos-full',
        title: 'Système macOS complet',
        body: 'OS VM : une machine virtuelle macOS complète avec accélération graphique, avec notre interface pour le projet reims vGPU.',
        demoAria: 'Démo de macOS complet',
      },
      {
        id: 'phone-apps',
        title: 'Applis du mobile',
        body: 'Affichez les applis de votre mobile sur le PC avec Pulsar Phone.',
        imageAlt: 'Pulsar Phone affichant une appli du mobile sur le PC',
        link: 'En savoir plus',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  news: {
    aria: 'Avis et actualités',
    title: 'Avis et actualités',
    lead: 'Les nouvelles de l’équipe Pulsar OS.',
    latest: 'Dernier avis',
    more: 'Voir plus d’avis',
    less: 'Voir moins d’avis',
  },
  noslop: {
    aria: 'Notre façon de travailler avec l’IA',
    title: 'Pas de bricolage, de l’IA',
    alt: 'Sceau : Certified. No slop, yes AI. Don’t hate. Trust the distro.',
    paragraphs: [
      'Nous sommes les premiers intéressés par la sécurité et la qualité de Pulsar OS. Chaque personne qui contribue utilise l’IA comme elle le juge utile, et nous examinons le système en profondeur avant de publier.',
      'La relecture est humaine, donc de petites erreurs restent possibles, mais elle inspire davantage confiance.',
      'Nous ne réinventons pas ce qui est critique. Quand une solution éprouvée existe déjà, nous l’utilisons. Ainsi Pulsar OS inspire confiance tout en restant à la pointe grâce à l’IA.',
      'Pour nous, l’IA est un outil : nous ne la détestons pas et nous n’en sommes pas fous.',
    ],
  },
  tech: {
    aria: 'Informations techniques',
    title: 'Informations techniques',
    lead: 'Ce qu’il faut savoir avant de faire une review de Pulsar OS.',
    items: [
      { label: 'Base', body: 'Basé sur GNOME : version 48 sur Debian et version 51 sur Arch.' },
      { label: 'Fait par nous', body: 'La plupart des applications incluses sont développées par nous. Nous utilisons aussi d’autres projets, que nous citons dans le README de PKG.', linkLabel: 'Lire le README de PKG' },
      { label: 'Finder', body: 'Le Finder est notre propre gestionnaire de fichiers. Ce n’est pas Nautilus.' },
      { label: 'Réglages', body: 'L’application Réglages est elle aussi la nôtre.' },
      { label: 'Navigateur', body: 'Le navigateur Seafari (désormais Sailor) est lui aussi le nôtre.' },
      { label: 'Pourquoi « Preview »', body: 'La 2.0 s’appelle Preview parce que ce n’est pas encore une release candidate (RC).' },
    ] as Array<{ label: string; body: string; linkLabel?: string }>,
  },
  reviews: {
    aria: 'Reviews sur YouTube',
    title: 'Reviews sur YouTube',
    lead: 'Ce que disent les créateurs après avoir essayé Pulsar OS 2.0.',
    quote: 'On dirait plus macOS que macOS.',
    quoteBy: 'Mattscreative, sur YouTube',
    teamLabel: 'Réponse de l’équipe Pulsar OS',
    play: 'Lire la review',
    responses: {
      sqQENxf1Xgo: 'Merci d’avoir essayé Pulsar OS 2.0 et pour la review. Nous avons corrigé toutes les erreurs visibles dans la vidéo et nous déploierons les correctifs bientôt.',
    } as Record<string, string>,
  },
  video: {
    aria: 'Vidéo de Pulsar OS 2.0',
    play: 'Lire la vidéo de Pulsar OS 2.0',
  },
  fly: {
    aria: 'FlyDrop et FlyPlay',
    flydrop: {
      logoAlt: 'Logo de FlyDrop',
      title: 'FlyDrop',
      body: 'Envoyez des fichiers et du texte aux appareils proches, comme AirDrop™. Intégré à Pulsar OS et basé sur le protocole de LocalSend, il est donc compatible avec les applis LocalSend et avec Pulsar Phone.',
      demoAria: 'Vidéo de démo de FlyDrop',
      demoPlay: 'Lire la démo de FlyDrop',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'Logo de FlyPlay',
      title: 'FlyPlay',
      body: 'Comme AirPlay™ : envoyez votre écran et le son vers un Chromecast ou n’importe quelle télé sous Android TV, en utilisant le protocole Chromecast.',
      soon: 'Vidéo de démo bientôt disponible',
    },
  },

  community20: {
    aria: 'Progression de Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Progression de la 2.0',
    subtitle:
      'Captures et clips que les contributeurs publient sur Discord pendant qu’ils travaillent. Ils peuvent ne pas refléter l’état de la version publiée.',
    cta: 'En voir plus sur 2.inled.es',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Précédent',
    next: 'Suivant',
    slide: 'Diapositive {n} sur {total}',
    by: 'Partagé par {name}',
  },



  macbook: {
    aria: 'Du vieux MacBook au PC haut de gamme',
    title: 'De votre vieux MacBook à votre nouveau PC haut de gamme',
    lead: 'Pulsar OS est testé sur des machines vieilles de dix ans et sur des portables actuels. Ces chiffres viennent d’un cas précis, ce n’est pas une promesse générale.',
    deviceTitle: 'Notre MacBook Air de 2014',
    deviceSpecs: 'Core i7-4650U · 8 Go de RAM · graphiques HD 5000',
    videoTitle: 'Face login en fonctionnement sur un MacBook Air de 2014',
    videoText: 'La caméra FaceTime HD, avec un pilote libre, sert à se connecter avec votre visage.',
    measuredNote: 'Mesuré sur notre MacBook Air de 2014. Ne l’extrapolez pas à d’autres machines.',
    stats: [
      { value: '2-3 %', label: 'de CPU au repos', text: 'après optimisation' },
      { value: '24 s → 15-17 s', label: 'de CPU au démarrage du bureau', text: 'avant 24 s' },
      { value: '1,4 s', label: 'pour sortir de veille', text: 'avant 31 s, à cause d’une boucle du firmware ACPI' },
      { value: '1.x → 2.0', label: 'mise à jour testée ici', text: '7 problèmes corrigés' },
      { value: 'FaceTime HD', label: 'et Face login', text: 'caméra avec pilote libre' },
      { value: 'Wi-Fi Broadcom', label: 'sans chercher de pilotes', text: 'assistant Pilotes dans les Réglages' },
    ],
    flagshipTitle: 'Et sur un portable moderne',
    flagshipText: 'Le même système fonctionne sur un portable moderne à très haute résolution avec deux écrans, avec Liquid Glass en mode Vivid.',
    extras: [
      { title: 'Fait pour durer.', text: 'Sans obsolescence. Votre PC recevra des mises à jour jusqu’à ce qu’il ne puisse plus fonctionner.' },
      { title: 'Entièrement gratuit.', text: 'Sans licences, sans abonnements, sans comptes. Ça ne coûte rien, aujourd’hui et toujours.' },
      { title: 'Vérifiable de bout en bout.', text: 'L’ISO est générée sur GitHub Actions, avec une configuration que vous pouvez consulter.' },
    ],
  },

  brandPage: {
    metaTitle: 'Identité de marque | Pulsar OS',
    description: 'Logo, typographie et couleur de Pulsar OS, avec les fichiers du kit à télécharger.',
    eyebrow: 'Marque',
    title: 'Identité de marque',
    lead: 'Comment Pulsar OS se présente et s’écrit : logo, typographie et couleur d’accent, avec les fichiers à télécharger.',
    logoTitle: 'Logo',
    logoLightAlt: 'Logo horizontal de Pulsar OS pour fonds clairs',
    logoDarkAlt: 'Logo horizontal de Pulsar OS pour fonds sombres',
    logoNote: 'Deux sphères et le nom en Open Runde. Utilisez la version claire sur les fonds clairs et la sombre sur les fonds sombres.',
    markTitle: 'Symbole et versions monochromes',
    markColor: 'En couleur',
    markBlack: 'Noir',
    markWhite: 'Blanc',
    markBlue: 'Bleu',
    typeTitle: 'Typographie',
    typeRundeText: 'Titres et mises en avant, et l’horloge du système. Semibold et Bold. Licence SIL OFL.',
    typeInterText: 'Texte, listes, menus, boutons et étiquettes. Regular et Medium. Licence SIL OFL.',
    colorTitle: 'Couleur d’accent',
    colorName: 'Bleu',
    colorSampleButton: 'Bouton principal',
    colorSampleLink: 'Lien mis en avant',
    colorContrast: 'Texte blanc sur ce bleu : contraste 4,7:1.',
    usageTitle: 'Usage de base',
    spaceTitle: 'Espace et taille',
    space: [
      'Laissez autour du logo une marge libre égale au diamètre de la petite sphère.',
      'Taille minimale du logo horizontal : 24 px de hauteur à l’écran. En dessous, utilisez uniquement le symbole.',
      'Taille minimale du symbole : 16 px.',
    ],
    dontTitle: 'À ne pas faire',
    dont: [
      'Le déformer, le faire pivoter ou séparer les sphères.',
      'Changer ses couleurs ou lui ajouter des ombres, des contours ou des reflets.',
      'Réécrire le nom avec une autre typographie.',
      'Le placer sur des photos très chargées en détails.',
    ],
    downloadsTitle: 'Téléchargements',
    downloads: [
      'Logo horizontal, fond clair',
      'Logo horizontal, fond sombre',
      'Symbole en couleur',
      'Symbole monochrome noir',
      'Symbole monochrome blanc',
      'Symbole monochrome bleu',
    ],
  },

  editions: {
    aria: 'Éditions et téléchargement',
    title: 'Installez et téléchargez',
    subtitle: 'Arch est l’édition sur laquelle nous nous concentrons le plus. Debian est plus stable.',
    cards: [
      {
        name: 'Édition Arch',
        headline: 'Notre recommandation.',
        description: 'L’édition sur laquelle nous nous concentrons le plus.',
        badge: 'Recommandée',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Édition Debian',
        headline: 'La plus stable.',
        description: 'Une base plus stable.',
        badge: 'Stable',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'Les deux éditions incluent rEFInd et GRUB. L’ISO d’installation démarre avec rEFInd.',
    uefiTitle: 'UEFI uniquement',
    uefiBodyHtml:
      'Pulsar OS n’est pas prévu pour les appareils avec BIOS. Ils sont très anciens et GNOME ne fonctionnerait pas. Pour les appareils anciens, nous lancerons bientôt la 3.0, basée sur Hyprland.',
    installTitle: 'S’installe en environ une minute',
    installBody:
      'Comme Omarchy. Le temps peut varier selon votre matériel : nous l’avons testé sur une machine virtuelle.',
    installDemoAria: 'Démo de l’installation de Pulsar OS 2.0',
    requirementsTitle: 'Ce qu’il vous faut',
    requirements: [
      { id: 'arch', text: 'Un processeur 64 bits (AMD64)' },
      { id: 'ram', text: '4 Go de RAM' },
      { id: 'disk', text: '20 Go d’espace libre sur le disque' },
      { id: 'usb', text: 'Une clé USB de 8 Go' },
    ],
    usbBodyHtml:
      'Pour écrire l’ISO sur la clé USB : sous Windows, utilisez <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> en <strong>mode DD</strong>, et sous Linux, utilisez <strong>Disques de GNOME</strong> (Restaurer l’image disque). N’utilisez pas Etcher ni Ventoy.',
    downloadsTitle: 'Prêt à télécharger Pulsar OS ?',
    downloadsBody: 'Vous pouvez l’essayer en live depuis la clé USB sans rien installer.',
    downloadsCta: 'Aller aux téléchargements',
  },

  recovery: {
    aria: 'Récupération',
    eyebrow: 'Récupération',
    title: 'Récupération',
    lead: 'Pulsar OS dispose d’un environnement de récupération, dans le style de macOS Recovery. L’ISO Live l’inclut aussi, avec des entrées Installateur, Débogage et Récupération dans rEFInd. Voici tout ce qu’il fait.',
    imageAlt: 'Récupération de Pulsar OS',
    groups: [
      {
        title: 'Restaurer',
        items: [
          { title: 'Instantanés du système', description: 'Revenez à l’état précédant une mise à jour. Les instantanés btrfs se font tout seuls avant une mise à jour, ou à la main, et se restaurent depuis Récupération.' },
          { title: 'Réinstaller Pulsar OS', description: 'Utilise l’image enregistrée sur la machine. Conserve vos comptes et /home.' },
          { title: 'Restaurer depuis une clé USB', description: 'Cherche des images .squashfs sur une clé USB, ou vous laisse choisir un fichier.' },
          { title: 'Récupération par Internet', description: 'Télécharge un système neuf. Vous choisissez le système, la version et le miroir. Affiche la vitesse et le temps restant, peut être annulée et vérifie le SHA-256. Remplace uniquement le système et conserve /home.' },
          { title: 'Sans image', description: 'S’il n’y a pas d’image de récupération, une page l’explique et propose une clé USB ou Internet.' },
          { title: 'Disque de destination et chiffrement', description: 'Choisissez où restaurer et déverrouillez les disques chiffrés avec LUKS grâce à votre mot de passe.' },
          { title: 'Choisissez vos applis', description: 'Cochez les applis et les pilotes à réinstaller après la restauration.' },
          { title: 'Wi-Fi', description: 'Connectez-vous à des réseaux, y compris masqués, depuis la page Wi-Fi ou la barre des menus.' },
        ],
      },
      {
        title: 'Outils',
        items: [
          { title: 'Utilitaire de disque', description: 'Gère les disques et les partitions avec GParted.' },
          { title: 'Sauver des fichiers', description: 'Copie vos dossiers utilisateur sur une clé USB.' },
          { title: 'Terminal du système', description: 'Un terminal root dans votre système installé.' },
          { title: 'Terminal', description: 'Un terminal root du système de récupération lui-même.' },
          { title: 'Journaux et partage', description: 'Consultez les journaux et partagez-les avec un QR animé (scannez-le sur qrs.inled.es) ou avec FlyDrop.' },
          { title: 'Seafari', description: 'Un navigateur web pour chercher de l’aide.' },
          { title: 'Disposition du clavier', description: 'Choisissez parmi 8 dispositions. Redémarrer et Éteindre sont dans la barre des menus.' },
          { title: '8 langues', description: 'L’interface est traduite en 8 langues.' },
        ],
      },
    ],
  },

  faq: {
    badge: 'Des questions ? Des réponses.',
    title: 'Questions fréquentes',
    subtitle: 'Tout ce que vous devez savoir sur l’édition PulsarOS Bitten Fruit.',
    items: [
      {
        question: 'Pourquoi choisir Pulsar OS plutôt que d’autres distros de type Mac ?',
        answer:
          'La plupart des distributions de type Mac qui existent aujourd’hui sont développées par une seule personne et ne sont belles qu’au premier regard, mais ne sont pas vraiment utilisables ensuite. D’autres disent exécuter des applis Mac, mais sont entièrement faites avec l’IA.',
      },
      {
        question: 'Est-ce un vrai système ? Est-ce un autre bricolage vibe-codé ?',
        answer:
          'On voit actuellement fleurir des distributions Linux, voire des systèmes d’exploitation soi-disant faits de zéro par des gens sans aucune connaissance, que certains se définissent comme des vibe-coders, et d’autres sont même des arnaques dont les vidéos de démonstration sont de purs mockups HTML. Ne tombez pas dans ces pièges, faites confiance à un logiciel libre que vous pouvez essayer et vérifier, comme PulsarOS.',
      },
      {
        question: 'Puis-je l’installer sur mon MacBook ?',
        answer:
          'Bien sûr, sur les MacBook à puce Intel (ceux fabriqués avant 2020). Nous travaillons sur une nouvelle version qui inclut tous les pilotes pour que tout fonctionne parfaitement sur votre Mac.',
      },
      {
        question: 'Puis-je exécuter des applications macOS, Windows et Android ?',
        answer:
          'OUI. Vous pouvez exécuter les applis Windows sans émulation, avec un vrai Windows en dessous ; vous pouvez aussi exécuter des applications macOS comme si elles étaient natives, sans machine virtuelle, ou un système macOS complet. Et aussi les applications Android de votre téléphone sur le PC.',
      },
      {
        question: 'A-t-il une boutique d’applications ?',
        answer:
          'Oui, AppInstall est notre boutique d’applications : elle vous permet d’installer des applications dans plusieurs formats sans toucher au code. Nous incluons aussi Pulsar Store, qui permet d’installer des applications développées par des gens qui aiment Pulsar OS, vérifiées par intelligence artificielle.',
      },
    ],
    talkTitle: 'Rejoignez-nous et parlez avec la communauté',
    talkBodyHtml:
      'Bloqué sur l’installation ? Une proposition ? Vous voulez juste dire bonjour ? <strong class="text-on-surface-default">Notre communauté est sympa et nous sommes là tous les jours</strong> : quelle que soit votre question, quelqu’un répondra.',
    discordDesc: 'Le lieu le plus fréquenté',
    telegramDesc: 'Questions rapides et actualités.',
    githubDesc: 'Jetez un œil à la façon dont tout est fait.',
    auditBefore: 'Vous préférez vérifier par vous-même ?',
    auditLink: 'Auditez le code',
    auditAfter: 'Chaque ligne est publique.',
  },

  community: {
    aria: 'Les personnes derrière Pulsar OS',
    title: 'Les personnes derrière le projet',
    bodyHtml:
      'Quand vous contribuez à Pulsar OS, de quelque manière que ce soit, votre contribution est reconnue. Nous sommes une équipe qui grandit, rejoignez-nous ! <br />Nous sommes une communauté sympathique, sans élitisme, sans politique ni idéologie, sans mauvaise humeur, et nous nous aidons ensemble.',
    order: '(Par ordre d’arrivée)',
  },

  resources: {
    title: 'Liens utiles',
    subtitle: 'Des liens dont vous aurez probablement besoin, ici à portée de main',
    open: 'Ouvrir',
    items: [
      {
        title: 'Pulsar Store',
        description: 'Installez des applis créées par la communauté PulsarOS, vérifiées par l’IA.',
      },
      {
        title: 'Aide et documentation',
        description: 'Guides d’installation, de matériel, de contribution et bien plus.',
      },
      {
        title: 'Identité de marque',
        description:
          'Logos, typographie et couleur de Pulsar OS, avec les fichiers à télécharger.',
      },
    ],
  },

  footer: {
    aria: 'Navigation du pied de page',
    editionLabel: 'Édition Bitten Fruit',
    columns: [
      {
        title: 'Explorer PulsarOS',
        links: ['Nouveautés de la 2.0', 'Compatibilité', 'Pulsar Phone', 'Éditions', 'Récupération'],
      },
      {
        title: 'Télécharger',
        links: ['Télécharger l’ISO de Bitten Fruit', 'Notes de version'],
      },
      {
        title: 'Communauté',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Aide et code',
        links: ['Aide et documentation', 'Signaler un bug', 'Flux RSS', 'Dépôt GitHub'],
      },
    ],
    brandLink: 'Identité de marque',
    footnotes: [
      '1. Pulsar OS est un projet indépendant open source, sans affiliation, parrainage ni approbation d’Apple Inc.',
      '2. ™ Apple, macOS, Mac, iCloud, Finder, QuickTime Player, Spotlight, Time Machine, Mission Control, Touch ID, Face ID, Dynamic Island, AirDrop et AirPlay sont des marques commerciales d’Apple Inc., déposées aux États-Unis et dans d’autres pays et régions. Elles sont mentionnées uniquement pour indiquer à quelle fonction de macOS correspond chaque fonction de Pulsar OS. Les noms des fonctions de Pulsar OS sont propres.',
      '3. Chromecast, Android TV et Google Drive sont des marques de Google LLC ; Windows, OneDrive et Microsoft sont des marques de Microsoft Corporation. Les autres noms et marques appartiennent à leurs propriétaires respectifs.',
    ],
    moreWaysHtml:
      'Plus de façons d’obtenir PulsarOS : <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">téléchargez l’ISO de Bittenfruit</a> ou <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribuez sur GitHub</a>.',
    creditsHtml:
      'Premier site web développé par notre grand collaborateur <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (design principal)</a>. Nouveaux changements par <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Versions',
      bug: 'Signaler un bug',
      rss: 'Flux RSS',
      license: 'Licence MIT-INLED',
    },
  },

  banner: {
    text: 'Attention ! Nous préparons la 2.0, ce site contient des vidéos obsolètes et sera donc bientôt mis à jour',
    link: 'Rejoignez Discord pour rester informé →',
  },

  popup: {
    close: 'Fermer la fenêtre',
    comingSoon: 'Bientôt disponible',
    body: 'Le plus grand changement de Pulsar OS. Personne ne fait ce que nous faisons. Aucune distro n’y est parvenue. Restez attentifs !',
    discord: 'Rejoindre Discord',
    progress: "Voir la progression",
  },

  floating: {
    aria: 'Actions rapides',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Retour en haut',
    scrollAria: 'Revenir au début de la page',
  },

  lightbox: {
    maximize: 'Agrandir {name}',
    close: 'Fermer la vidéo',
    seek: 'Position de la vidéo',
    play: 'Lire',
    pause: 'Pause',
  },
} as Content;
