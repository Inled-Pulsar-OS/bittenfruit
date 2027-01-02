import { media, poster } from '../data/media.ts';
import type { Content } from './en';

export const it: Content = {
  meta: {
    title: 'PulsarOS Bittenfruit: l’esperienza macOS su Linux',
    description:
      'PulsarOS Bittenfruit riproduce l’interfaccia e l’esperienza di macOS con funzioni innovative mai viste su Linux. Gratis, open source e fatto dalla comunità.',
  },

  a11y: {
    skip: 'Vai al contenuto principale',
  },

  nav: {
    home: 'Home di PulsarOS Bitten Fruit',
    download: 'Scarica la ISO',
    language: 'Cambia lingua',
    theme: 'Attiva o disattiva la modalità scura',
    primary: 'Navigazione principale',
    overview: 'Panoramica',
    features: 'Funzioni',
    editions: 'Edizioni',
    faq: 'Domande',
    appStore: 'Pulsar Store',
    help: 'Aiuto',
    bug: 'Segnala un bug',
    rss: 'RSS',
    resources: 'Risorse',
  },

  hero: {
    titleHtml:
      'La vera<br />esperienza <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-on-surface-default text-transparent bg-clip-text">OS</span><br />su Linux',
    aria: 'Panoramica principale',
    download: 'Scarica',
    discord: 'Unisciti a Discord',
    madeBy: 'Fatto dalla comunità',
    trust: 'Oltre 1.000 persone si fidano di PulsarOS',
    trustSource: '(dati di SourceForge)',
    seenOn: 'Visto su',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Funzioni di Pulsar OS',
    heading: 'Pulsar OS sa fare più di altri sistemi!',
    subheading:
      'Pulsar OS 2.0 è il miglior clone di macOS finora.',
    items: [
      {
        title: 'App proprie',
        description:
          'Files (il nostro Finder™), Player, Impostazioni di Sistema, Monitor di Sistema e altre non sono più app di GNOME. Sono nostre, fatte per replicare quelle di macOS e più facili da mantenere. Non usano GTK, usano Pulsar UIKit, con cui chiunque può fare app. Anche lo store di app lo usa. Sono state fatte con cura e passione, e provate come daily driver per mesi per offrirti la migliore qualità.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Widget',
        description:
          'Widget sul desktop e nel centro notifiche, e puoi crearne di tuoi grazie a WidgetKit di PulsarOS',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Centro di controllo e Centro notifiche',
        description:
          'Un nuovo Centro di controllo e un nuovo Centro notifiche che sono come quelli di macOS e anche più belli. Puoi fissare le impostazioni del Centro di controllo come scorciatoie nella barra superiore.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Face Login & Touch Login',
        description: 'Accedi e sblocca con la tua impronta o con il tuo volto, come con Touch ID™ e Face ID™ su un Mac. Supporta fotocamere normali o a infrarossi, per un livello di sicurezza superiore.',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Sfondi animati (Live)',
        description:
          'Sfondi animati nella schermata di blocco e sul desktop, goditi i migliori.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'Un design in materiale traslucido su tutta l’interfaccia, ora con due nuovi tipi di Liquid Glass. Fatto dal nostro collaboratore Angelo, esperto di interfacce.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Isle',
        description:
          'Un’isola interattiva nella barra superiore, sulla scia della Dynamic Island™, che riunisce in un unico posto ciò che prima richiedeva di installare mille plugin e ti mostra a colpo d’occhio le informazioni più importanti.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Draw to Search e Shake to find',
        description:
          'Con Draw to Search cerchi con un tratto qualsiasi cosa sullo schermo e la cerchi su Google, la chiedi a Sayri o copi il testo con l’OCR. Con Shake to find scuoti il mouse e il cursore si ingrandisce per ritrovarlo. Saluta il futuro.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'Firewall di PulsarOS',
        description:
          'Dimentica le scomode configurazioni da terminale, proteggi il tuo computer in modo semplice',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'image',
      },
      {
        title: 'Vero menu globale',
        description:
          'I menu delle opzioni nella barra superiore, uno dei dettagli più noti di macOS ma tra i meno replicati: noi lo offriamo.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
      },
      {
        title: 'DiskVault (cifratura del disco)',
        description:
          'Cifra il tuo disco e proteggi i tuoi dati: se ti rubano il computer, non si porteranno via la cosa più importante, il suo contenuto.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video',
      },
      {
        title: 'Search Hub',
        description:
          'Se ti manca Spotlight™, ecco Search Hub: app, file e impostazioni da un unico posto. Trova le cose anche con il nome che avevano in macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video',
      },
      {
        title: 'FlyDrop',
        description:
          'Invia file e testo ai dispositivi vicini. È integrato ed è compatibile con le app di LocalSend e con Pulsar Phone.',
        media: media('flydrop'),
        poster: poster('flydrop'),
        kind: 'image' as const,
      },
      {
        title: 'FlyPlay',
        description:
          'Invia lo schermo e l’audio a un Chromecast o a qualsiasi TV con Android TV.',
        media: media('flyplay'),
        poster: poster('flyplay'),
        kind: 'video' as const,
      },
      {
        title: 'Icone tinte e Clear',
        description:
          'Siamo all’ultima tendenza, perché te la goda sul tuo PulsarOS',
        media: media('tinted-icons'),
        poster: poster('tinted-icons'),
        kind: 'image' as const,
      },
      {
        title: 'Ripristina sessione',
        description:
          'Riavvia o accendi il computer e ogni app, finestra e documento si riapre da solo. Riparti esattamente da dove avevi lasciato. Supporta anche l’ibernazione su disco.',
        media: media('session-hibernation'),
        poster: poster('session-hibernation'),
        kind: 'image' as const,
      },
      {
        title: 'Assistente IA Sayri',
        description:
          'L’alternativa sicura, più economica e funzionale a Openclaw! Provala ora.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video',
      },
      {
        title: 'Gestione delle finestre',
        description:
          'Vista divisa, gesti in stile Mission Control™, schermo intero in spazi di lavoro dinamici e adattamento fluido delle finestre per utenti avanzati.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video',
      },
      {
        title: 'AppInstall',
        description:
          'Installa qualsiasi pacchetto (pkg, deb, aur, estensione di gnome, pulsar store), chiedi all’IA della sicurezza di un’app e qual è la migliore per te. Ora fatto con Pulsar UIKit.',
        media: media('appinstall'),
        poster: poster('appinstall'),
        kind: 'image' as const,
      },
      {
        title: 'Flashback Machine',
        description:
          'Quando aggiorni il computer non avrai più errori: ti presentiamo la Flashback Machine, che ti permette di riportare il computer al suo stato funzionante anche nelle situazioni più difficili',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Rimappatura della tastiera',
        description:
          'Sei più dell’universo Mac o preferisci mantenere le scorciatoie di Linux e Windows? Nessun problema: cambia tutte le scorciatoie da Mac a Linux e viceversa.',
        media: media('keyboard-remap'),
        poster: poster('keyboard-remap'),
        kind: 'image' as const,
      },
    ],
  },
  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Logo di Pulsar Phone',
    eyebrow: 'Pulsar Phone',
    title: 'Il tuo telefono e il tuo PC, insieme',
    body: 'Pulsar Phone è un’app Android per Pulsar OS. Senza cavi e senza account.',
    items: [
      { title: 'Vedi il tuo PC', description: 'Gli schermi del tuo PC sul telefono, con l’audio.' },
      { title: 'Il telefono sul tuo PC', description: 'Lo schermo del telefono sul desktop, controllato con mouse e tastiera.' },
      { title: 'Terminale completo', description: 'Una vera shell con tasti speciali.' },
      { title: 'Appunti e FlyDrop', description: 'Appunti condivisi, e file, testo e link in entrambe le direzioni.' },
      { title: 'Touchpad remoto', description: 'Il telefono come trackpad e tastiera del PC.' },
      { title: 'Notifiche', description: 'Le notifiche del telefono sul desktop di Pulsar OS.' },
    ],
    more: 'Tutte le funzioni e il download',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Vedi tutte le funzioni di Pulsar Phone su pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibilità',
    title: 'Compatibilità',
    lead: 'App di altri sistemi, si eseguono qui.',
    ecosystemAlt: 'Loghi di macOS, Windows, Android e Linux',
    reimsAlt: 'Logo di reims vGPU',
    windowsLogoAlt: 'Logo di Pulsar Windows',
    phoneLogoAlt: 'Logo di Pulsar Phone',
    cards: [
      {
        id: 'macos-apps',
        title: 'App di macOS',
        body: 'Scarica file .dmg da Seafari e installali, eseguendo le applicazioni come native. Usa una tecnologia in fase di test, ed è esterna a noi, non viene distribuita dai nostri repository.',
        demoAria: 'Demo delle app di macOS',
      },
      {
        id: 'windows',
        title: 'App e sistema Windows',
        body: 'Un vero Windows funziona sotto il cofano, senza emulazione e con compatibilità del 100%. Le sue app compaiono nell’elenco delle applicazioni come native. Basato su WinBoat.',
        demoAria: 'Demo di Pulsar Windows',
      },
      {
        id: 'macos-full',
        title: 'Sistema macOS completo',
        body: 'OS VM: una macchina virtuale macOS completa con accelerazione grafica, con la nostra interfaccia per il progetto reims vGPU.',
        demoAria: 'Demo di macOS completo',
      },
      {
        id: 'phone-apps',
        title: 'App del telefono',
        body: 'Mostra le app del tuo telefono sul PC con Pulsar Phone.',
        imageAlt: 'Pulsar Phone che mostra un’app del telefono sul PC',
        link: 'Scopri di più',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  news: {
    aria: 'Avvisi e novità',
    title: 'Avvisi e novità',
    lead: 'Novità dal team di Pulsar OS.',
    latest: 'Ultimo avviso',
    more: 'Mostra più avvisi',
    less: 'Mostra meno avvisi',
  },
  noslop: {
    aria: 'Il nostro modo di usare l’IA',
    title: 'Niente pasticci, sì all’IA',
    alt: 'Sigillo: Certified. No slop, yes AI. Don’t hate. Trust the distro.',
    paragraphs: [
      'Siamo i primi interessati alla sicurezza e alla qualità di Pulsar OS. Ogni persona che collabora usa l’IA come ritiene utile, e revisioniamo a fondo il sistema prima di pubblicare.',
      'La revisione è umana, quindi possono sempre esserci piccoli difetti, ma dà più fiducia.',
      'Non reinventiamo ciò che è critico. Dove esiste già una soluzione matura, la usiamo. Così Pulsar OS offre fiducia ed è allo stesso tempo all’avanguardia grazie all’IA.',
      'Per noi l’IA è uno strumento: non la odiamo e non ne siamo pazzi.',
    ],
  },
  tech: {
    aria: 'Informazioni tecniche',
    title: 'Informazioni tecniche',
    lead: 'Cosa conviene sapere prima di fare una recensione di Pulsar OS.',
    items: [
      { label: 'Base', body: 'Basato su GNOME: versione 48 su Debian e versione 51 su Arch.' },
      { label: 'Fatto da noi', body: 'La maggior parte delle applicazioni incluse è fatta da noi. Usiamo anche altri progetti, che citiamo nel README di PKG.', linkLabel: 'Leggi il README di PKG' },
      { label: 'Finder', body: 'Il Finder è il nostro file manager. Non è Nautilus.' },
      { label: 'Impostazioni', body: 'Anche l’app Impostazioni è nostra.' },
      { label: 'Browser', body: 'Anche il browser Seafari (ora Sailor) è nostro.' },
      { label: 'Perché «Preview»', body: 'La 2.0 si chiama Preview perché non è ancora una release candidate (RC).' },
    ] as Array<{ label: string; body: string; linkLabel?: string }>,
  },
  reviews: {
    aria: 'Recensioni su YouTube',
    title: 'Recensioni su YouTube',
    lead: 'Cosa dicono i creator dopo aver provato Pulsar OS 2.0.',
    quote: 'Sembra più macOS di macOS.',
    quoteBy: 'Mattscreative, su YouTube',
    teamLabel: 'Risposta del team di Pulsar OS',
    play: 'Riproduci la recensione',
    responses: {
      sqQENxf1Xgo: 'Grazie per aver provato Pulsar OS 2.0 e per la recensione. Abbiamo risolto tutti gli errori che compaiono nel video e rilasceremo presto le correzioni.',
    } as Record<string, string>,
  },
  video: {
    aria: 'Video di Pulsar OS 2.0',
    play: 'Riproduci il video di Pulsar OS 2.0',
  },
  fly: {
    aria: 'FlyDrop e FlyPlay',
    flydrop: {
      logoAlt: 'Logo di FlyDrop',
      title: 'FlyDrop',
      body: 'Invia file e testo ai dispositivi vicini, come AirDrop™. È integrato in Pulsar OS e si basa sul protocollo di LocalSend, quindi è compatibile con le app di LocalSend e con Pulsar Phone.',
      demoAria: 'Video demo di FlyDrop',
      demoPlay: 'Riproduci la demo di FlyDrop',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'Logo di FlyPlay',
      title: 'FlyPlay',
      body: 'Come AirPlay™: invia lo schermo e l’audio a un Chromecast o a qualsiasi TV con Android TV, usando il protocollo di Chromecast.',
      soon: 'Video demo prossimamente',
    },
  },

  community20: {
    aria: 'Avanzamento di Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Avanzamento della 2.0',
    subtitle:
      'Screenshot e clip che i collaboratori caricano su Discord mentre lavorano. Potrebbero non riflettere lo stato della versione pubblicata.',
    cta: 'Vedi di più su 2.inled.es',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Precedente',
    next: 'Successivo',
    slide: 'Diapositiva {n} di {total}',
    by: 'Condiviso da {name}',
  },



  macbook: {
    aria: 'Dal vecchio MacBook al PC di punta',
    title: 'Dal tuo vecchio MacBook al tuo nuovo PC di punta',
    lead: 'Pulsar OS viene provato su computer di dieci anni fa e su portatili attuali. Queste cifre riguardano un caso concreto, non una promessa generale.',
    deviceTitle: 'Il nostro MacBook Air del 2014',
    deviceSpecs: 'Core i7-4650U · 8 GB di RAM · grafica HD 5000',
    videoTitle: 'Face login in funzione su un MacBook Air del 2014',
    videoText: 'La fotocamera FaceTime HD, con driver libero, serve per accedere con il tuo volto.',
    measuredNote: 'Misurato sul nostro MacBook Air del 2014. Non estrapolarlo ad altri computer.',
    stats: [
      { value: '2-3 %', label: 'di CPU a riposo', text: 'dopo l’ottimizzazione' },
      { value: '24 s → 15-17 s', label: 'di CPU all’avvio del desktop', text: 'prima 24 s' },
      { value: '1,4 s', label: 'per riattivarsi dalla sospensione', text: 'prima 31 s, per un ciclo del firmware ACPI' },
      { value: '1.x → 2.0', label: 'aggiornamento provato qui', text: '7 problemi risolti' },
      { value: 'FaceTime HD', label: 'e Face login', text: 'fotocamera con driver libero' },
      { value: 'Wi-Fi Broadcom', label: 'senza cercare driver', text: 'assistente Driver nelle Impostazioni' },
    ],
    flagshipTitle: 'E su un portatile moderno',
    flagshipText: 'Lo stesso sistema funziona su un portatile moderno ad altissima risoluzione con due schermi, con Liquid Glass in modalità Vivid.',
    extras: [
      { title: 'Fatto per durare.', text: 'Nessuna obsolescenza. Il tuo PC riceverà aggiornamenti finché non smetterà di funzionare.' },
      { title: 'Completamente gratis.', text: 'Niente licenze, niente abbonamenti, niente account. Non costa nulla, oggi e sempre.' },
      { title: 'Verificabile da un capo all’altro.', text: 'La ISO viene generata su GitHub Actions, con una configurazione che puoi controllare.' },
    ],
  },

  brandPage: {
    metaTitle: 'Identità del marchio | Pulsar OS',
    description: 'Logo, tipografia e colore di Pulsar OS, con i file del kit da scaricare.',
    eyebrow: 'Marchio',
    title: 'Identità del marchio',
    lead: 'Come si vede e come si scrive Pulsar OS: logo, tipografia e colore d’accento, con i file da scaricare.',
    logoTitle: 'Logo',
    logoLightAlt: 'Logo orizzontale di Pulsar OS per sfondi chiari',
    logoDarkAlt: 'Logo orizzontale di Pulsar OS per sfondi scuri',
    logoNote: 'Due sfere e il nome in Open Runde. Usa la versione chiara su sfondi chiari e quella scura su sfondi scuri.',
    markTitle: 'Simbolo e versioni monocromatiche',
    markColor: 'A colori',
    markBlack: 'Nero',
    markWhite: 'Bianco',
    markBlue: 'Blu',
    typeTitle: 'Tipografia',
    typeRundeText: 'Titoli ed elementi in evidenza, e l’orologio di sistema. Semibold e Bold. Licenza SIL OFL.',
    typeInterText: 'Testo, elenchi, menu, pulsanti ed etichette. Regular e Medium. Licenza SIL OFL.',
    colorTitle: 'Colore d’accento',
    colorName: 'Blu',
    colorSampleButton: 'Pulsante principale',
    colorSampleLink: 'Link in evidenza',
    colorContrast: 'Testo bianco su questo blu: contrasto 4,7:1.',
    usageTitle: 'Uso di base',
    spaceTitle: 'Spazio e dimensione',
    space: [
      'Lascia attorno al logo un margine libero pari al diametro della sfera piccola.',
      'Dimensione minima del logo orizzontale: 24 px di altezza sullo schermo. Al di sotto, usa solo il simbolo.',
      'Dimensione minima del simbolo: 16 px.',
    ],
    dontTitle: 'Cosa non fare',
    dont: [
      'Deformarlo, ruotarlo o separare le sfere.',
      'Cambiarne i colori o aggiungere ombre, contorni o bagliori.',
      'Riscrivere il nome con un altro carattere tipografico.',
      'Metterlo su foto molto dettagliate.',
    ],
    downloadsTitle: 'Download',
    downloads: [
      'Logo orizzontale, sfondo chiaro',
      'Logo orizzontale, sfondo scuro',
      'Simbolo a colori',
      'Simbolo monocromatico nero',
      'Simbolo monocromatico bianco',
      'Simbolo monocromatico blu',
    ],
  },

  editions: {
    aria: 'Edizioni e download',
    title: 'Installa e scarica',
    subtitle: 'Arch è l’edizione su cui ci concentriamo di più. Debian è più stabile.',
    cards: [
      {
        name: 'Edizione Arch',
        headline: 'Quella che consigliamo.',
        description: 'L’edizione su cui ci concentriamo di più.',
        badge: 'Consigliata',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Edizione Debian',
        headline: 'La più stabile.',
        description: 'Una base più stabile.',
        badge: 'Stabile',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'Entrambe le edizioni includono rEFInd e GRUB. La ISO di installazione si avvia con rEFInd.',
    uefiTitle: 'Solo UEFI',
    uefiBodyHtml:
      'Pulsar OS non è pensato per dispositivi con BIOS. Sono molto vecchi e GNOME non funzionerebbe. Per i dispositivi vecchi lanceremo presto la 3.0, basata su Hyprland.',
    installTitle: 'Si installa in circa un minuto',
    installBody:
      'Come Omarchy. Il tempo può variare in base al tuo hardware: noi l’abbiamo provato in una macchina virtuale.',
    installDemoAria: 'Demo dell’installazione di Pulsar OS 2.0',
    requirementsTitle: 'Cosa ti serve',
    requirements: [
      { id: 'arch', text: 'Un processore a 64 bit (AMD64)' },
      { id: 'ram', text: '4 GB di RAM' },
      { id: 'disk', text: '20 GB di spazio libero su disco' },
      { id: 'usb', text: 'Una chiavetta USB da 8 GB' },
    ],
    usbBodyHtml:
      'Per scrivere la ISO sulla chiavetta USB: su Windows usa <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> in <strong>modalità DD</strong>, e su Linux usa <strong>Dischi di GNOME</strong> (Ripristina immagine disco). Non usare Etcher né Ventoy.',
    downloadsTitle: 'Pronto a scaricare Pulsar OS?',
    downloadsBody: 'Puoi provarlo dal vivo dalla chiavetta USB senza installare nulla.',
    downloadsCta: 'Vai ai download',
  },

  recovery: {
    aria: 'Ripristino',
    eyebrow: 'Ripristino',
    title: 'Ripristino',
    lead: 'Pulsar OS ha un ambiente di ripristino, in stile macOS Recovery. Anche la ISO Live lo include, con voci Installatore, Debug e Ripristino in rEFInd. Ecco tutto quello che fa.',
    imageAlt: 'Ripristino di Pulsar OS',
    groups: [
      {
        title: 'Ripristinare',
        items: [
          { title: 'Snapshot di sistema', description: 'Torna allo stato precedente a un aggiornamento. Gli snapshot btrfs si creano da soli prima di aggiornare, o a mano, e si ripristinano da Ripristino.' },
          { title: 'Reinstallare Pulsar OS', description: 'Usa l’immagine salvata sul computer. Conserva i tuoi account e /home.' },
          { title: 'Ripristinare da USB', description: 'Cerca immagini .squashfs su una chiavetta USB, oppure ti lascia scegliere un file.' },
          { title: 'Ripristino via Internet', description: 'Scarica un sistema nuovo. Scegli sistema, versione e mirror. Mostra velocità e tempo rimanente, si può annullare e controlla SHA-256. Sostituisce solo il sistema e conserva /home.' },
          { title: 'Senza immagine', description: 'Se non c’è un’immagine di ripristino, una pagina lo spiega e propone USB o Internet.' },
          { title: 'Disco di destinazione e cifratura', description: 'Scegli dove ripristinare e sblocca i dischi cifrati con LUKS con la tua password.' },
          { title: 'Scegli le tue app', description: 'Seleziona quali app e driver vengono reinstallati dopo il ripristino.' },
          { title: 'Wi-Fi', description: 'Connettiti alle reti, anche nascoste, dalla pagina Wi-Fi o dalla barra dei menu.' },
        ],
      },
      {
        title: 'Strumenti',
        items: [
          { title: 'Utility Dischi', description: 'Gestisci dischi e partizioni con GParted.' },
          { title: 'Salvare i file', description: 'Copia le tue cartelle utente su una chiavetta USB.' },
          { title: 'Terminale di sistema', description: 'Un terminale root dentro il tuo sistema installato.' },
          { title: 'Terminale', description: 'Un terminale root del sistema di ripristino stesso.' },
          { title: 'Registri e condivisione', description: 'Consulta i registri e condividili con un QR animato (scansionalo su qrs.inled.es) o con FlyDrop.' },
          { title: 'Seafari', description: 'Un browser web per cercare aiuto.' },
          { title: 'Layout della tastiera', description: 'Scegli tra 8 layout. Riavvia e Spegni sono nella barra dei menu.' },
          { title: '8 lingue', description: 'L’interfaccia è tradotta in 8 lingue.' },
        ],
      },
    ],
  },

  faq: {
    badge: 'Domande? Risposte.',
    title: 'Domande frequenti',
    subtitle: 'Tutto quello che devi sapere sull’edizione PulsarOS Bitten Fruit.',
    items: [
      {
        question: 'Perché dovrei scegliere Pulsar OS e non altre distro in stile Mac?',
        answer:
          'La maggior parte delle distribuzioni in stile Mac che esistono ora è sviluppata da una sola persona e a prima vista sembra buona, ma poi non è davvero utilizzabile. Altre dicono di eseguire app Mac, ma sono fatte interamente con l’IA.',
      },
      {
        question: 'È un sistema vero? È un altro pasticcio fatto a colpi di vibe coding?',
        answer:
          'Oggi stiamo assistendo a un boom di distribuzioni Linux o persino di sistemi operativi presumibilmente fatti da zero da gente con zero conoscenze, alcuni dei quali si definiscono vibe coder, e altri ancora sono truffe i cui video dimostrativi sono puri mockup in html. Non cadere in questi scam, fidati del software libero che puoi provare e controllare, come PulsarOS.',
      },
      {
        question: 'Posso installarlo sul mio MacBook?',
        answer:
          'Certo che puoi sui MacBook con chip Intel (quelli prodotti prima del 2020). Stiamo lavorando a una nuova versione che include tutti i driver perché tutto funzioni alla perfezione sul tuo Mac.',
      },
      {
        question: 'Posso eseguire applicazioni di macOS, Windows e Android?',
        answer:
          'SÌ. Puoi eseguire le app di Windows senza emulazione, con un vero Windows sotto il cofano; puoi anche eseguire applicazioni di macOS come native, senza una macchina virtuale, oppure un sistema macOS completo. E anche le applicazioni Android del tuo telefono sul PC.',
      },
      {
        question: 'Ha uno store di applicazioni?',
        answer:
          'Sì, AppInstall è il nostro store di applicazioni: ti permette di installare applicazioni in vari formati senza toccare codice. Includiamo anche Pulsar Store, che permette di installare applicazioni sviluppate da persone che amano Pulsar OS, controllate dall’intelligenza artificiale.',
      },
    ],
    talkTitle: 'Unisciti e parla con la comunità',
    talkBodyHtml:
      'Bloccato con l’installazione? Hai una proposta? Vuoi solo salutare? <strong class="text-on-surface-default">La nostra comunità è gentile e siamo qui tutti i giorni</strong>: per qualsiasi dubbio, qualcuno risponderà.',
    discordDesc: 'Il posto più frequentato',
    telegramDesc: 'Domande rapide e novità.',
    githubDesc: 'Dai un’occhiata a com’è fatto tutto.',
    auditBefore: 'Preferisci controllare da solo?',
    auditLink: 'Verifica il codice',
    auditAfter: 'Ogni riga è pubblica.',
  },

  community: {
    aria: 'Le persone dietro Pulsar OS',
    title: 'Le persone dietro il progetto',
    bodyHtml:
      'Quando contribuisci a Pulsar OS, in qualsiasi modo, il tuo contributo viene riconosciuto. Siamo una squadra che cresce, unisciti! <br />Siamo una comunità amichevole, senza elitismo, senza politica né ideologia, senza cattivo umore e aiutandoci a vicenda.',
    order: '(In ordine di ingresso)',
  },

  resources: {
    title: 'Link utili',
    subtitle: 'Link che probabilmente ti serviranno, qui a portata di mano',
    open: 'Apri',
    items: [
      {
        title: 'Pulsar Store',
        description: 'Installa app create dalla comunità di PulsarOS, controllate dall’IA.',
      },
      {
        title: 'Aiuto e documentazione',
        description: 'Guide su installazione, hardware, contributi e molto altro.',
      },
      {
        title: 'Identità del marchio',
        description:
          'Loghi, tipografia e colore di Pulsar OS, con i file da scaricare.',
      },
    ],
  },

  footer: {
    aria: 'Navigazione del piè di pagina',
    editionLabel: 'Edizione Bitten Fruit',
    columns: [
      {
        title: 'Esplora PulsarOS',
        links: ['Novità della 2.0', 'Compatibilità', 'Pulsar Phone', 'Edizioni', 'Ripristino'],
      },
      {
        title: 'Download',
        links: ['Scarica la ISO di Bitten Fruit', 'Note di rilascio'],
      },
      {
        title: 'Comunità',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Aiuto e codice',
        links: ['Aiuto e documentazione', 'Segnala un bug', 'Feed RSS', 'Repository GitHub'],
      },
    ],
    brandLink: 'Identità del marchio',
    footnotes: [
      '1. Pulsar OS è un progetto indipendente open source, senza affiliazione, sponsorizzazione né approvazione di Apple Inc.',
      '2. ™ Apple, macOS, Mac, iCloud, Finder, QuickTime Player, Spotlight, Time Machine, Mission Control, Touch ID, Face ID, Dynamic Island, AirDrop e AirPlay sono marchi di Apple Inc., registrati negli USA e in altri paesi e regioni. Vengono citati solo per indicare a quale funzione di macOS corrisponde ciascuna funzione di Pulsar OS. I nomi delle funzioni di Pulsar OS sono propri.',
      '3. Chromecast, Android TV e Google Drive sono marchi di Google LLC; Windows, OneDrive e Microsoft sono marchi di Microsoft Corporation. Gli altri nomi e marchi appartengono ai rispettivi proprietari.',
    ],
    moreWaysHtml:
      'Altri modi per avere PulsarOS: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">scarica la ISO di Bittenfruit</a> o <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribuisci su GitHub</a>.',
    creditsHtml:
      'Primo sito sviluppato dal nostro grande collaboratore <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (design principale)</a>. Nuove modifiche di <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Versioni',
      bug: 'Segnala un bug',
      rss: 'Feed RSS',
      license: 'Licenza MIT-INLED',
    },
  },

  banner: {
    text: 'Attenzione! Stiamo preparando la 2.0, questo sito contiene video non aggiornati quindi riceverà presto degli aggiornamenti',
    link: 'Unisciti a Discord per restare aggiornato →',
  },

  popup: {
    close: 'Chiudi finestra',
    comingSoon: 'Prossimamente',
    body: 'Il più grande cambiamento di Pulsar OS. Nessuno fa quello che facciamo noi. Nessuna distro è riuscita a fare questo. Resta sintonizzato!',
    discord: 'Unisciti a Discord',
    progress: "Vedi l’avanzamento",
  },

  floating: {
    aria: 'Azioni rapide',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Torna su',
    scrollAria: 'Torna all’inizio della pagina',
  },

  lightbox: {
    maximize: 'Massimizza {name}',
    close: 'Chiudi video',
    seek: 'Posizione del video',
    play: 'Riproduci',
    pause: 'Pausa',
  },
} as Content;
