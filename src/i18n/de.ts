import { media, poster } from '../data/media.ts';
import type { Content } from './en';

export const de: Content = {
  meta: {
    title: 'PulsarOS Bittenfruit: das macOS-Erlebnis unter Linux',
    description:
      'PulsarOS Bittenfruit bildet die Oberfläche und das Erlebnis von macOS nach, mit innovativen Funktionen, die es unter Linux bisher nicht gab. Kostenlos, quelloffen und von der Community gemacht.',
  },

  a11y: {
    skip: 'Zum Hauptinhalt springen',
  },

  nav: {
    home: 'Startseite von PulsarOS Bitten Fruit',
    download: 'ISO herunterladen',
    language: 'Sprache ändern',
    theme: 'Dunkelmodus umschalten',
    primary: 'Hauptnavigation',
    overview: 'Überblick',
    features: 'Funktionen',
    editions: 'Editionen',
    faq: 'Fragen',
    appStore: 'Pulsar Store',
    help: 'Hilfe',
    bug: 'Fehler melden',
    rss: 'RSS',
    resources: 'Ressourcen',
  },

  hero: {
    titleHtml:
      'Das echte<br />Erlebnis von <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-on-surface-default text-transparent bg-clip-text">OS</span><br />unter Linux',
    aria: 'Hauptübersicht',
    download: 'Herunterladen',
    discord: 'Discord beitreten',
    madeBy: 'Von der Community gemacht',
    trust: '+1.000 Menschen vertrauen PulsarOS',
    trustSource: '(Daten von SourceForge)',
    seenOn: 'Bekannt aus',
    avatarSuffix: 'Avatar',
  },

  features: {
    aria: 'Funktionen von Pulsar OS',
    heading: 'Pulsar OS kann mehr als andere Systeme!',
    subheading:
      'Pulsar OS 2.0 ist der beste macOS-Klon bis heute.',
    items: [
      {
        title: 'Eigene Apps',
        description:
          'Files (unser Finder™), Player, Systemeinstellungen, Systemmonitor und mehr sind keine GNOME-Apps mehr. Sie sind unsere eigenen, gebaut, um die von macOS nachzubilden, und leichter zu pflegen. Sie nutzen nicht GTK, sondern Pulsar UIKit, mit dem jeder Apps bauen kann. Auch der App-Store nutzt es. Sie wurden mit Sorgfalt und Liebe gemacht und monatelang als Daily Driver getestet, damit du die beste Qualität bekommst.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Widgets',
        description:
          'Widgets auf dem Schreibtisch und in der Mitteilungszentrale. Du kannst dank WidgetKit von PulsarOS auch eigene erstellen.',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Kontrollzentrum und Mitteilungszentrale',
        description:
          'Ein neues Kontrollzentrum und eine neue Mitteilungszentrale, die wie die von macOS sind und sogar noch schöner. Du kannst Einstellungen des Kontrollzentrums als Kurzbefehle in der oberen Leiste anheften.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Face Login & Touch Login',
        description: 'Melde dich an und entsperre mit deinem Fingerabdruck oder deinem Gesicht, wie mit Touch ID™ und Face ID™ auf einem Mac. Mit Unterstützung für normale oder Infrarotkameras, für ein höheres Sicherheitsniveau.',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Animierte Hintergründe (Live)',
        description:
          'Animierte Hintergründe auf dem Sperrbildschirm und auf deinem Schreibtisch. Genieße die besten.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'Ein Design aus durchscheinendem Material auf der ganzen Oberfläche, jetzt mit zwei neuen Arten von Liquid Glass. Gemacht von unserem Mitwirkenden Angelo, einem Experten für Oberflächen.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Isle',
        description:
          'Eine interaktive Insel in der oberen Leiste, ähnlich der Dynamic Island™, die an einem Ort bündelt, wofür man früher tausend Plugins installieren musste, und dir die wichtigsten Informationen auf einen Blick zeigt.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Draw to Search und Shake to find',
        description:
          'Mit Draw to Search umkreist du alles auf dem Bildschirm und suchst es bei Google, fragst Sayri oder kopierst den Text per OCR. Mit Shake to find schüttelst du die Maus und der Cursor wird größer, damit du ihn findest. Sag Hallo zur Zukunft.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'Firewall von PulsarOS',
        description:
          'Vergiss lästige Konfigurationen im Terminal und schütze deinen Computer auf einfache Weise.',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'image',
      },
      {
        title: 'Echtes globales Menü',
        description:
          'Die Optionsmenüs der oberen Leiste, eines der bekanntesten Details von macOS, das aber am seltensten nachgebaut wird. Wir bieten es.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
      },
      {
        title: 'DiskVault (Festplattenverschlüsselung)',
        description:
          'Verschlüssele deine Festplatte und schütze deine Daten: Wenn dir der Computer gestohlen wird, nehmen sie das Wichtigste nicht mit, nämlich seinen Inhalt.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video',
      },
      {
        title: 'Search Hub',
        description:
          'Wenn du Spotlight™ vermisst, hier ist Search Hub: Apps, Dateien und Einstellungen an einem Ort. Er findet Dinge auch unter dem Namen, den sie in macOS hatten.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video',
      },
      {
        title: 'FlyDrop',
        description:
          'Sende Dateien und Text an Geräte in der Nähe. Ist eingebaut und kompatibel mit den LocalSend-Apps und mit Pulsar Phone.',
        media: media('flydrop'),
        poster: poster('flydrop'),
        kind: 'image' as const,
      },
      {
        title: 'FlyPlay',
        description:
          'Sende Bildschirm und Audio an einen Chromecast oder an jeden Fernseher mit Android TV.',
        media: media('flyplay'),
        poster: poster('flyplay'),
        kind: 'video' as const,
      },
      {
        title: 'Getönte Icons und Clear',
        description:
          'Wir sind beim neuesten Trend dabei, damit du ihn auf deinem PulsarOS genießen kannst.',
        media: media('tinted-icons'),
        poster: poster('tinted-icons'),
        kind: 'image' as const,
      },
      {
        title: 'Sitzung wiederherstellen',
        description:
          'Starte den Computer neu oder schalte ihn ein, und jede App, jedes Fenster und jedes Dokument öffnet sich von selbst wieder. Du machst genau dort weiter, wo du aufgehört hast. Unterstützt auch den Ruhezustand auf Festplatte.',
        media: media('session-hibernation'),
        poster: poster('session-hibernation'),
        kind: 'image' as const,
      },
      {
        title: 'KI-Assistent Sayri',
        description:
          'Die sichere, günstigere und funktionale Alternative zu Openclaw! Probiere sie jetzt aus.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video',
      },
      {
        title: 'Fensterverwaltung',
        description:
          'Geteilte Ansicht, Gesten im Stil von Mission Control™, Vollbild in dynamischen Arbeitsbereichen und flüssiges Einrasten von Fenstern für fortgeschrittene Nutzer.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video',
      },
      {
        title: 'AppInstall',
        description:
          'Installiere jedes Paket (pkg, deb, aur, GNOME-Erweiterung, Pulsar Store), frage die KI nach der Sicherheit einer App und danach, welche App für dich die beste ist. Jetzt mit Pulsar UIKit gebaut.',
        media: media('appinstall'),
        poster: poster('appinstall'),
        kind: 'image' as const,
      },
      {
        title: 'Flashback Machine',
        description:
          'Wenn du den Computer aktualisierst, wirst du nie wieder einen Fehler haben. Wir stellen die Flashback Machine vor, mit der du den Computer selbst in den schwierigsten Situationen in einen funktionierenden Zustand zurückversetzen kannst.',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Tastatur-Umbelegung',
        description:
          'Bist du eher aus der Mac-Welt, oder möchtest du die Kurzbefehle von Linux und Windows behalten? Kein Problem: Ändere alle Mac-Kurzbefehle auf Linux und umgekehrt.',
        media: media('keyboard-remap'),
        poster: poster('keyboard-remap'),
        kind: 'image' as const,
      },
    ],
  },
  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Logo von Pulsar Phone',
    eyebrow: 'Pulsar Phone',
    title: 'Dein Handy und dein PC, zusammen',
    body: 'Pulsar Phone ist eine Android-App für Pulsar OS. Ohne Kabel und ohne Konten.',
    items: [
      { title: 'Deinen PC ansehen', description: 'Die Bildschirme deines PCs auf dem Handy, mit Ton.' },
      { title: 'Das Handy auf deinem PC', description: 'Der Handybildschirm auf dem Schreibtisch, gesteuert mit Maus und Tastatur.' },
      { title: 'Vollständiges Terminal', description: 'Eine echte Shell mit Sondertasten.' },
      { title: 'Zwischenablage und FlyDrop', description: 'Gemeinsame Zwischenablage sowie Dateien, Text und Links in beide Richtungen.' },
      { title: 'Touchpad aus der Ferne', description: 'Das Handy als Trackpad und Tastatur des PCs.' },
      { title: 'Benachrichtigungen', description: 'Die Benachrichtigungen des Handys auf dem Pulsar-OS-Schreibtisch.' },
    ],
    more: 'Alle Funktionen und Download',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Alle Funktionen von Pulsar Phone auf pulsarphone.inled.es ansehen',
  },

  compat: {
    aria: 'Kompatibilität',
    title: 'Kompatibilität',
    lead: 'Apps von anderen Systemen laufen hier.',
    ecosystemAlt: 'Logos von macOS, Windows, Android und Linux',
    reimsAlt: 'Logo von reims vGPU',
    windowsLogoAlt: 'Logo von Pulsar Windows',
    phoneLogoAlt: 'Logo von Pulsar Phone',
    cards: [
      {
        id: 'macos-apps',
        title: 'macOS-Apps',
        body: 'Lade .dmg-Dateien über Seafari herunter und installiere sie, und die Anwendungen laufen wie native. Nutzt eine Technologie in der Testphase, die extern ist und nicht aus unseren Repositories verteilt wird.',
        demoAria: 'Demo der macOS-Apps',
      },
      {
        id: 'windows',
        title: 'Windows-Apps und -System',
        body: 'Im Hintergrund läuft ein echtes Windows, ohne Emulation und mit 100 % Kompatibilität. Seine Apps erscheinen wie native in der Anwendungsliste. Basiert auf WinBoat.',
        demoAria: 'Demo von Pulsar Windows',
      },
      {
        id: 'macos-full',
        title: 'Vollständiges macOS-System',
        body: 'OS VM: eine vollständige macOS-virtuelle-Maschine mit Grafikbeschleunigung, mit unserer Oberfläche für das Projekt reims vGPU.',
        demoAria: 'Demo des vollständigen macOS',
      },
      {
        id: 'phone-apps',
        title: 'Handy-Apps',
        body: 'Zeige die Apps deines Handys mit Pulsar Phone auf dem PC an.',
        imageAlt: 'Pulsar Phone zeigt eine Handy-App auf dem PC',
        link: 'Mehr erfahren',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  news: {
    aria: 'Hinweise und Neuigkeiten',
    title: 'Hinweise und Neuigkeiten',
    lead: 'Neuigkeiten vom Pulsar-OS-Team.',
    latest: 'Neuester Hinweis',
    more: 'Mehr Hinweise anzeigen',
    less: 'Weniger Hinweise anzeigen',
  },
  noslop: {
    aria: 'Unser Umgang mit KI',
    title: 'Kein Murks, dafür KI',
    alt: 'Siegel: Certified. No slop, yes AI. Don’t hate. Trust the distro.',
    paragraphs: [
      'Wir sind die Ersten, denen die Sicherheit und Qualität von Pulsar OS am Herzen liegt. Alle, die mitarbeiten, nutzen KI so, wie es für sie sinnvoll ist, und wir prüfen das gesamte System gründlich, bevor wir es veröffentlichen.',
      'Die Prüfung machen Menschen, deshalb kann es weiterhin kleine Fehler geben, aber sie schafft mehr Vertrauen.',
      'Wir erfinden Kritisches nicht neu. Wo es schon eine ausgereifte Lösung gibt, nutzen wir sie. So bietet Pulsar OS Vertrauen und ist dank KI zugleich auf dem neuesten Stand der Technik.',
      'Für uns ist KI ein Werkzeug: Wir hassen sie nicht und sind auch nicht verrückt danach.',
    ],
  },
  tech: {
    aria: 'Technische Informationen',
    title: 'Technische Informationen',
    lead: 'Was du vor einem Review von Pulsar OS wissen solltest.',
    items: [
      { label: 'Basis', body: 'Basiert auf GNOME: Version 48 unter Debian und Version 51 unter Arch.' },
      { label: 'Von uns gemacht', body: 'Die meisten enthaltenen Anwendungen haben wir selbst entwickelt. Wir nutzen auch andere Projekte, die wir im PKG-README nennen.', linkLabel: 'PKG-README lesen' },
      { label: 'Finder', body: 'Der Finder ist unser eigener Dateimanager. Er ist nicht Nautilus.' },
      { label: 'Einstellungen', body: 'Auch die Einstellungen-App ist unsere eigene.' },
      { label: 'Browser', body: 'Auch der Browser Seafari (jetzt Sailor) stammt von uns.' },
      { label: 'Warum „Preview“', body: '2.0 heißt Preview, weil es noch kein Release Candidate (RC) ist.' },
    ] as Array<{ label: string; body: string; linkLabel?: string }>,
  },
  reviews: {
    aria: 'YouTube-Reviews',
    title: 'YouTube-Reviews',
    lead: 'Was Creator sagen, nachdem sie Pulsar OS 2.0 ausprobiert haben.',
    quote: 'Es fühlt sich mehr nach macOS an als macOS.',
    quoteBy: 'Mattscreative, auf YouTube',
    teamLabel: 'Antwort des Pulsar-OS-Teams',
    play: 'Review abspielen',
    responses: {
      sqQENxf1Xgo: 'Danke, dass du Pulsar OS 2.0 ausprobiert und ein Review gemacht hast. Wir haben alle Fehler behoben, die im Video zu sehen sind, und werden die Korrekturen bald ausrollen.',
    } as Record<string, string>,
  },
  video: {
    aria: 'Pulsar OS 2.0 Video',
    play: 'Pulsar OS 2.0 Video abspielen',
  },
  fly: {
    aria: 'FlyDrop und FlyPlay',
    flydrop: {
      logoAlt: 'Logo von FlyDrop',
      title: 'FlyDrop',
      body: 'Sende Dateien und Text an Geräte in der Nähe, wie AirDrop™. Ist in Pulsar OS eingebaut und basiert auf dem LocalSend-Protokoll, daher ist es kompatibel mit den LocalSend-Apps und mit Pulsar Phone.',
      demoAria: 'Demovideo von FlyDrop',
      demoPlay: 'Demo von FlyDrop abspielen',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'Logo von FlyPlay',
      title: 'FlyPlay',
      body: 'Wie AirPlay™: Sende deinen Bildschirm und das Audio an einen Chromecast oder an jeden Fernseher mit Android TV, mit dem Chromecast-Protokoll.',
      soon: 'Demovideo demnächst',
    },
  },

  community20: {
    aria: 'Fortschritt von Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Fortschritt der 2.0',
    subtitle:
      'Screenshots und Clips, die Mitwirkende bei der Arbeit auf Discord hochladen. Sie spiegeln möglicherweise nicht den Stand der veröffentlichten Version wider.',
    cta: 'Mehr auf 2.inled.es ansehen',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Zurück',
    next: 'Weiter',
    slide: 'Folie {n} von {total}',
    by: 'Geteilt von {name}',
  },



  macbook: {
    aria: 'Vom alten MacBook zum Flaggschiff-PC',
    title: 'Von deinem alten MacBook bis zu deinem neuen Flaggschiff-PC',
    lead: 'Pulsar OS wird auf zehn Jahre alten Geräten und auf aktuellen Laptops getestet. Diese Zahlen stammen aus einem konkreten Fall und sind kein allgemeines Versprechen.',
    deviceTitle: 'Unser MacBook Air von 2014',
    deviceSpecs: 'Core i7-4650U · 8 GB RAM · HD-5000-Grafik',
    videoTitle: 'Face login läuft auf einem MacBook Air von 2014',
    videoText: 'Die FaceTime-HD-Kamera mit freiem Treiber genügt, um dich mit deinem Gesicht anzumelden.',
    measuredNote: 'Gemessen auf unserem MacBook Air von 2014. Übertrage das nicht auf andere Geräte.',
    stats: [
      { value: '2-3 %', label: 'CPU im Leerlauf', text: 'nach der Optimierung' },
      { value: '24 s → 15-17 s', label: 'CPU beim Start des Desktops', text: 'vorher 24 s' },
      { value: '1,4 s', label: 'beim Aufwachen aus dem Standby', text: 'vorher 31 s, wegen einer Schleife in der ACPI-Firmware' },
      { value: '1.x → 2.0', label: 'hier getestetes Update', text: '7 Probleme behoben' },
      { value: 'FaceTime HD', label: 'und Face login', text: 'Kamera mit freiem Treiber' },
      { value: 'Wi-Fi Broadcom', label: 'ohne Treiber suchen zu müssen', text: 'Treiber-Assistent in den Einstellungen' },
    ],
    flagshipTitle: 'Und auf einem modernen Laptop',
    flagshipText: 'Dasselbe System läuft auf einem modernen Laptop mit sehr hoher Auflösung und zwei Bildschirmen, mit Liquid Glass im Modus Vivid.',
    extras: [
      { title: 'Gemacht, um zu halten.', text: 'Keine Obsoleszenz. Dein PC bekommt Updates, bis er nicht mehr funktionieren kann.' },
      { title: 'Völlig kostenlos.', text: 'Keine Lizenzen, keine Abos, keine Konten. Es kostet nichts, heute und immer.' },
      { title: 'Von Anfang bis Ende überprüfbar.', text: 'Die ISO wird in GitHub Actions erzeugt, mit einer Konfiguration, die du einsehen kannst.' },
    ],
  },

  brandPage: {
    metaTitle: 'Markenidentität | Pulsar OS',
    description: 'Logo, Schrift und Farbe von Pulsar OS, mit den Dateien des Kits zum Herunterladen.',
    eyebrow: 'Marke',
    title: 'Markenidentität',
    lead: 'Wie Pulsar OS aussieht und geschrieben wird: Logo, Schrift und Akzentfarbe, mit den Dateien zum Herunterladen.',
    logoTitle: 'Logo',
    logoLightAlt: 'Horizontales Logo von Pulsar OS für helle Hintergründe',
    logoDarkAlt: 'Horizontales Logo von Pulsar OS für dunkle Hintergründe',
    logoNote: 'Zwei Kugeln und der Name in Open Runde. Nutze die helle Version auf hellen Hintergründen und die dunkle auf dunklen Hintergründen.',
    markTitle: 'Bildmarke und einfarbige Versionen',
    markColor: 'Farbig',
    markBlack: 'Schwarz',
    markWhite: 'Weiß',
    markBlue: 'Blau',
    typeTitle: 'Schrift',
    typeRundeText: 'Titel und Hervorhebungen sowie die Systemuhr. Semibold und Bold. SIL-OFL-Lizenz.',
    typeInterText: 'Text, Listen, Menüs, Schaltflächen und Beschriftungen. Regular und Medium. SIL-OFL-Lizenz.',
    colorTitle: 'Akzentfarbe',
    colorName: 'Blau',
    colorSampleButton: 'Hauptschaltfläche',
    colorSampleLink: 'Hervorgehobener Link',
    colorContrast: 'Weißer Text auf diesem Blau: Kontrast 4,7:1.',
    usageTitle: 'Grundlegende Verwendung',
    spaceTitle: 'Platz und Größe',
    space: [
      'Lass um das Logo einen freien Rand, der dem Durchmesser der kleinen Kugel entspricht.',
      'Mindestgröße des horizontalen Logos: 24 px Höhe auf dem Bildschirm. Darunter verwende nur die Bildmarke.',
      'Mindestgröße der Bildmarke: 16 px.',
    ],
    dontTitle: 'Was du nicht tun solltest',
    dont: [
      'Es verzerren, drehen oder die Kugeln trennen.',
      'Seine Farben ändern oder Schatten, Konturen oder Glanzeffekte hinzufügen.',
      'Den Namen in einer anderen Schrift neu schreiben.',
      'Es auf sehr detailreiche Fotos setzen.',
    ],
    downloadsTitle: 'Downloads',
    downloads: [
      'Horizontales Logo, heller Hintergrund',
      'Horizontales Logo, dunkler Hintergrund',
      'Bildmarke in Farbe',
      'Bildmarke einfarbig schwarz',
      'Bildmarke einfarbig weiß',
      'Bildmarke einfarbig blau',
    ],
  },

  editions: {
    aria: 'Editionen und Download',
    title: 'Installieren und herunterladen',
    subtitle: 'Arch ist die Edition, auf die wir uns am meisten konzentrieren. Debian ist stabiler.',
    cards: [
      {
        name: 'Arch-Edition',
        headline: 'Unsere Empfehlung.',
        description: 'Die Edition, auf die wir uns am meisten konzentrieren.',
        badge: 'Empfohlen',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Debian-Edition',
        headline: 'Die stabilste.',
        description: 'Eine stabilere Basis.',
        badge: 'Stabil',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'Beide Editionen enthalten rEFInd und GRUB. Die Installations-ISO startet mit rEFInd.',
    uefiTitle: 'Nur UEFI',
    uefiBodyHtml:
      'Pulsar OS ist nicht für Geräte mit BIOS gedacht. Sie sind sehr alt, und GNOME würde nicht laufen. Für alte Geräte veröffentlichen wir bald die 3.0, basierend auf Hyprland.',
    installTitle: 'Installation in etwa einer Minute',
    installBody:
      'Wie bei Omarchy. Die Zeit kann je nach Hardware variieren: Wir haben es in einer virtuellen Maschine getestet.',
    installDemoAria: 'Demo der Installation von Pulsar OS 2.0',
    requirementsTitle: 'Was du brauchst',
    requirements: [
      { id: 'arch', text: 'Einen 64-Bit-Prozessor (AMD64)' },
      { id: 'ram', text: '4 GB RAM' },
      { id: 'disk', text: '20 GB freien Festplattenspeicher' },
      { id: 'usb', text: 'Einen 8-GB-USB-Stick' },
    ],
    usbBodyHtml:
      'Um die ISO auf den USB-Stick zu schreiben: Unter Windows nutze <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> im <strong>DD-Modus</strong>, und unter Linux nutze die <strong>GNOME-Laufwerke</strong> (Laufwerksabbild wiederherstellen). Nutze nicht Etcher oder Ventoy.',
    downloadsTitle: 'Bereit, Pulsar OS herunterzuladen?',
    downloadsBody: 'Du kannst es live vom USB-Stick ausprobieren, ohne etwas zu installieren.',
    downloadsCta: 'Zu den Downloads',
  },

  recovery: {
    aria: 'Wiederherstellung',
    eyebrow: 'Wiederherstellung',
    title: 'Wiederherstellung',
    lead: 'Pulsar OS hat eine Wiederherstellungsumgebung, im Stil von macOS Recovery. Die Live-ISO enthält sie ebenfalls, mit Einträgen für Installer, Debug und Wiederherstellung in rEFInd. Das ist alles, was sie kann.',
    imageAlt: 'Wiederherstellung von Pulsar OS',
    groups: [
      {
        title: 'Wiederherstellen',
        items: [
          { title: 'Systemschnappschüsse', description: 'Kehre zum Zustand vor einem Update zurück. Btrfs-Schnappschüsse werden vor dem Aktualisieren automatisch oder von Hand erstellt und über die Wiederherstellung zurückgespielt.' },
          { title: 'Pulsar OS neu installieren', description: 'Nutzt das auf dem Gerät gespeicherte Abbild. Deine Konten und /home bleiben erhalten.' },
          { title: 'Von USB wiederherstellen', description: 'Sucht .squashfs-Abbilder auf einem USB-Stick oder lässt dich eine Datei auswählen.' },
          { title: 'Wiederherstellung über das Internet', description: 'Lädt ein neues System herunter. Du wählst System, Version und Mirror. Zeigt Geschwindigkeit und verbleibende Zeit, lässt sich abbrechen und prüft SHA-256. Ersetzt nur das System und behält /home.' },
          { title: 'Ohne Abbild', description: 'Wenn es kein Wiederherstellungsabbild gibt, erklärt eine Seite das und bietet USB oder Internet an.' },
          { title: 'Ziellaufwerk und Verschlüsselung', description: 'Wähle, wohin wiederhergestellt wird, und entsperre mit LUKS verschlüsselte Laufwerke mit deinem Passwort.' },
          { title: 'Wähle deine Apps', description: 'Markiere, welche Apps und Treiber nach der Wiederherstellung neu installiert werden.' },
          { title: 'Wi-Fi', description: 'Verbinde dich mit Netzwerken, auch versteckten, über die Wi-Fi-Seite oder die Menüleiste.' },
        ],
      },
      {
        title: 'Werkzeuge',
        items: [
          { title: 'Festplattendienstprogramm', description: 'Verwaltet Laufwerke und Partitionen mit GParted.' },
          { title: 'Dateien retten', description: 'Kopiert deine Benutzerordner auf einen USB-Stick.' },
          { title: 'System-Terminal', description: 'Ein Root-Terminal innerhalb deines installierten Systems.' },
          { title: 'Terminal', description: 'Ein Root-Terminal des Wiederherstellungssystems selbst.' },
          { title: 'Protokolle und Teilen', description: 'Sieh dir die Protokolle an und teile sie mit einem animierten QR-Code (scanne ihn auf qrs.inled.es) oder mit FlyDrop.' },
          { title: 'Seafari', description: 'Ein Webbrowser, um Hilfe zu suchen.' },
          { title: 'Tastaturbelegung', description: 'Wähle aus 8 Belegungen. Neustart und Ausschalten sind in der Menüleiste.' },
          { title: '8 Sprachen', description: 'Die Oberfläche ist in 8 Sprachen übersetzt.' },
        ],
      },
    ],
  },

  faq: {
    badge: 'Fragen? Antworten.',
    title: 'Häufig gestellte Fragen',
    subtitle: 'Alles, was du über die Edition PulsarOS Bitten Fruit wissen musst.',
    items: [
      {
        question: 'Warum sollte ich Pulsar OS wählen und nicht andere Mac-ähnliche Distros?',
        answer:
          'Die meisten Mac-ähnlichen Distributionen, die es jetzt gibt, werden von einer einzelnen Person entwickelt und sehen nur auf den ersten Blick gut aus, sind aber nicht wirklich benutzbar. Andere behaupten, Mac-Apps auszuführen, sind aber komplett mit KI gebaut.',
      },
      {
        question: 'Ist es ein echtes System? Ist es wieder ein vibe-gecodeter Pfusch?',
        answer:
          'Aktuell erleben wir einen Boom an Linux-Distributionen oder sogar angeblich von Grund auf neu gebauten Betriebssystemen, gemacht von Leuten ohne jegliche Kenntnisse. Manche bezeichnen sich als Vibe-Coder, und andere sind sogar Betrug, dessen Demovideos reine HTML-Mockups sind. Fall nicht auf diese Scams herein, vertraue auf freie Software, die du ausprobieren und prüfen kannst, wie PulsarOS.',
      },
      {
        question: 'Kann ich es auf meinem MacBook installieren?',
        answer:
          'Klar, auf MacBooks mit Intel-Chip (die vor 2020 gebauten). Wir arbeiten an einer neuen Version mit allen Treibern, damit auf deinem Mac alles perfekt funktioniert.',
      },
      {
        question: 'Kann ich Anwendungen von macOS, Windows und Android ausführen?',
        answer:
          'JA. Du kannst Windows-Apps ohne Emulation ausführen, mit einem echten Windows im Hintergrund; du kannst auch macOS-Anwendungen wie native ausführen, ohne virtuelle Maschine, oder ein vollständiges macOS-System. Und auch Android-Anwendungen deines Handys auf dem PC.',
      },
      {
        question: 'Gibt es einen App-Store?',
        answer:
          'Ja, AppInstall ist unser App-Store: Er lässt dich Anwendungen in verschiedenen Formaten installieren, ohne Code anzufassen. Wir enthalten auch Pulsar Store, mit dem du Anwendungen installieren kannst, die von Menschen entwickelt wurden, die Pulsar OS lieben, und von künstlicher Intelligenz geprüft wurden.',
      },
    ],
    talkTitle: 'Tritt bei und sprich mit der Community',
    talkBodyHtml:
      'Hängst du bei der Installation fest? Hast du einen Vorschlag? Willst du nur Hallo sagen? <strong class="text-on-surface-default">Unsere Community ist freundlich und wir sind jeden Tag hier</strong>: Bei jeder Frage, die du hast, wird dir jemand antworten.',
    discordDesc: 'Der belebteste Ort',
    telegramDesc: 'Schnelle Fragen und Neuigkeiten.',
    githubDesc: 'Wirf einen Blick darauf, wie alles gemacht ist.',
    auditBefore: 'Willst du es lieber selbst überprüfen?',
    auditLink: 'Prüfe den Code',
    auditAfter: 'Jede Zeile ist öffentlich.',
  },

  community: {
    aria: 'Die Menschen hinter Pulsar OS',
    title: 'Die Menschen dahinter',
    bodyHtml:
      'Wenn du zu Pulsar OS beiträgst, egal auf welche Weise, wird dein Beitrag anerkannt. Wir sind ein wachsendes Team, mach mit! <br />Wir sind eine freundliche Community, ohne Elitismus, ohne Politik und Ideologie, ohne schlechte Stimmung, und wir helfen uns gemeinsam.',
    order: '(In der Reihenfolge des Beitritts)',
  },

  resources: {
    title: 'Nützliche Links',
    subtitle: 'Links, die du wahrscheinlich brauchst, hier zur Hand',
    open: 'Öffnen',
    items: [
      {
        title: 'Pulsar Store',
        description: 'Installiere Apps, die von der PulsarOS-Community erstellt und von KI geprüft wurden.',
      },
      {
        title: 'Hilfe und Dokumentation',
        description: 'Anleitungen zu Installation, Hardware, Mitwirken und vieles mehr.',
      },
      {
        title: 'Markenidentität',
        description:
          'Logos, Schrift und Farbe von Pulsar OS, mit den Dateien zum Herunterladen.',
      },
    ],
  },

  footer: {
    aria: 'Navigation in der Fußzeile',
    editionLabel: 'Bitten-Fruit-Edition',
    columns: [
      {
        title: 'PulsarOS entdecken',
        links: ['Neuheiten der 2.0', 'Kompatibilität', 'Pulsar Phone', 'Editionen', 'Wiederherstellung'],
      },
      {
        title: 'Download',
        links: ['Bitten-Fruit-ISO herunterladen', 'Versionshinweise'],
      },
      {
        title: 'Community',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Hilfe und Code',
        links: ['Hilfe und Dokumentation', 'Fehler melden', 'RSS-Feed', 'GitHub-Repository'],
      },
    ],
    brandLink: 'Markenidentität',
    footnotes: [
      '1. Pulsar OS ist ein unabhängiges Open-Source-Projekt, ohne Verbindung zu Apple Inc. und ohne deren Förderung oder Billigung.',
      '2. ™ Apple, macOS, Mac, iCloud, Finder, QuickTime Player, Spotlight, Time Machine, Mission Control, Touch ID, Face ID, Dynamic Island, AirDrop und AirPlay sind Marken von Apple Inc., eingetragen in den USA und anderen Ländern und Regionen. Sie werden nur erwähnt, um anzugeben, welcher Funktion von macOS jede Funktion von Pulsar OS entspricht. Die Namen der Funktionen von Pulsar OS sind eigene.',
      '3. Chromecast, Android TV und Google Drive sind Marken von Google LLC; Windows, OneDrive und Microsoft sind Marken der Microsoft Corporation. Alle anderen Namen und Marken gehören ihren jeweiligen Inhabern.',
    ],
    moreWaysHtml:
      'Weitere Wege, PulsarOS zu bekommen: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">lade die Bittenfruit-ISO herunter</a> oder <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">trage auf GitHub bei</a>.',
    creditsHtml:
      'Erste Website entwickelt von unserem großartigen Mitwirkenden <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (Hauptdesign)</a>. Neue Änderungen von <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Versionen',
      bug: 'Fehler melden',
      rss: 'RSS-Feed',
      license: 'MIT-INLED-Lizenz',
    },
  },

  banner: {
    text: 'Achtung! Wir bereiten die 2.0 vor, diese Seite enthält veraltete Videos und wird daher bald aktualisiert',
    link: 'Tritt Discord bei, um auf dem Laufenden zu bleiben →',
  },

  popup: {
    close: 'Fenster schließen',
    comingSoon: 'Demnächst',
    body: 'Die größte Änderung in Pulsar OS. Niemand macht, was wir machen. Keine Distro hat das geschafft. Bleib dran!',
    discord: 'Discord beitreten',
    progress: "Fortschritt ansehen",
  },

  floating: {
    aria: 'Schnellaktionen',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Nach oben',
    scrollAria: 'Zurück zum Seitenanfang',
  },

  lightbox: {
    maximize: '{name} maximieren',
    close: 'Video schließen',
    seek: 'Position im Video',
    play: 'Abspielen',
    pause: 'Pausieren',
  },
} as Content;
