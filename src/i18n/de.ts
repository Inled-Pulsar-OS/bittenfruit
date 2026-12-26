import { media, poster, type Content } from './en';

export const de: Content = {
  meta: {
    title: 'PulsarOS Bitten Fruit: Das macOS-Erlebnis, ohne Mac',
    description:
      'PulsarOS Bittenfruit reproduziert die Oberfläche und das Erlebnis von macOS mit Funktionen, die es unter Linux noch nie gab. Kostenlos, quelloffen und von der Community gemacht.',
  },

  a11y: {
    skip: 'Zum Hauptinhalt springen',
  },

  nav: {
    home: 'Startseite von PulsarOS Bitten Fruit',
    download: 'ISO herunterladen',
    language: 'Sprache ändern',
    primary: 'Hauptnavigation',
    overview: 'Überblick',
    features: 'Funktionen',
    editions: 'Editionen',
    faq: 'Fragen',
    appStore: 'App Store',
    help: 'Hilfe',
    bug: 'Fehler melden',
    rss: 'RSS',
    resources: 'Ressourcen',
  },

  hero: {
    titleHtml:
      'Das echte<br />Erlebnis <span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span><br />unter Linux',
    aria: 'Hauptüberblick',
    phrases: [
      'Ohne das Rad neu zu erfinden',
      'Auf echten Nutzerbedürfnissen aufgebaut',
      'Kein weiteres GNOME/KDE mit einem Theme obendrauf',
      'Kein AI-Slop und kein Hass: KI als Hilfe',
      'Mit einem echten Ökosystem, vom Handy bis Windows',
      'Mit direktem Support von den Entwicklern',
    ],
    comingSoon: 'Demnächst',
    discord: 'Discord beitreten',
    madeBy: 'Von der Community gemacht',
    trust: '+1.000 Menschen vertrauen PulsarOS',
    trustSource: '(Daten von SourceForge)',
    avatarSuffix: 'Avatar',
  },

  features: {
    aria: 'Funktionen von Pulsar OS',
    heading: 'Pulsar OS kann mehr als andere Systeme!',
    subheading:
      'Pulsar OS 2.0 ist der beste macOS-Klon bisher. Das macht es zum echten macOS-Erlebnis unter Linux.',
    items: [
      {
        title: 'Unsere eigenen Apps, wie unter macOS gebaut',
        description:
          'Finder, QuickTime Player, Systemeinstellungen, Aktivitätsanzeige und mehr sind keine GNOME-Apps mehr. Sie gehören uns, sind mit viel Sorgfalt gebaut, damit sie sich wie ihre macOS-Vorbilder anfühlen und aussehen, und sind leichter zu warten. Sie nutzen kein GTK, sondern Pulsar UIKit, mit dem jeder Apps bauen kann. Sogar der App Store nutzt es jetzt.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video',
      },
      {
        title: 'Desktop-Widgets',
        description:
          'Widgets direkt auf dem Schreibtisch, die zusammenarbeiten und auf unserer eigenen WidgetKit-Spezifikation basieren, sodass jeder sie bauen kann.',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video',
      },
      {
        title: 'Neues Kontrollzentrum und neue Mitteilungszentrale',
        description:
          'Von Grund auf neu gebaut. Hefte jede Einstellung des Kontrollzentrums als Shortcut direkt in die obere Leiste und erreiche sie mit einem Klick.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video',
      },
      {
        title: 'Touch ID und Face ID',
        description: 'Touch ID und Face ID, mit Schutz gegen Identitätsbetrug',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video',
      },
      {
        title: 'Animierte Hintergründe (Live)',
        description:
          'Animierte Hintergründe auf dem Schreibtisch, am Anmeldebildschirm und, neu in 2.0, auf dem Sperrbildschirm.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video',
      },
      {
        title: 'Liquid Glass',
        description:
          'Ein wunderschönes transluzentes Materialdesign, das sich durch die ganze Oberfläche zieht, jetzt mit zwei neuen Arten von Liquid Glass. Tiefe, Licht und Feinschliff auf jeder Fläche. Entwickelt von unserem Mitarbeiter Angelo, UI-Experte.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video',
      },
      {
        title: 'Notch, jetzt auf Basis von Isle',
        description:
          'Was du dir vom Notch unter macOS immer gewünscht hast und wofür du tausend Erweiterungen installieren musstest: jetzt alles in einem. Neu gebaut auf Basis von Isle.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video',
      },
      {
        title: 'Kreisen zum Suchen',
        description:
          'Schüttle den Cursor, umkreise irgendetwas auf dem Bildschirm und suche es bei Google, frage Sayri oder kopiere den Text per OCR.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video',
      },
      {
        title: 'PulsarOS-Firewall',
        description:
          'PulsarOS bringt UFW standardmäßig mit unserer einzigartigen, wirklich einfach einzurichtenden Firewall-Oberfläche mit. Wenn eine App auf einem Port lauschen will, fragt Pulsar dich – kein Kampf mehr mit der Konfiguration.',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'video',
      },
      {
        title: 'Echtes globales Menü',
        description:
          'Keine Linux-Distro hat es unter GNOME. Eine echte globale Menüleiste oben am Bildschirm, wie bei macOS, für alle Apps.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video',
      },
      {
        title: 'Pulsar VPN',
        description:
          'Schluss mit Wireguard-Kopfschmerzen: Pulsar OS bringt eine einfache Oberfläche für Tailscale mit. Anmelden und fertig.',
        media: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        kind: 'image',
      },
      {
        title: 'FileVault (Verschlüsselung)',
        description:
          'Verschlüssele deine Festplatte und schütze deine Daten: Wenn dir der Rechner gestohlen wird, kommt niemand an das Wichtigste – den Inhalt.',
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video',
      },
      {
        title: 'Das beste Spotlight',
        description:
          'Verabschiede dich von der widerlichen Billigkeit des Spotlight in macOS 27. Das von PulsarOS kann viel mehr als das von macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video',
      },
      {
        title: 'Sitzung wiederherstellen',
        description:
          'Neustart oder Einschalten, und jede App, jedes Fenster und jedes Dokument öffnet sich von selbst. Du machst genau dort weiter, wo du warst. Keine Linux-Distro schafft das.',
        media: media('session-restore'),
        poster: poster('session-restore'),
        kind: 'video',
      },
      {
        title: 'KI-Assistent Sayri',
        description:
          'Die sichere, günstigere und funktionierende Alternative zu Openclaw! Probiere sie jetzt aus.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video',
      },
      {
        title: 'Fensterverwaltung',
        description:
          'Geteilte Ansicht, Mission-Control-Gesten, Vollbild in dynamischen Arbeitsbereichen und flüssige Fensteranpassung für fortgeschrittene Nutzer.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video',
      },
      {
        title: 'Finder, neu gebaut',
        description:
          'Unser eigener Finder, nicht mehr Nautilus. Der Dateimanager, den du kennst: Navigation im Mac-Stil, Vorschauen, Tags und Google Drive, Dropbox, OneDrive, Nextcloud und über 50 Cloud-Dienste genau dort, wo deine Dateien sind.',
        media: media('nautilus-providers'),
        poster: poster('nautilus-providers'),
        kind: 'video',
      },
      {
        title: 'App Store',
        description:
          'Jetzt mit Pulsar UIKit gebaut. Installiere jedes Paket (pkg, deb, aur, GNOME-Erweiterung, Pulsar Store), frage die KI, ob eine App sicher ist und welche die beste für dich ist.',
        media: media('app-store'),
        poster: poster('app-store'),
        kind: 'video',
      },
      {
        title: 'Time Machine',
        description:
          'Backups deines ganzen Systems, gespeichert wo du willst: ein Netzwerkserver, einer der 50 Cloud-Dienste oder ein USB-Stick. Wenn dein Rechner kaputtgeht, stell alles wieder her.',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video',
      },
      {
        title: 'Integrierte Wiederherstellung',
        description:
          'Die einzige Linux-Distribution mit einem isolierten Wiederherstellungssystem, gemacht für die extremsten Fälle, damit du Rechner, Daten und System wiederbekommst, ohne Dateien zu verlieren.',
        media: media('recovery'),
        poster: poster('recovery'),
        kind: 'video',
      },
      {
        title: 'Tastatur-Neubelegung',
        description:
          'Eher Mac-Universum oder lieber Linux- und Windows-Shortcuts behalten? Kein Problem: Stelle alle Mac-Shortcuts auf Linux um und umgekehrt.',
        media: media('remap-live-wallpaper'),
        poster: poster('remap-live-wallpaper'),
        kind: 'video',
      },
    ],
  },

  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Pulsar Phone Logo',
    eyebrow: 'Pulsar Phone',
    title: 'Dein Handy und dein PC, zusammen',
    body: 'Eine Android-App, die dein Handy mit Pulsar OS verbindet. Ohne Kabel, ohne Konten, ohne Zwischen-Apps.',
    items: [
      {
        title: 'Sieh deinen PC',
        description: 'Jeder deiner Bildschirme live auf dem Handy, mit dem Ton des PCs.',
      },
      {
        title: 'Handy auf deinem PC',
        description: 'Zeige das Handy und seine Apps auf dem Schreibtisch und steuere sie mit Maus und Tastatur.',
      },
      {
        title: 'Volles Terminal',
        description: 'Eine echte Shell mit Sondertasten, von überall.',
      },
      {
        title: 'Zwischenablage und FlyDrop',
        description: 'Synchronisiere die Zwischenablage und sende Dateien, Text und Links in beide Richtungen.',
      },
      {
        title: 'Touchpad aus der Ferne',
        description: 'Nutze das Handy als Trackpad und Tastatur für den PC.',
      },
      {
        title: 'Benachrichtigungen',
        description: 'Die Benachrichtigungen deines Handys erscheinen auf dem Pulsar-OS-Schreibtisch.',
      },
    ],
    more: 'Alle Funktionen ansehen und herunterladen',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'Alle Funktionen von Pulsar Phone auf pulsarphone.inled.es ansehen',
  },

  compat: {
    aria: 'Kompatibilität',
    eyebrow: 'Kompatibilität',
    title: 'Apps aus anderen Welten, nativ ausführen.',
    lead: 'Windows-, macOS- und Android-Apps erscheinen in deiner App-Liste und öffnen sich wie jede andere App.',
    cards: [
      {
        id: 'windows',
        logoAlt: 'Pulsar Windows Logo',
        badge: '100 % kompatibel',
        title: 'Pulsar Windows',
        body: 'Führt ein echtes Windows auf Pulsar OS aus, ohne Emulation. Deine Windows-Apps funktionieren genau wie unter Windows, erscheinen aber in der App-Liste und öffnen sich als native Apps. Basiert auf WinBoat.',
        demoAria: 'Pulsar Windows Demo',
      },
      {
        id: 'macos-apps',
        badge: 'Frühe Beta',
        title: 'macOS-Apps',
        body: 'Lade eine .dmg in Seafari herunter (es kann sich als Safari unter macOS ausgeben), öffne sie und installiere die App. Sie läuft als natives Fenster, ohne vollständige VM. Es ist noch sehr unausgereift und hängt von einer externen, geschlossenen Komponente ab, die wir nicht verteilen.',
        demoAria: 'Demo: macOS-Apps laufen nativ',
      },
      {
        id: 'macos-full',
        badge: 'Von uns',
        title: 'Vollständiges macOS in einer VM',
        body: 'Führe eine vollständige macOS-VM mit Grafikbeschleunigung aus. Pulsar OS bringt eine einfache Oberfläche für das Projekt reims vGPU mit, um deine macOS-VMs zu erstellen und zu verwalten.',
        demoAria: 'Demo: vollständige macOS-VM',
      },
      {
        id: 'phone-apps',
        badge: 'Pulsar Phone',
        title: 'Handy-Apps auf deinem PC',
        body: 'Dank Pulsar Phone können Apps deines Handys direkt auf dem PC-Bildschirm angezeigt und genutzt werden.',
        link: 'Mehr erfahren',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  community20: {
    aria: 'Community-Galerie zu Pulsar OS 2.0',
    eyebrow: 'Pulsar OS 2.0',
    title: 'Aus Sicht der Community',
    subtitle: 'Echte Screenshots und Clips von Leuten, die 2.0 gerade nutzen.',
    cta: 'Mehr auf 2.inled.es ansehen',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Zurück',
    next: 'Weiter',
    slide: 'Folie {n} von {total}',
    by: 'Geteilt von {name}',
  },

  benefits: {
    aria: 'Warum Pulsar OS',
    heading: 'Und vieles mehr.',
    items: [
      {
        title: 'Immer besser',
        description:
          'Dank unserer unglaublichen Community sind wir viele Menschen, die auf unterschiedliche Dinge achten – so finden wir, was besser werden kann, und setzen es um, damit du den Komfort genießt.',
      },
      {
        title: 'Gebaut, um zu bleiben.',
        description:
          'Keine Obsoleszenz. Dein PC bekommt Updates, bis er nicht mehr funktionieren kann.',
      },
      {
        title: 'Völlig kostenlos.',
        description:
          'Keine Lizenzen, keine Abos, keine Konten. Herunterladen, installieren, nutzen. Es kostet nichts, heute und immer.',
      },
      {
        title: 'Die erste durchgängig prüfbare Distro',
        description:
          'Alles wird in einem System namens GitHub Actions verarbeitet, dessen Konfiguration du einsehen kannst. Die ISO entsteht dort, nicht auf unseren Rechnern – wir sind die erste durchgängig prüfbare Distro.',
      },
      {
        title: 'Ein neues Leben für deinen alten Mac oder PC',
        description:
          'Der Mac, der im Schrank Staub sammelt, kann sich wieder neu anfühlen: derselbe Komfort, dieselbe Vertrautheit, Jahre mehr Nutzung.',
      },
      {
        title: 'Kostenlos und komfortabel.',
        description:
          'Verlasse das Apple-Ökosystem, ohne auf Komfort zu verzichten. Alles ist dort, wo du es erwartest, genau wie du es kennst.',
      },
    ],
  },

  cloud: {
    badge: 'Integration in den Finder',
    title: 'Native Kompatibilität mit 55 Cloud-Diensten',
    subtitle:
      'Greife direkt im Finder auf OneDrive, Google Drive, iCloud, Dropbox, Nextcloud und Proton Drive zu, ohne Synchronisationsverzögerung.',
    more: '+ 47 weitere über Rclone',
  },

  editions: {
    aria: 'Verfügbare Editionen, Bootloader und Downloads',
    title: 'Wähle deine Edition',
    subtitle:
      'Zwei Editionen. Beide starten mit rEFInd oder GRUB, und die Installations-ISO startet mit rEFInd.',
    cards: [
      {
        name: 'Arch-Edition',
        headline: 'Unsere Empfehlung.',
        description:
          'Die Edition, auf die wir uns am meisten konzentrieren, daher bekommt sie alles zuerst. Immer aktuell, mit den neuesten Treibern und Paketen.',
        badge: 'Empfohlen',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Debian-Edition',
        headline: 'Die stabilere Wahl.',
        description:
          'Eine grundsolide, einfache Basis für alle, denen Stabilität über alles geht.',
        badge: 'Stabil',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    uefiTitle: 'Nur Rechner mit UEFI',
    uefiBodyHtml:
      'Pulsar OS ist nicht für <strong>BIOS</strong>-Geräte gemacht. Sie sind sehr alt, und GNOME würde darauf nicht gut laufen. Für ältere Rechner veröffentlichen wir bald <strong>Pulsar OS 3.0, basierend auf Hyprland</strong>.',
    compatTitle: 'Läuft es auf deinem PC?',
    compatLead:
      'Gib das Modell deines PCs ein und wir fragen Google AI, ob es Pulsar OS ausführen kann und welche Edition du laden solltest.',
    compatPlaceholder: 'z. B. Lenovo ThinkPad T480, HP Pavilion 15, Dell Inspiron 3520…',
    compatInputAria: 'Modell deines PCs',
    compatButton: 'Kompatibilität prüfen',
    compatNote:
      'Öffnet eine Suche im Google AI Mode mit deinem Modell, den Anforderungen von Pulsar OS und der passenden Edition.',
    compatQuery:
      'Kann mein Computer Pulsar OS Bitten Fruit ausführen? Modell: {model}. Anforderungen: 64-Bit-Prozessor (AMD64), 4 GB RAM, 20 GB Speicher, 8-GB-USB-Stick. Hat er UEFI (Rechner nur mit BIOS werden nicht unterstützt)? Welche Edition soll ich nutzen, Arch (empfohlen) oder Debian (stabiler)?',
    requirementsTitle: 'Was du brauchst',
    requirements: [
      { id: 'arch', text: 'Einen 64-Bit-Prozessor (AMD64)' },
      { id: 'ram', text: '4 GB RAM' },
      { id: 'disk', text: '20 GB freien Speicherplatz' },
      { id: 'usb', text: 'Einen 8-GB-USB-Stick. Mehr nicht.' },
    ],
    requirementsScanButton: 'Diesen PC prüfen',
    requirementsScanBusy: 'Prüfe…',
    requirementsScanOk: 'Sieht gut aus',
    requirementsScanFail: 'Nicht genug',
    requirementsScanUnknown: 'Nicht prüfbar',
    requirementsScanManual: 'Selbst prüfen',
    requirementsScanSummaryOk:
      'Sieht kompatibel aus. Das ist eine Schätzung: Dein Browser sieht nicht alles.',
    requirementsScanSummaryFail:
      'Wahrscheinlich nicht kompatibel. Das ist eine Schätzung auf Basis der Browser-Angaben.',
    requirementsScanSummaryUnknown:
      'Dein Browser kann nicht alles bestätigen. Prüfe die oben markierten Zeilen oder probiere es live.',
    requirementsScanLive:
      'Unsicher? Starte Pulsar OS live vom USB-Stick. Es wird nichts installiert oder verändert.',
    requirementsScanDownload: 'Herunterladen',
    requirementsNoteHtml:
      'Das ist alles. Und der beste Weg herauszufinden, wie es sich anfühlt? <strong>Probiere es auf deinem eigenen PC</strong>: Du kannst Pulsar OS live vom USB-Stick starten, ohne etwas zu installieren und ohne das zu verändern, was schon auf deinem Rechner ist.',
    usbTitle: 'Pulsar OS auf den USB-Stick bringen',
    usbBodyHtml:
      'Unter Windows nutzt du <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> und wählst, wenn gefragt wird, den <strong>DD-Modus</strong>. Unter Linux nutzt du <strong>GNOME Datenträgerverwaltung</strong> („Abbild wiederherstellen“). Wir empfehlen, <strong>Etcher nicht zu verwenden</strong> und <strong>Ventoy</strong> auch nicht (mit diesen ISOs noch experimentell).',
    downloadsTitle: 'Bereit, Pulsar OS herunterzuladen?',
    downloadsBody:
      'Alle Editionen und Boot-Varianten findest du auf unserer Download-Seite. Lade die ISO für deinen PC und probiere Pulsar OS live vom USB-Stick.',
    downloadsCta: 'Zu den Downloads',
    copied: 'Kopiert ✓',
  },

  recovery: {
    aria: 'Wiederherstellung',
    eyebrow: 'Wiederherstellung',
    title: 'Du wirst es nie kaputt machen.',
    lead:
      'Wie ein Mac hat Pulsar OS eine versteckte Wiederherstellungspartition. Aber wir sind weiter gegangen: So schlimm die Katastrophe auch ist, es gibt immer einen Weg zurück. Je tiefer du fällst, desto schlimmer wird es – und trotzdem lässt sich jede Stufe retten.',
    steps: [
      {
        title: 'Time Machine',
        description:
          'Dein System wird auf einer Festplatte, einem USB-Stick, einem NAS oder einem der 55 Cloud-Dienste gesichert, und vor jedem Update werden automatisch Snapshots erstellt. Geh aus der Wiederherstellung mit wenigen Klicks zurück. Es fühlt sich nicht einmal etwas kaputt an.',
      },
      {
        title: 'Internet-Wiederherstellung',
        description:
          'Das System startet nicht? Wähle System, Version und Mirror, und die Wiederherstellung lädt ein frisches System mit Fortschritt, Geschwindigkeit und Restzeit, geprüft mit SHA-256. Nur das System wird ersetzt: Deine Dateien in /home bleiben unangetastet.',
      },
      {
        title: 'Wiederherstellung per USB',
        description:
          'Kein Netz? Schließe einen USB-Stick an die Live-Umgebung an, der ein squashfs enthält, und stelle von dort wieder her.',
      },
      {
        title: 'Die Live-ISO',
        description:
          'Du hast den Bootloader UND die Wiederherstellungspartition gelöscht? Die ISO, die du zum Installieren von Pulsar OS heruntergeladen hast, enthält eine vollständige Wiederherstellungsumgebung. Starte sie und repariere, setze zurück oder geh zurück. Du bist nie ausgesperrt.',
      },
    ],
    newTitle: 'Neu in Recovery 2.0',
    newItems: [
      {
        title: 'Klare Sprache',
        description: 'Jede Seite sagt in einfachen Worten, was sie tut, in 8 Sprachen.',
      },
      {
        title: 'WLAN integriert',
        description: 'Verbinde dich mit jedem Netz, auch mit versteckten, ohne die Wiederherstellung zu verlassen.',
      },
      {
        title: 'Du bestimmst, was zurückkommt',
        description: 'Wähle die Apps und Treiber, die nach der Wiederherstellung neu installiert werden.',
      },
      {
        title: 'Rette deine Dateien',
        description: 'Kopiere deine Ordner auf einen USB-Stick, bevor du etwas anfasst.',
      },
      {
        title: 'Echte Werkzeuge',
        description: 'Root-Terminal im installierten System und Festplattendienstprogramm.',
      },
      {
        title: 'Schnell Hilfe bekommen',
        description: 'Teile Logs per QR-Code oder FlyDrop und suche mit Seafari nach Antworten.',
      },
    ],
    bestCase: 'Bester Fall',
    worstCase: 'Schlimmster Fall',
    level: 'Stufe {n}',
    reassuranceTitle: 'Keine Panik!',
    reassuranceBodyHtml:
      'Und mit <strong class="text-on-surface-default">Time Machine</strong>, das mit einer Festplatte, einem USB-Stick, einem NAS oder 55 Cloud-Diensten hervorragend funktioniert, waren deine Daten nie in Gefahr.',
  },

  faq: {
    badge: 'Fragen? Antworten.',
    title: 'Häufige Fragen',
    subtitle: 'Alles, was du über die PulsarOS Bitten Fruit Edition wissen musst.',
    items: [
      {
        question: 'Warum sollte ich Pulsar OS statt anderer Mac-artiger Distros wählen?',
        answer:
          'Die meisten Mac-artigen Distributionen werden von einer einzigen Person entwickelt und sehen nur auf den ersten Blick gut aus, sind dann aber nicht wirklich benutzbar. Andere behaupten, Mac-Apps auszuführen, sind aber vollständig mit KI gebaut.',
      },
      {
        question: 'Was macht Pulsar OS anders als andere Linux-Distributionen?',
        answer:
          'Normale Linux-Distributionen geben dir nur eine Basis und eine grafische Oberfläche, aber viele fügen nicht einmal Funktionen hinzu und nur sehr wenige innovieren. Pulsar OS konzentriert sich darauf, das Aussehen und – sehr wichtig – den Arbeitsablauf der Systeme nachzubilden, die Menschen nutzen, um das Gute von Linux mit dem Guten von, in diesem Fall, macOS zu verbinden.',
      },
      {
        question: 'Kann ich es auf meinem MacBook installieren?',
        answer:
          'Natürlich, auf MacBooks mit Intel-Chip (gebaut vor 2020). Wir arbeiten an einer neuen Version mit allen Treibern, damit auf deinem Mac alles perfekt funktioniert.',
      },
      {
        question: 'Kann ich macOS-, Windows- und Android-Anwendungen ausführen?',
        answer:
          'Ja. Windows-Apps laufen mit Pulsar Windows in einem echten Windows und erscheinen als native Apps. Für macOS kannst du eine vollständige macOS-VM mit Grafikbeschleunigung ausführen, und es gibt eine frühe Beta-Kompatibilitätsschicht, um macOS-Apps aus einer .dmg ohne VM zu installieren. Pulsar Phone kann außerdem die Apps deines Android-Handys auf deinem PC anzeigen.',
      },
      {
        question: 'Hat es einen App Store?',
        answer:
          'Ja, wir liefern ein bequemes Programm mit, mit dem du Anwendungen in verschiedenen Formaten installieren kannst, ohne Code anzufassen. Außerdem gibt es den Pulsar Store, mit dem du Anwendungen von Menschen installieren kannst, die Pulsar OS lieben – von KI geprüft.',
      },
    ],
    talkTitle: 'Komm dazu und sprich mit der Community',
    talkBodyHtml:
      'Bei der Installation hängengeblieben? Eine Idee? Du willst nur Hallo sagen? <strong class="text-on-surface-default">Unsere Community ist freundlich und wir sind jeden Tag da</strong>: Auf jede Frage antwortet jemand.',
    discordDesc: 'Der belebteste Ort',
    telegramDesc: 'Kurze Fragen und Neuigkeiten.',
    matrixDesc: 'Offen und leicht, für Neugierige.',
    githubDesc: 'Schau dir an, wie alles gebaut ist.',
    auditBefore: 'Willst du es lieber selbst prüfen?',
    auditLink: 'Prüfe den Code',
    auditAfter: 'Jede Zeile ist öffentlich.',
  },

  community: {
    aria: 'Die Menschen hinter Pulsar OS',
    title: 'Die Menschen dahinter',
    bodyHtml:
      'Wenn du zu Pulsar OS beiträgst, egal wie, wird dein Beitrag anerkannt. Wir sind ein wachsendes Team – mach mit! <br />Wir sind eine freundliche Community, ohne Elitismus, ohne Politik oder Ideologie, ohne schlechte Stimmung, und wir helfen einander.',
    order: '(In der Reihenfolge des Beitritts)',
  },

  resources: {
    title: 'Nützliche Links',
    subtitle: 'Links, die du wahrscheinlich brauchst, hier griffbereit',
    open: 'Öffnen',
    items: [
      {
        title: 'App Store',
        description: 'Installiere Apps aus der PulsarOS-Community, von KI geprüft.',
      },
      {
        title: 'Hilfe und Dokumentation',
        description: 'Installationsanleitungen, Hardware, Mitarbeit und vieles mehr.',
      },
      {
        title: 'Pressemappe',
        description:
          'Du willst im Internet über Pulsar OS schreiben? Hier sind passende Ressourcen.',
      },
      {
        title: 'Fehler melden',
        description: 'Etwas ist kaputt? Sag es uns auf BugMe und wir beheben es.',
      },
      {
        title: 'RSS-Feed',
        description: 'Abonniere und erhalte jede Version und Neuigkeit in deinem Reader.',
      },
    ],
  },

  footer: {
    aria: 'Navigation in der Fußzeile',
    editionLabel: 'Bitten Fruit Edition',
    columns: [
      {
        title: 'PulsarOS entdecken',
        links: ['Neu in 2.0', 'Kompatibilität', 'Pulsar Phone', 'Editionen', 'Wiederherstellung'],
      },
      {
        title: 'Download',
        links: ['Bitten Fruit ISO herunterladen', 'Versionshinweise'],
      },
      {
        title: 'Community',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Hilfe und Quellcode',
        links: ['Hilfe und Dokumentation', 'Fehler melden', 'RSS-Feed', 'GitHub-Repository'],
      },
    ],
    footnotes: [
      '1. PulsarOS Bitten Fruit ist ein unabhängiges Open-Source-Linux-Distributionsprojekt. macOS, Mac, OpenCore und die Designelemente des Apple-Logos sind Marken von Apple Inc. in den USA und anderen Ländern und Regionen.',
    ],
    moreWaysHtml:
      'Weitere Wege zu PulsarOS: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">lade die Bittenfruit-ISO herunter</a> oder <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">hilf auf GitHub mit</a>.',
    creditsHtml:
      'Erste Website entwickelt von unserem großartigen Mitarbeiter <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (Hauptdesign)</a>. Neue Änderungen von <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Versionen',
      bug: 'Fehler melden',
      rss: 'RSS-Feed',
      license: 'MIT-INLED-Lizenz',
    },
  },

  banner: {
    text: 'Wir bereiten das größte Update von Pulsar OS vor: Version 2.0',
    link: 'Tritt Discord bei, um auf dem Laufenden zu bleiben →',
  },

  popup: {
    close: 'Fenster schließen',
    comingSoon: 'Demnächst',
    body: 'Die größte Veränderung von Pulsar OS. Niemand macht, was wir machen. Keine Distro hat das geschafft. Bleib dran!',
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
  },
} as Content;
