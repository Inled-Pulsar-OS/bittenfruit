import { media, poster, type Content } from './en';

export const it: Content = {
  meta: {
    title: 'PulsarOS Bitten Fruit: L’esperienza macOS, senza un Mac',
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
    primary: 'Navigazione principale',
    overview: 'Panoramica',
    features: 'Funzioni',
    editions: 'Edizioni',
    faq: 'Domande',
    appStore: 'App Store',
    help: 'Aiuto',
    bug: 'Segnala un bug',
    rss: 'RSS',
    resources: 'Risorse',
  },

  hero: {
    titleHtml:
      'La vera<br />esperienza <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span><br />su Linux',
    aria: 'Panoramica principale',
    phrases: [
      'Senza reinventare la ruota',
      'Basato sui bisogni reali degli utenti',
      'Non è l’ennesimo GNOME/KDE con un tema sopra',
      'Niente AI slop né odio: l’IA come aiuto',
      'Con un ecosistema vero, dal telefono a Windows',
      'Con il supporto diretto degli sviluppatori',
    ],
    comingSoon: 'In arrivo',
    discord: 'Unisciti a Discord',
    madeBy: 'Fatto dalla comunità',
    trust: '+1.000 persone si fidano di PulsarOS',
    trustSource: '(dati SourceForge)',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Funzioni di Pulsar OS',
    heading: 'Pulsar OS può fare più degli altri sistemi!',
    subheading:
      'Pulsar OS 2.0 è il miglior clone di macOS finora. Ecco cosa ne fa la vera esperienza macOS su Linux.',
    items: [
      {
        title: 'Le nostre app, fatte come macOS',
        description:
          'Finder, QuickTime Player, Impostazioni di Sistema, Monitor di Sistema e altre non sono più app GNOME. Sono nostre, create con grande cura per avere l’aspetto e il comportamento delle controparti macOS, e più facili da mantenere. Non usano GTK: usano Pulsar UIKit, che chiunque può usare per creare app. Ora lo usa persino l’App Store.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video',
      },
      {
        title: 'Widget sul desktop',
        description:
          'Widget direttamente sul desktop, che funzionano insieme e si basano sulla nostra specifica WidgetKit, così chiunque può crearli.',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video',
      },
      {
        title: 'Nuovo Centro di controllo e Centro notifiche',
        description:
          'Ricostruiti da zero. Fissa qualunque impostazione del Centro di controllo come scorciatoia direttamente nella barra superiore e raggiungila con un clic.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video',
      },
      {
        title: 'Touch ID e Face ID',
        description: 'Touch ID e Face ID, con protezione contro l’imitazione dell’identità',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Wallpaper animati (Live)',
        description:
          'Wallpaper animati sul desktop, sulla schermata di accesso e, novità della 2.0, sulla schermata di blocco.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video',
      },
      {
        title: 'Liquid Glass',
        description:
          'Un bellissimo design in materiale traslucido che attraversa tutta l’interfaccia, ora con due nuovi tipi di Liquid Glass. Profondità, luce e raffinatezza su ogni superficie. Creato dal nostro collaboratore Angelo, esperto di UI.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video',
      },
      {
        title: 'Notch, ora basato su Isle',
        description:
          'Quello che hai sempre voluto dal Notch del tuo macOS e per cui dovevi installare mille estensioni: ora tutto in uno. Ricostruito sopra Isle.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video',
      },
      {
        title: 'Cerchia per cercare',
        description:
          'Scuoti il cursore, cerchia qualunque cosa sullo schermo e cercala su Google, chiedi a Sayri o copia il testo con l’OCR.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'Firewall di PulsarOS',
        description:
          'PulsarOS include UFW di default con la nostra unica interfaccia firewall davvero facile da configurare. Quando un’app prova ad ascoltare su una porta, Pulsar te lo chiede: niente più lotte con la configurazione.',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'video',
      },
      {
        title: 'Menu globale vero',
        description:
          'Nessuna distro Linux ce l’ha su GNOME. Una vera barra dei menu globale in cima allo schermo, come su macOS, per tutte le app.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
      },
      {
        title: 'Pulsar VPN',
        description:
          'Dimentica il mal di testa di Wireguard: Pulsar OS include un’interfaccia semplice per Tailscale. Accedi e basta.',
        media: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        kind: 'image',
      },
      {
        title: 'FileVault (cifratura)',
        description:
          'Cifra il disco e proteggi i tuoi dati: se ti rubano il computer, non si porteranno via la cosa più importante, il suo contenuto.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video',
      },
      {
        title: 'Il miglior Spotlight',
        description:
          'Dì addio alla squallida bruttezza dello Spotlight di macOS 27. Quello di PulsarOS fa molto più di quello di macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video',
      },
      {
        title: 'Ripristino sessione',
        description:
          'Riavvia o accendi e ogni app, finestra e documento si riaprono da soli. Riprendi esattamente da dove eri rimasto. Nessuna distro Linux lo fa.',
        media: media('session-restore'),
        poster: poster('session-restore'),
        kind: 'video',
      },
      {
        title: 'Assistente IA Sayri',
        description:
          'L’alternativa sicura, più economica e funzionante a Openclaw! Provala subito.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video',
      },
      {
        title: 'Gestione finestre',
        description:
          'Vista divisa, gesti di Mission Control, schermo intero in spazi di lavoro dinamici e ridimensionamento fluido per gli utenti avanzati.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video',
      },
      {
        title: 'Finder, ricostruito',
          description:
            'Il nostro Finder, non più Nautilus. Il gestore file che già conosci: navigazione in stile Mac, anteprime, tag e Google Drive, Dropbox, OneDrive, Nextcloud e oltre 50 servizi cloud proprio dove sono i tuoi file.',
        media: media('nautilus-providers'),
        poster: poster('nautilus-providers'),
        kind: 'video',
      },
      {
        title: 'App Store',
          description:
            'Ora creato con Pulsar UIKit. Installa qualunque pacchetto (pkg, deb, aur, estensione GNOME, Pulsar Store), chiedi all’IA se un’app è sicura e quale fa per te.',
        media: media('app-store'),
        poster: poster('app-store'),
        kind: 'video',
      },
      {
        title: 'Time Machine',
        description:
          'Backup di tutto il sistema, salvati dove vuoi: un server di rete, uno dei 50 servizi cloud o una USB. Se il computer si rompe, rimetti tutto a posto.',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Ripristino integrato',
        description:
          'L’unica distribuzione Linux con un sistema di ripristino isolato, pensato per i casi più estremi, per recuperare computer, dati e sistema senza perdere file.',
        media: media('recovery'),
        poster: poster('recovery'),
        kind: 'video',
      },
      {
        title: 'Rimappatura tastiera',
        description:
          'Sei più tipo da universo Mac o preferisci tenere le scorciatoie di Linux e Windows? Nessun problema: passa tutte le scorciatoie da Mac a Linux e viceversa.',
        media: media('remap-live-wallpaper'),
        poster: poster('remap-live-wallpaper'),
        kind: 'video',
      },
    ],
  },

  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Logo di Pulsar Phone',
    eyebrow: 'Pulsar Phone',
    title: 'Il tuo telefono e il tuo PC, insieme',
    body: 'Un’app Android che collega il telefono a Pulsar OS. Niente cavi, niente account, niente app intermedie.',
    items: [
      {
        title: 'Guarda il tuo PC',
        description: 'Uno qualunque dei tuoi schermi, in diretta sul telefono, con l’audio del PC.',
      },
      {
        title: 'Il telefono sul PC',
        description: 'Mostra il telefono e le sue app sul desktop e controllali con mouse e tastiera.',
      },
      {
        title: 'Terminale completo',
        description: 'Una vera shell con tasti speciali, da qualunque posto.',
      },
      {
        title: 'Appunti e FlyDrop',
        description: 'Sincronizza gli appunti e invia file, testo e link in entrambe le direzioni.',
      },
      {
        title: 'Touchpad remoto',
        description: 'Usa il telefono come trackpad e tastiera per il PC.',
      },
      {
        title: 'Notifiche',
        description: 'Le notifiche del telefono compaiono sul desktop di Pulsar OS.',
      },
    ],
    more: 'Scopri tutte le funzioni e scarica',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Scopri tutte le funzioni di Pulsar Phone su pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibilità',
    eyebrow: 'Compatibilità',
    title: 'Esegui app di altri mondi, in modo nativo.',
    lead: 'Le app Windows, macOS e Android vivono nella tua lista di app e si aprono come qualunque altra app.',
    cards: [
      {
        id: 'windows',
        logoAlt: 'Logo di Pulsar Windows',
        badge: '100% compatibile',
        title: 'Pulsar Windows',
        body: 'Esegue un vero Windows sopra Pulsar OS, senza emulazione. Le tue app Windows funzionano esattamente come su Windows, ma compaiono nella lista delle app e si aprono come app native. Basato su WinBoat.',
        demoAria: 'Demo di Pulsar Windows',
      },
      {
        id: 'macos-apps',
        badge: 'Beta iniziale',
        title: 'App macOS',
        body: 'Scarica un .dmg in Seafari (può fare da Safari su macOS), aprilo e installa l’app. Gira come finestra nativa, senza una macchina virtuale completa. È ancora molto acerba e dipende da un componente esterno e chiuso che non distribuiamo.',
        demoAria: 'Demo delle app macOS in esecuzione nativa',
      },
      {
        id: 'macos-full',
        badge: 'Fatto da noi',
        title: 'macOS completo in una VM',
        body: 'Esegui una macchina virtuale macOS completa con accelerazione grafica. Pulsar OS include una semplice interfaccia per il progetto reims vGPU per creare e gestire le tue VM macOS.',
        demoAria: 'Demo della macchina virtuale macOS completa',
      },
      {
        id: 'phone-apps',
        badge: 'Pulsar Phone',
        title: 'App del telefono sul PC',
        body: 'Grazie a Pulsar Phone, le app del tuo telefono possono essere mostrate e usate direttamente sullo schermo del PC.',
        link: 'Scopri di più',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  community20: {
    aria: 'Galleria della comunità di Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Visto dalla comunità',
    subtitle: 'Screenshot e clip reali condivisi da chi usa la 2.0 proprio adesso.',
    cta: 'Scopri di più su 2.inled.es',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Precedente',
    next: 'Successivo',
    slide: 'Diapositiva {n} di {total}',
    by: 'Condiviso da {name}',
  },

  benefits: {
    aria: 'Perché Pulsar OS',
    heading: 'E molto altro.',
    items: [
      {
        title: 'Meglio ogni volta',
        description:
          'Grazie alla nostra incredibile comunità, siamo tante persone attente a cose diverse: così riusciamo a trovare ciò che va migliorato e a metterlo in pratica perché tu ti goda la comodità.',
      },
      {
        title: 'Fatto per durare.',
        description:
          'Senza obsolescenza. Il tuo PC riceverà aggiornamenti finché non smetterà di poter funzionare.',
      },
      {
        title: 'Completamente gratis.',
        description:
          'Niente licenze, abbonamenti o account. Scaricalo, installalo, usalo. Non costa nulla, oggi e sempre.',
      },
      {
        title: 'La prima distro verificabile dall’inizio alla fine',
        description:
          'Tutto viene elaborato in un sistema chiamato GitHub Actions, la cui configurazione puoi controllare. La ISO viene generata lì, non sui nostri computer: siamo la prima distro verificabile dall’inizio alla fine.',
      },
      {
        title: 'Una nuova vita per il tuo vecchio Mac o PC',
        description:
          'Quel Mac che prende polvere in un cassetto può sentirsi nuovo: la stessa comodità, la stessa familiarità, anni di utilizzo in più.',
      },
      {
        title: 'Gratis e comodo.',
        description:
          'Esci dall’ecosistema Apple senza rinunciare a niente in fatto di comodità. Tutto è dove te lo aspetti, proprio come lo conosci.',
      },
    ],
  },

  cloud: {
    badge: 'Integrazione con Finder',
    title: 'Compatibilità nativa con 55 servizi cloud',
    subtitle:
      'Accedi a OneDrive, Google Drive, iCloud, Dropbox, Nextcloud e Proton Drive direttamente dentro Finder, senza latenza di sincronizzazione.',
    more: '+ 47 altri via Rclone',
  },

  editions: {
    aria: 'Edizioni disponibili, bootloader e download',
    title: 'Scegli la tua edizione',
    subtitle:
      'Due edizioni. Entrambe si avviano con rEFInd o GRUB, e la ISO di installazione parte con rEFInd.',
    cards: [
      {
        name: 'Edizione Arch',
        headline: 'La nostra scelta consigliata.',
        description:
          'L’edizione su cui ci concentriamo di più, quindi è quella che riceve tutto per prima. Sempre aggiornata, con i driver e i pacchetti più recenti.',
        badge: 'Consigliata',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Edizione Debian',
        headline: 'La scelta più stabile.',
        description:
          'Una base solida e semplice per chi mette la stabilità sopra ogni cosa.',
        badge: 'Stabile',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    uefiTitle: 'Solo computer UEFI',
    uefiBodyHtml:
      'Pulsar OS non è fatto per i dispositivi <strong>BIOS</strong>. Sono molto vecchi e GNOME non girerebbe bene. Per i computer più vecchi rilasceremo presto <strong>Pulsar OS 3.0, basato su Hyprland</strong>.',
    compatTitle: 'Funzionerà sul tuo PC?',
    compatLead:
      'Scrivi il modello del tuo PC e chiederemo a Google AI se può eseguire Pulsar OS e quale edizione scaricare.',
    compatPlaceholder: 'es. Lenovo ThinkPad T480, HP Pavilion 15, Dell Inspiron 3520…',
    compatInputAria: 'Modello del tuo PC',
    compatButton: 'Controlla la compatibilità',
    compatNote:
      'Apre una ricerca in Google AI Mode con il tuo modello, i requisiti di Pulsar OS e l’edizione giusta.',
    compatQuery:
      'Il mio computer può eseguire Pulsar OS Bitten Fruit? Modello: {model}. Requisiti: processore a 64 bit (AMD64), 4 GB di RAM, 20 GB di disco, USB da 8 GB. Ha UEFI (i computer solo BIOS non sono supportati)? Quale edizione devo usare, Arch (consigliata) o Debian (più stabile)?',
    requirementsTitle: 'Cosa ti serve',
    requirements: [
      { id: 'arch', text: 'Un processore a 64 bit (AMD64)' },
      { id: 'ram', text: '4 GB di RAM' },
      { id: 'disk', text: '20 GB di spazio libero su disco' },
      { id: 'usb', text: 'Una USB da 8 GB. Nient’altro.' },
    ],
    requirementsScanButton: 'Controlla questo PC',
    requirementsScanBusy: 'Controllo…',
    requirementsScanOk: 'Tutto ok',
    requirementsScanFail: 'Insufficiente',
    requirementsScanUnknown: 'Non verificabile',
    requirementsScanManual: 'Controlla tu',
    requirementsScanSummaryOk:
      'Sembra compatibile. È una stima: il browser non vede tutto.',
    requirementsScanSummaryFail:
      'Probabilmente non compatibile. È una stima basata su ciò che segnala il browser.',
    requirementsScanSummaryUnknown:
      'Il browser non può confermare tutto. Controlla le righe segnate sopra, oppure provalo in live.',
    requirementsScanLive:
      'Non sei sicuro? Avvia Pulsar OS in modalità live dalla USB. Non viene installato né modificato nulla.',
    requirementsScanDownload: 'Scarica',
    requirementsNoteHtml:
      'Tutto qui. E il modo migliore per capire che effetto fa? <strong>Provalo sul tuo PC</strong>: puoi avviare Pulsar OS in live dalla USB, senza installare nulla e senza cambiare ciò che c’è già sul computer.',
    usbTitle: 'Mettere Pulsar OS sulla USB',
    usbBodyHtml:
      'Su Windows usa <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> e, quando lo chiede, scegli la <strong>modalità DD</strong>. Su Linux usa <strong>Dischi di GNOME</strong> («Ripristina immagine disco»). Consigliamo di <strong>non usare Etcher</strong> né <strong>Ventoy</strong> (ancora sperimentale con queste ISO).',
    downloadsTitle: 'Pronto a scaricare Pulsar OS?',
    downloadsBody:
      'Tutte le edizioni e varianti di avvio sono nella nostra pagina dei download. Scarica la ISO che corrisponde al tuo PC e prova Pulsar OS in live dalla USB.',
    downloadsCta: 'Vai ai download',
    copied: 'Copiato ✓',
  },

  recovery: {
    aria: 'Ripristino',
    eyebrow: 'Ripristino',
    title: 'Non lo romperai mai.',
    lead:
      'Come un Mac, Pulsar OS include una partizione di ripristino nascosta. Ma siamo andati oltre: per quanto grave sia il disastro, c’è sempre un modo per tornare indietro. Più in basso cadi, peggio va, eppure ogni passo si recupera.',
    steps: [
      {
        title: 'Time Machine',
          description:
            'Il tuo sistema è salvato su un disco, una USB, un NAS o uno dei 55 servizi cloud, e prima di ogni aggiornamento vengono creati snapshot automatici. Torna indietro dal Ripristino in pochi clic. Non sembra nemmeno che qualcosa si sia rotto.',
      },
      {
        title: 'Ripristino via Internet',
          description:
            'Il sistema non si avvia? Scegli sistema, versione e mirror e il Ripristino scarica un sistema nuovo mostrando avanzamento, velocità e tempo rimanente, verificato con SHA-256. Viene sostituito solo il sistema: i tuoi file in /home restano intatti.',
      },
      {
        title: 'Ripristino via USB',
        description:
          'Niente rete? Collega una USB all’ambiente live che contiene un squashfs e ripristina da lì.',
      },
      {
        title: 'La ISO live',
        description:
          'Hai cancellato il bootloader E la partizione di ripristino? La ISO che hai scaricato per installare Pulsar OS contiene un ambiente di ripristino completo. Avviala e ripara, reimposta o torna indietro. Non resti mai fuori.',
      },
    ],
    newTitle: 'Novità del Ripristino 2.0',
    newItems: [
      {
        title: 'Linguaggio semplice',
        description: 'Ogni pagina spiega cosa fa con parole semplici, in 8 lingue.',
      },
      {
        title: 'Wi-Fi integrato',
        description: 'Collegati a qualunque rete, anche nascosta, senza uscire dal Ripristino.',
      },
      {
        title: 'Scegli tu cosa torna',
        description: 'Seleziona le app e i driver da reinstallare dopo il ripristino.',
      },
      {
        title: 'Salva i tuoi file',
        description: 'Copia le tue cartelle su una USB prima di toccare qualunque cosa.',
      },
      {
        title: 'Strumenti veri',
        description: 'Terminale root dentro il sistema installato e Utility Disco.',
      },
      {
        title: 'Aiuto veloce',
        description: 'Condividi i log con un codice QR o FlyDrop e cerca risposte con Seafari.',
      },
    ],
    bestCase: 'Caso migliore',
    worstCase: 'Caso peggiore',
    level: 'Livello {n}',
    reassuranceTitle: 'Niente panico!',
    reassuranceBodyHtml:
      'E con <strong class="text-on-surface-default">Time Machine</strong>, che funziona benissimo con un disco, una USB, un NAS o 55 servizi cloud, i tuoi dati non sono mai stati in pericolo.',
  },

  faq: {
    badge: 'Domande? Risposte.',
    title: 'Domande frequenti',
    subtitle: 'Tutto quello che devi sapere sull’edizione PulsarOS Bitten Fruit.',
    items: [
      {
        question: 'Perché scegliere Pulsar OS e non altre distro in stile Mac?',
        answer:
          'La maggior parte delle distribuzioni in stile Mac esistenti è sviluppata da una sola persona e fa bella figura solo all’inizio, ma poi non è davvero utilizzabile. Altre dicono di eseguire app Mac, ma sono fatte interamente con l’IA.',
      },
      {
        question: 'Che cosa rende Pulsar OS diverso dalle altre distribuzioni Linux?',
        answer:
          'Le normali distribuzioni Linux ti danno solo una base e un ambiente grafico, ma molte non aggiungono nemmeno funzionalità e pochissime innovano. Pulsar OS punta a replicare l’aspetto e, cosa molto importante, il flusso di lavoro dei sistemi che la gente usa, per offrire il meglio di Linux con il meglio di, in questo caso, macOS.',
      },
      {
        question: 'Posso installarlo sul mio MacBook?',
        answer:
          'Certo, sui MacBook con chip Intel (prodotti prima del 2020). Stiamo lavorando a una nuova versione che include tutti i driver perché tutto funzioni perfettamente sul tuo Mac.',
      },
      {
        question: 'Posso eseguire applicazioni macOS, Windows e Android?',
        answer:
          'Sì. Le app Windows girano in un vero Windows con Pulsar Windows e compaiono come app native. Per macOS puoi eseguire una macchina virtuale macOS completa con accelerazione grafica, e c’è un livello di compatibilità in beta iniziale per installare app macOS da un .dmg senza macchina virtuale. Pulsar Phone può anche mostrare sul PC le app del tuo telefono Android.',
      },
      {
        question: 'Ha un App Store?',
        answer:
          'Sì, includiamo un programma comodo che ti permette di installare applicazioni in vari formati senza toccare il codice. Includiamo anche Pulsar Store, che permette di installare applicazioni sviluppate da persone che amano Pulsar OS, controllate dall’intelligenza artificiale.',
      },
    ],
    talkTitle: 'Unisciti e parla con la comunità',
    talkBodyHtml:
      'Bloccato con l’installazione? Una proposta? Vuoi solo salutare? <strong class="text-on-surface-default">La nostra comunità è gentile e siamo qui tutti i giorni</strong>: qualunque dubbio tu abbia, qualcuno risponderà.',
    discordDesc: 'Il posto più affollato',
    telegramDesc: 'Domande rapide e notizie.',
    matrixDesc: 'Aperto e leggero, per i curiosi.',
    githubDesc: 'Dai un’occhiata a come è fatto tutto.',
    auditBefore: 'Preferisci verificarlo da te?',
    auditLink: 'Verifica il codice',
    auditAfter: 'Ogni riga è pubblica.',
  },

  community: {
    aria: 'Le persone dietro Pulsar OS',
    title: 'Le persone dietro',
    bodyHtml:
      'Quando contribuisci a Pulsar OS, in qualunque modo, il tuo contributo viene riconosciuto. Siamo una squadra che cresce, unisciti! <br />Siamo una comunità amichevole, senza elitismo, senza politica né ideologia, senza cattivi umori, e ci aiutiamo insieme.',
    order: '(In ordine di arrivo)',
  },

  resources: {
    title: 'Link utili',
    subtitle: 'I link che probabilmente ti servono, qui a portata di mano',
    open: 'Apri',
    items: [
      {
        title: 'App Store',
        description: 'Installa app create dalla comunità di PulsarOS, controllate dall’IA.',
      },
      {
        title: 'Aiuto e documentazione',
        description: 'Guide di installazione, hardware, contribuzione e molto altro.',
      },
      {
        title: 'Press kit',
        description:
          'Vuoi scrivere di Pulsar OS su internet? Ecco risorse pronte per farlo.',
      },
      {
        title: 'Segnala un bug',
        description: 'Qualcosa si è rotto? Diccelo su BugMe e lo sistemeremo.',
      },
      {
        title: 'Feed RSS',
        description: 'Iscriviti e ricevi ogni versione e notizia nel tuo lettore.',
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
        links: ['Scarica la ISO di Bitten Fruit', 'Note di versione'],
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
    footnotes: [
      '1. PulsarOS Bitten Fruit è un progetto indipendente di distribuzione Linux open source. macOS, Mac, OpenCore e gli elementi di design del logo Apple sono marchi registrati di Apple Inc. negli Stati Uniti e in altri paesi e regioni.',
    ],
    moreWaysHtml:
      'Altri modi per ottenere PulsarOS: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">scarica la ISO di Bittenfruit</a> o <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribuisci su GitHub</a>.',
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
    text: 'Stiamo preparando il più grande aggiornamento di Pulsar OS: la versione 2.0',
    link: 'Unisciti a Discord per restare aggiornato →',
  },

  popup: {
    close: 'Chiudi finestra',
    comingSoon: 'In arrivo',
    body: 'Il più grande cambiamento di Pulsar OS. Nessuno fa quello che facciamo noi. Nessuna distro ci è riuscita. Resta sintonizzato!',
    discord: 'Unisciti a Discord',
    progress: "Vedi i progressi",
  },

  floating: {
    aria: 'Azioni rapide',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Torna su',
    scrollAria: 'Torna all’inizio della pagina',
  },

  lightbox: {
    maximize: 'Ingrandisci {name}',
    close: 'Chiudi video',
  },
} as Content;
