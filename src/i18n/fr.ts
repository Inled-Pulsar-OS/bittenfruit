import { media, poster, type Content } from './en';

export const fr: Content = {
  meta: {
    title: 'PulsarOS Bitten Fruit : L’expérience macOS, sans Mac',
    description:
      'PulsarOS Bittenfruit reproduit l’interface et l’expérience de macOS avec des fonctions inédites sous Linux. Gratuit, open source et fait par la communauté.',
  },

  a11y: {
    skip: 'Aller au contenu principal',
  },

  nav: {
    home: 'Accueil de PulsarOS Bitten Fruit',
    download: 'Télécharger l’ISO',
    language: 'Changer de langue',
    primary: 'Navigation principale',
    overview: 'Aperçu',
    features: 'Fonctionnalités',
    editions: 'Éditions',
    faq: 'Questions',
    appStore: 'App Store',
    help: 'Aide',
    bug: 'Signaler un bug',
    rss: 'RSS',
    resources: 'Ressources',
  },

  hero: {
    titleHtml:
      'La véritable<br />expérience <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span><br />sous Linux',
    aria: 'Aperçu principal',
    phrases: [
      'Sans réinventer la roue',
      'Fondé sur les besoins réels des utilisateurs',
      'Pas un énième GNOME/KDE avec un thème par-dessus',
      'Sans AI slop ni haine : l’IA comme un outil',
      'Avec un véritable écosystème, du mobile à Windows',
      'Avec le support direct des développeurs',
    ],
    comingSoon: 'Bientôt disponible',
    discord: 'Rejoindre Discord',
    madeBy: 'Fait par la communauté',
    trust: '+1 000 personnes font confiance à PulsarOS',
    trustSource: '(données SourceForge)',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Fonctionnalités de Pulsar OS',
    heading: 'Pulsar OS peut faire plus que les autres systèmes !',
    subheading:
      'Découvrez les fonctions qui font de Bitten Fruit la véritable expérience macOS sous Linux.',
    items: [
      {
        title: 'Nos propres applis, façon macOS',
        description:
          'Finder, QuickTime Player, Réglages Système, Moniteur d’activité et d’autres ne sont plus des applis GNOME. Ce sont les nôtres, conçues avec soin pour ressembler à leurs équivalents macOS et se comporter comme eux, et plus faciles à maintenir. Elles n’utilisent pas GTK : elles utilisent Pulsar UIKit, que tout le monde peut utiliser pour créer des applis. Même l’App Store l’utilise désormais.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Widgets de bureau',
        description:
          'Des widgets directement sur votre bureau, qui fonctionnent ensemble et reposent sur notre propre spécification WidgetKit, pour que tout le monde puisse en créer.',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Nouveau Centre de contrôle et Centre de notifications',
        description:
          'Reconstruits de zéro. Épinglez n’importe quel réglage du Centre de contrôle comme raccourci dans la barre du haut et accédez-y en un clic.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Touch ID et Face ID',
        description:
          'Touch ID et Face ID, avec protection contre l’usurpation d’identité',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video' as const,
      },
      {
        title: 'Fonds d’écran animés (Live)',
        description:
          'Des fonds d’écran animés sur le bureau, l’écran de connexion et, nouveauté de la 2.0, l’écran verrouillé.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'Un superbe design de matière translucide qui traverse toute l’interface, avec désormais deux nouveaux types de Liquid Glass. Profondeur, lumière et raffinement sur chaque surface. Créé par notre collaborateur Angelo, expert en UI.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Notch, désormais basé sur Isle',
        description:
          'Ce que vous avez toujours voulu du notch de macOS, et pour quoi il fallait installer mille extensions : tout-en-un, ici. Reconstruit sur Isle.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Encercler pour rechercher',
        description:
          'Secouez le curseur, encerclez n’importe quoi à l’écran et cherchez-le sur Google, demandez à Sayri ou copiez le texte par OCR.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video' as const,
      },
      {
        title: 'Pare-feu de PulsarOS',
        description:
          'PulsarOS inclut UFW par défaut avec notre interface de pare-feu unique, vraiment simple à configurer. Quand une appli veut écouter sur un port, Pulsar vous demande : plus besoin de vous battre avec la configuration.',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'video' as const,
      },
      {
        title: 'Vrai menu global',
        description:
          'Aucune distro Linux ne l’a sous GNOME. Une véritable barre de menus globale en haut de l’écran, comme sur macOS, pour toutes les applis.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video' as const,
      },
      {
        title: 'Pulsar VPN',
        description:
          'Oubliez le casse-tête Wireguard : Pulsar OS inclut une interface simple pour Tailscale. Connectez-vous, c’est prêt.',
        media: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        kind: 'image' as const,
      },
      {
        title: 'FileVault (chiffrement)',
        description:
          'Chiffrez votre disque et protégez vos données : si on vous vole l’ordinateur, on ne repartira pas avec le plus important, son contenu.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video' as const,
      },
      {
        title: 'Le meilleur Spotlight',
        description:
          'Dites adieu à la laideur crasse du Spotlight de macOS 27. Celui de PulsarOS fait bien plus que celui de macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video' as const,
      },
      {
        title: 'Restauration de session',
        description:
          'Redémarrez ou allumez, et chaque appli, fenêtre et document se rouvre tout seul. Vous reprenez exactement là où vous en étiez. Aucune distro Linux ne fait ça.',
        media: media('session-restore'),
        poster: poster('session-restore'),
        kind: 'video' as const,
      },
      {
        title: 'Assistant IA Sayri',
        description:
          'L’alternative sûre, moins chère et fonctionnelle à Openclaw ! Essayez-la dès maintenant.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video' as const,
      },
      {
        title: 'Gestion des fenêtres',
        description:
          'Affichage divisé, gestes Mission Control, plein écran dans des espaces de travail dynamiques et ajustement fluide des fenêtres pour les utilisateurs avancés.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video' as const,
      },
      {
        title: 'Finder, reconstruit',
        description:
          'Notre propre Finder, qui n’est plus Nautilus. Le gestionnaire de fichiers que vous connaissez : navigation façon Mac, aperçus, étiquettes et Google Drive, Dropbox, OneDrive, Nextcloud et plus de 50 services cloud, là où sont vos fichiers.',
        media: media('nautilus-providers'),
        poster: poster('nautilus-providers'),
        kind: 'video' as const,
      },
      {
        title: 'App Store',
        description:
          'Désormais construit avec Pulsar UIKit. Installez n’importe quel paquet (pkg, deb, aur, extension GNOME, Pulsar Store), demandez à l’IA si une appli est sûre et laquelle est la meilleure pour vous.',
        media: media('app-store'),
        poster: poster('app-store'),
        kind: 'video' as const,
      },
      {
        title: 'Time Machine',
        description:
          'Des sauvegardes de tout votre système, stockées où vous voulez : un serveur réseau, l’un des 50 services cloud ou une clé USB. Si votre ordinateur casse, remettez tout en place.',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video' as const,
      },
      {
        title: 'Récupération intégrée',
        description:
          'La seule distribution Linux avec un système de récupération isolé, conçu pour les cas les plus extrêmes, pour récupérer votre ordinateur, vos données et votre système sans perdre de fichiers.',
        media: media('recovery'),
        poster: poster('recovery'),
        kind: 'video' as const,
      },
      {
        title: 'Remappage du clavier',
        description:
          'Plutôt univers Mac ou vous préférez garder les raccourcis Linux et Windows ? Aucun problème : passez tous les raccourcis de Mac à Linux, et inversement.',
        media: media('remap-live-wallpaper'),
        poster: poster('remap-live-wallpaper'),
        kind: 'video' as const,
      },
    ],
  },

  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Logo Pulsar Phone',
    eyebrow: 'Pulsar Phone',
    title: 'Votre téléphone et votre PC, ensemble',
    body: 'Une appli Android qui relie votre téléphone à Pulsar OS. Sans câbles, sans comptes, sans applis intermédiaires.',
    items: [
      {
        title: 'Voir votre PC',
        description: 'N’importe lequel de vos écrans, en direct sur le téléphone, avec le son du PC.',
      },
      {
        title: 'Le téléphone sur votre PC',
        description: 'Affichez le téléphone et ses applis sur le bureau et contrôlez-les avec la souris et le clavier.',
      },
      {
        title: 'Terminal complet',
        description: 'Un vrai shell avec touches spéciales, de n’importe où.',
      },
      {
        title: 'Presse-papiers et FlyDrop',
        description: 'Synchronisez le presse-papiers et envoyez fichiers, texte et liens dans les deux sens.',
      },
      {
        title: 'Pavé tactile à distance',
        description: 'Utilisez le téléphone comme pavé tactile et clavier pour le PC.',
      },
      {
        title: 'Notifications',
        description: 'Les notifications de votre téléphone s’affichent sur le bureau de Pulsar OS.',
      },
    ],
    more: 'Voir toutes les fonctions et télécharger',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Voir toutes les fonctions de Pulsar Phone sur pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibilité',
    eyebrow: 'Compatibilité',
    title: 'Exécutez nativement les applis d’autres mondes.',
    lead: 'Les applis Windows, macOS et Android vivent dans votre liste d’applis et s’ouvrent comme n’importe quelle autre.',
    cards: [
      {
        id: 'windows',
        logoAlt: 'Logo Pulsar Windows',
        badge: '100 % compatible',
        title: 'Pulsar Windows',
        body: 'Lance un vrai Windows par-dessus Pulsar OS, sans émulation. Vos applis Windows fonctionnent exactement comme sous Windows, mais apparaissent dans la liste d’applis et s’ouvrent comme des applis natives. Basé sur WinBoat.',
        demoAria: 'Démo de Pulsar Windows',
      },
      {
        id: 'macos-apps',
        badge: 'Bêta précoce',
        title: 'Applis macOS',
        body: 'Téléchargez un .dmg dans Seafari (il peut se faire passer pour Safari sur macOS), ouvrez-le et installez l’appli. Elle s’exécute dans une fenêtre native, sans VM complète. C’est encore très vert, et cela dépend d’un composant externe et fermé que nous ne distribuons pas.',
        demoAria: 'Démo des applis macOS exécutées nativement',
      },
      {
        id: 'macos-full',
        badge: 'Notre création',
        title: 'macOS complet dans une VM',
        body: 'Exécutez une machine virtuelle macOS complète avec accélération graphique. Pulsar OS inclut une interface simple pour le projet reims vGPU afin de créer et gérer vos VM macOS.',
        demoAria: 'Démo de la machine virtuelle macOS complète',
      },
      {
        id: 'phone-apps',
        badge: 'Pulsar Phone',
        title: 'Les applis du téléphone sur votre PC',
        body: 'Grâce à Pulsar Phone, les applis de votre téléphone peuvent s’afficher et s’utiliser directement sur l’écran de votre PC.',
        link: 'En savoir plus',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  community20: {
    aria: 'Galerie de la communauté Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Vu par la communauté',
    subtitle: 'De vraies captures et vidéos partagées par des personnes qui utilisent la 2.0 en ce moment.',
    cta: 'Voir plus sur 2.inled.es',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Précédent',
    next: 'Suivant',
    slide: 'Diapositive {n} sur {total}',
    by: 'Partagé par {name}',
  },

  benefits: {
    aria: 'Pourquoi Pulsar OS',
    heading: 'Et bien plus encore.',
    items: [
      {
        title: 'De mieux en mieux',
        description:
          'Les nouvelles versions, nouvelles applis et améliorations arrivent en continu. Votre système avance dès le jour de sa sortie, et chaque jour après.',
      },
      {
        title: 'Fait pour durer.',
        description:
          'Sans obsolescence. Votre PC recevra des mises à jour jusqu’à ce qu’il ne puisse plus fonctionner.',
      },
      {
        title: 'Entièrement gratuit.',
        description:
          'Sans licence, sans abonnement, sans compte. Téléchargez, installez, utilisez. Ça ne coûte rien, aujourd’hui et toujours.',
      },
      {
        title: 'La première distro auditable de bout en bout',
        description:
          'Tout est traité dans un système appelé GitHub Actions, dont vous pouvez consulter la configuration. L’ISO y est générée, pas sur nos ordinateurs : nous sommes donc la première distro auditable de bout en bout.',
      },
      {
        title: 'Une nouvelle vie pour votre vieux Mac ou PC',
        description:
          'Ce Mac qui prend la poussière dans un tiroir peut se sentir neuf : le même confort, les mêmes repères, des années d’utilisation en plus.',
      },
      {
        title: 'Gratuit et confortable.',
        description:
          'Sortez de l’écosystème Apple sans rien perdre du confort. Tout est là où vous l’attendez, exactement comme vous le connaissez.',
      },
    ],
  },

  cloud: {
    badge: 'Intégration à Finder',
    title: 'Compatibilité native avec 55 services cloud',
    subtitle:
      'Accédez à OneDrive, Google Drive, iCloud, Dropbox, Nextcloud et Proton Drive directement dans Finder, sans latence de synchronisation.',
    more: '+ 47 autres via Rclone',
  },

  editions: {
    aria: 'Éditions disponibles, gestionnaires d’amorçage et téléchargements',
    title: 'Choisissez votre édition',
    subtitle:
      'Deux éditions. Toutes deux démarrent avec rEFInd ou GRUB, et l’ISO d’installation démarre avec rEFInd.',
    cards: [
      {
        name: 'Édition Arch',
        headline: 'Notre recommandation.',
        description:
          'L’édition sur laquelle nous nous concentrons le plus : c’est donc celle qui reçoit tout en premier. Toujours à jour, avec les pilotes et paquets les plus récents.',
        badge: 'Recommandée',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Édition Debian',
        headline: 'Le choix le plus stable.',
        description:
          'Une base solide et simple pour qui privilégie la stabilité avant tout.',
        badge: 'Stable',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    uefiTitle: 'Ordinateurs UEFI uniquement',
    uefiBodyHtml:
      'Pulsar OS n’est pas conçu pour les appareils <strong>BIOS</strong>. Ils sont très anciens et GNOME y fonctionnerait mal. Pour les ordinateurs plus anciens, nous publierons bientôt <strong>Pulsar OS 3.0, basé sur Hyprland</strong>.',
    compatTitle: 'Ça marchera sur votre PC ?',
    compatLead:
      'Écrivez le modèle de votre PC et nous demanderons à Google AI s’il peut faire tourner Pulsar OS et quelle édition télécharger.',
    compatPlaceholder: 'ex. Lenovo ThinkPad T480, HP Pavilion 15, Dell Inspiron 3520…',
    compatInputAria: 'Modèle de votre PC',
    compatButton: 'Vérifier la compatibilité',
    compatNote:
      'Ouvre une recherche dans Google AI Mode avec votre modèle, les prérequis de Pulsar OS et l’édition qui convient.',
    compatQuery:
      'Mon ordinateur peut-il faire tourner Pulsar OS Bitten Fruit ? Modèle : {model}. Prérequis : processeur 64 bits (AMD64), 4 Go de RAM, 20 Go de disque, clé USB de 8 Go. A-t-il l’UEFI (les ordinateurs uniquement BIOS ne sont pas pris en charge) ? Quelle édition dois-je utiliser, Arch (recommandée) ou Debian (plus stable) ?',
    requirementsTitle: 'Ce qu’il vous faut',
    requirements: [
      { id: 'arch', text: 'Un processeur 64 bits (AMD64)' },
      { id: 'ram', text: '4 Go de RAM' },
      { id: 'disk', text: '20 Go d’espace disque libre' },
      { id: 'usb', text: 'Une clé USB de 8 Go. Rien de plus.' },
    ],
    requirementsScanButton: 'Vérifier ce PC',
    requirementsScanBusy: 'Vérification…',
    requirementsScanOk: 'Tout va bien',
    requirementsScanFail: 'Insuffisant',
    requirementsScanUnknown: 'Non vérifiable',
    requirementsScanManual: 'À vérifier',
    requirementsScanSummaryOk:
      'Semble compatible. C’est une estimation : votre navigateur ne voit pas tout.',
    requirementsScanSummaryFail:
      'Probablement incompatible. C’est une estimation basée sur ce que signale votre navigateur.',
    requirementsScanSummaryUnknown:
      'Votre navigateur ne peut pas tout confirmer. Vérifiez les lignes signalées ci-dessus, ou essayez en live.',
    requirementsScanLive:
      'Un doute ? Lancez Pulsar OS en live depuis la clé USB. Rien n’est installé ni modifié.',
    requirementsScanDownload: 'Télécharger',
    requirementsNoteHtml:
      'C’est tout. Et la meilleure façon de voir ce que ça donne ? <strong>Essayez-le sur votre propre PC</strong> : vous pouvez lancer Pulsar OS en direct depuis la clé USB, sans rien installer et sans changer ce qu’il y a déjà sur votre ordinateur.',
    usbTitle: 'Mettre Pulsar OS sur la clé USB',
    usbBodyHtml:
      'Sous Windows, utilisez <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> et, quand il le demande, choisissez le <strong>mode DD</strong>. Sous Linux, utilisez <strong>Disques de GNOME</strong> (« Restaurer une image disque »). Nous recommandons de <strong>ne pas utiliser Etcher</strong> ni <strong>Ventoy</strong> (encore expérimental avec ces ISO).',
    downloadsTitle: 'Prêt à télécharger Pulsar OS ?',
    downloadsBody:
      'Toutes les éditions et variantes d’amorçage sont sur notre page de téléchargements. Téléchargez l’ISO qui correspond à votre PC et essayez Pulsar OS en direct depuis la clé USB.',
    downloadsCta: 'Aller aux téléchargements',
    copied: 'Copié ✓',
  },

  recovery: {
    aria: 'Récupération',
    eyebrow: 'Récupération',
    title: 'Vous ne le casserez jamais.',
    lead:
      'Comme un Mac, Pulsar OS inclut une partition de récupération cachée. Mais nous sommes allés plus loin : aussi grave soit le désastre, il y a toujours un retour possible. Plus vous tombez bas, plus ça se complique, et pourtant chaque étape se récupère.',
    steps: [
      {
        title: 'Time Machine',
        description:
          'Votre système est sauvegardé sur un disque, une clé USB, un NAS ou l’un des 55 services cloud, et des instantanés sont créés automatiquement avant chaque mise à jour. Revenez en arrière depuis Récupération en quelques clics. On dirait même que rien ne s’est cassé.',
      },
      {
        title: 'Récupération par Internet',
        description:
          'Le système ne démarre pas ? Choisissez le système, la version et le miroir, et Récupération télécharge un système neuf avec progression, vitesse et temps restant, vérifié avec SHA-256. Seul le système est remplacé : vos fichiers dans /home restent intacts.',
      },
      {
        title: 'Récupération par USB',
        description:
          'Pas de réseau ? Branchez une clé USB contenant un squashfs à l’environnement live et restaurez depuis celle-ci.',
      },
      {
        title: 'L’ISO live',
        description:
          'Vous avez effacé le gestionnaire d’amorçage ET la partition de récupération ? L’ISO que vous avez téléchargée pour installer Pulsar OS contient un environnement de récupération complet. Démarrez-la et réparez, réinitialisez ou revenez en arrière. Vous n’êtes jamais bloqué.',
      },
    ],
    newTitle: 'Nouveautés de Récupération 2.0',
    newItems: [
      {
        title: 'Un langage clair',
        description: 'Chaque page explique ce qu’elle fait avec des mots simples, en 8 langues.',
      },
      {
        title: 'Wi-Fi intégré',
        description: 'Connectez-vous à n’importe quel réseau, même masqué, sans quitter Récupération.',
      },
      {
        title: 'Vous choisissez ce qui revient',
        description: 'Cochez les applis et pilotes à réinstaller après la restauration.',
      },
      {
        title: 'Sauvez vos fichiers',
        description: 'Copiez vos dossiers sur une clé USB avant de toucher à quoi que ce soit.',
      },
      {
        title: 'De vrais outils',
        description: 'Terminal root dans votre système installé, et Utilitaire de disque.',
      },
      {
        title: 'De l’aide rapidement',
        description: 'Partagez les journaux avec un QR code ou FlyDrop, et cherchez des réponses avec Seafari.',
      },
    ],
    bestCase: 'Meilleur cas',
    worstCase: 'Pire cas',
    level: 'Niveau {n}',
    reassuranceTitle: 'La panique ne fait pas partie du processus.',
    reassuranceBodyHtml:
      'Et avec <strong class="text-on-surface-default">Time Machine</strong>, qui fonctionne à merveille avec un disque, une clé USB, un NAS ou 55 services cloud, vos données n’ont jamais été en danger.',
  },

  faq: {
    badge: 'Des questions ? Des réponses.',
    title: 'Questions fréquentes',
    subtitle: 'Tout ce qu’il faut savoir sur l’édition PulsarOS Bitten Fruit.',
    items: [
      {
        question: 'Pourquoi choisir Pulsar OS plutôt qu’une autre distro façon Mac ?',
        answer:
          'La plupart des distributions façon Mac existantes sont développées par une seule personne et ne sont belles qu’en apparence : à l’usage, elles ne sont pas vraiment utilisables. D’autres prétendent faire tourner des applis Mac, mais sont entièrement faites avec de l’IA.',
      },
      {
        question: 'Qu’est-ce qui distingue Pulsar OS des autres distributions Linux ?',
        answer:
          'Les distributions Linux classiques ne vous donnent qu’une base et un environnement graphique, mais beaucoup n’ajoutent même pas de fonctionnalités et très peu innovent. Pulsar OS cherche à reproduire l’apparence et, surtout, la façon de travailler des systèmes que les gens utilisent, pour offrir le meilleur de Linux avec le meilleur de, ici, macOS.',
      },
      {
        question: 'Puis-je l’installer sur mon MacBook ?',
        answer:
          'Bien sûr, sur les MacBook à processeur Intel (fabriqués avant 2020). Nous travaillons sur une nouvelle version qui inclut tous les pilotes pour que tout fonctionne parfaitement sur votre Mac.',
      },
      {
        question: 'Puis-je exécuter des applications macOS, Windows et Android ?',
        answer:
          'Oui. Les applis Windows tournent dans un vrai Windows avec Pulsar Windows et apparaissent comme des applis natives. Pour macOS, vous pouvez lancer une VM macOS complète avec accélération graphique, et une couche de compatibilité en bêta précoce permet d’installer des applis macOS depuis un .dmg sans VM. Pulsar Phone peut aussi afficher les applis de votre téléphone Android sur votre PC.',
      },
      {
        question: 'A-t-il un App Store ?',
        answer:
          'Oui, nous incluons un programme pratique qui permet d’installer des applications dans plusieurs formats sans toucher au code. Nous incluons aussi Pulsar Store, qui permet d’installer des applications développées par des gens qui aiment Pulsar OS, vérifiées par intelligence artificielle.',
      },
    ],
    talkTitle: 'Rejoignez la communauté et discutez',
    talkBodyHtml:
      'Bloqué à l’installation ? Une idée ? Vous voulez juste dire bonjour ? <strong class="text-on-surface-default">Notre communauté est bienveillante et nous sommes là tous les jours</strong> : quelle que soit votre question, quelqu’un répondra.',
    discordDesc: 'L’endroit le plus animé',
    telegramDesc: 'Questions rapides et actualités.',
    matrixDesc: 'Ouvert et léger, pour les curieux.',
    githubDesc: 'Voyez comment tout est fabriqué.',
    auditBefore: 'Vous préférez vérifier par vous-même ?',
    auditLink: 'Auditez le code',
    auditAfter: 'Chaque ligne est publique.',
  },

  community: {
    aria: 'Les personnes derrière Pulsar OS',
    title: 'Les personnes derrière',
    bodyHtml:
      'Quand vous contribuez à Pulsar OS, de quelque manière que ce soit, votre contribution est reconnue. Nous sommes une équipe qui grandit, rejoignez-nous ! <br />Nous sommes une communauté sympathique, sans élitisme, sans politique ni idéologie, sans mauvaise humeur, et nous nous entraidons.',
    order: '(Par ordre d’arrivée)',
  },

  resources: {
    title: 'Liens utiles',
    subtitle: 'Les liens dont vous aurez probablement besoin, ici à portée de main',
    open: 'Ouvrir',
    items: [
      {
        title: 'App Store',
        description: 'Installez des applis créées par la communauté PulsarOS, vérifiées par IA.',
      },
      {
        title: 'Aide et documentation',
        description: 'Guides d’installation, matériel, contribution et bien plus.',
      },
      {
        title: 'Kit presse',
        description:
          'Vous voulez écrire sur Pulsar OS sur internet ? Voici des ressources prévues pour ça.',
      },
      {
        title: 'Signaler un bug',
        description: 'Quelque chose est cassé ? Dites-le-nous sur BugMe et nous le réparerons.',
      },
      {
        title: 'Flux RSS',
        description: 'Abonnez-vous et recevez chaque version et actualité dans votre lecteur.',
      },
    ],
  },

  footer: {
    aria: 'Navigation du pied de page',
    editionLabel: 'Édition Bitten Fruit',
    columns: [
      {
        title: 'Explorer PulsarOS',
        links: ['Les nouveautés de la 2.0', 'Compatibilité', 'Pulsar Phone', 'Éditions', 'Récupération'],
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
        title: 'Aide et code source',
        links: ['Aide et documentation', 'Signaler un bug', 'Flux RSS', 'Dépôt GitHub'],
      },
    ],
    footnotes: [
      '1. PulsarOS Bitten Fruit est un projet indépendant de distribution Linux open source. macOS, Mac, OpenCore et les éléments de design du logo Apple sont des marques déposées d’Apple Inc. aux États-Unis et dans d’autres pays et régions.',
    ],
    moreWaysHtml:
      'Autres façons d’obtenir PulsarOS : <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">téléchargez l’ISO de Bittenfruit</a> ou <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribuez sur GitHub</a>.',
    creditsHtml:
      'Premier site développé par notre formidable collaborateur <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (design principal)</a>. Nouveaux changements par <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Versions',
      bug: 'Signaler un bug',
      rss: 'Flux RSS',
      license: 'Licence MIT-INLED',
    },
  },

  banner: {
    text: 'Nous préparons la plus grande mise à jour de Pulsar OS : la version 2.0',
    link: 'Rejoignez Discord pour rester informé →',
  },

  popup: {
    close: 'Fermer la fenêtre',
    comingSoon: 'Bientôt disponible',
    body: 'Le plus grand changement de Pulsar OS. Personne ne fait ce que nous faisons. Aucune distro n’a réussi ça. Restez à l’écoute !',
    discord: 'Rejoindre Discord',
    progress: "Voir l'avancement",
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
  },
} as Content;
