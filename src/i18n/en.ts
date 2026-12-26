// English copy is the source of truth: every other locale mirrors this shape.
// Feature media paths point to local WebM files (WebP posters) generated from
// the original MP4 demos, so the gallery loads faster.

// Pulsar OS 2.0 demos are hosted on hosted.inled.es as compressed WebM (+ WebP poster).
// The rest still use the local WebM files in /public/videos.
const HOSTED = 'https://hosted.inled.es/cdn/';
const hosted = (name: string) => `${HOSTED}${name}`;

const FEATURE_MEDIA: Record<string, string> = {
  'own-apps': hosted('pulsar-pulsaros-2.0-our-apps-custom-apps.webm'),
  widgets: hosted('pulsaros-2.0-widgets.webm'),
  'control-center': hosted('pulsaros-2.0-cc-independientes.webm'),
  'touch-face-id': hosted('pulsaros-pulsar-2.0-face-id.webm'),
  'live-wallpaper': hosted('pulsar-pulsaros-2.0-live-wallpaper-supra.webm'),
  'liquid-glass': '/videos/liquid-glass.webm',
  notch: hosted('pulsar-pulsaros-2.0-notch-isle.webm'),
  'circle-to-search': '/videos/circle-to-search.webm',
  firewall: '/videos/firewall.webm',
  'global-menu': hosted('pulsar-pulsaros-2.0-global-menu.webm'),
  'pulsar-windows': hosted('pulsar-windows-pulsar-demos.webm'),
  'macos-apps': hosted('pulsar-pulsaros-2.0-mac-macos-apps-native.webm'),
  'macos-full': hosted('pulsar-pulsaros-2.0-run-macos-full.webm'),
  encryption: '/videos/encryption.webm',
  spotlight: hosted('pulsar-pulsaros-2.0-spotlight.webm'),
  'session-restore': '/videos/session-restore.webm',
  sayri: '/videos/sayri.webm',
  'window-mode': hosted('pulsar-pulsaros-2.0-mission-control.webm'),
  'nautilus-providers': '/videos/nautilus-providers.webm',
  'app-store': '/videos/app-store.webm',
  'time-machine': hosted('time-machine-pulsar-pulsaros-2.0.webm'),
  recovery: '/videos/recovery.webm',
  'remap-live-wallpaper': '/videos/remap-live-wallpaper.webm',
};

const POSTER_OVERRIDE: Record<string, string> = Object.fromEntries(
  Object.entries(FEATURE_MEDIA)
    .filter(([, url]) => url.startsWith(HOSTED))
    .map(([slug, url]) => [slug, url.replace(/\.webm$/, '.webp')]),
);
export const poster = (slug: string) => POSTER_OVERRIDE[slug] ?? `/videos/${slug}.webp`;
export const media = (slug: string) => FEATURE_MEDIA[slug] ?? '';

export const en = {
  meta: {
    title: 'PulsarOS Bitten Fruit: The macOS experience, without a Mac',
    description:
      'PulsarOS Bittenfruit captures the UI and UX of macOS with the most innovative features on Linux. Free, open source, and built by the community.',
  },

  a11y: {
    skip: 'Skip to main content',
  },

  nav: {
    home: 'PulsarOS Bitten Fruit Home',
    download: 'Download ISO',
    language: 'Change language',
    primary: 'Primary navigation',
    overview: 'Overview',
    features: 'Features',
    editions: 'Editions',
    faq: 'FAQ',
    appStore: 'App Store',
    help: 'Help',
    bug: 'Report a bug',
    rss: 'RSS',
    resources: 'Resources',
  },

  hero: {
    titleHtml:
      'The real<br /><span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span> experience<br />on Linux',
    aria: 'Hero overview',
    phrases: [
      'No reinventing the wheel',
      'Based on users real needs',
      'Not just another GNOME/KDE with a theme on top',
      'No AI Slop & No AI hate - AI as help',
      'With a real ecosystem, from phone to Windows',
      'With direct support from the developers',
    ],
    comingSoon: 'Coming Soon',
    discord: 'Join Discord',
    madeBy: 'Made by the community',
    trust: '+1k people trust',
    trustSource: '(SourceForge stats)',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Pulsar OS Features',
    heading: 'Pulsar OS can do more than other OS!',
    subheading:
      'Pulsar OS 2.0 is the best macOS clone to date.',
    items: [
      {
        title: 'Our own apps',
        description:
          'Finder, QuickTime Player, System Settings, System Monitor and more are no longer GNOME apps. They are our own, made to replicate the macOS ones, and they are easier to maintain. They use Pulsar UIKit instead of GTK, and anyone can make apps with it. The App Store uses it too.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Desktop Widgets',
        description:
          'Widgets on your desktop, interoperable with each other and with our own WidgetKit specification.',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Control Center and Notification Center',
        description:
          'A new Control Center and a new Notification Center. You can pin Control Center settings as shortcuts in the top bar.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Touch & Face ID',
        description: 'Touch ID and Face ID, with protection against identity theft',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video' as const,
      },
      {
        title: 'Live Wallpapers',
        description:
          'Live wallpapers on the desktop and the login screen. Now they also work on the lock screen.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'A translucent material design across the UI, now with two new types of Liquid Glass. Made by our contributor Angelo, expert in UI.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Notch',
        description:
          'What you always wanted from the notch on your Mac, and you had to install a thousand plugins, here it is all in one. Now based on Isle.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Circle to Search',
        description:
          'Shake the cursor, circle anything on your screen and search it on Google, ask Sayri about it, or grab the text with OCR.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video' as const,
      },
      {
        title: 'Pulsar Firewall',
        description:
          "Pulsaros has UFW by default. The only firewall interfaze that's actually easy to configure. When an app tries to listen on a port, Pulsar asks you so you dont have to fight with firewall settings",
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'video' as const,
      },
      {
        title: 'Real Global Menu',
        description:
          'No Linux distro has this on GNOME. A true global menu bar at the top of the screen, just like macOS, for every app.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video' as const,
      },
      {
        title: 'Pulsar VPN',
        description:
          'Forget the headache of Wireguard: Pulsar OS comes with a simple interface for Tailscale, just log in and go',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-vpn-pulsarvpn-phone-2.0.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-vpn-pulsarvpn-phone-2.0.png',
        kind: 'image' as const,
      },
      {
        title: 'File vault (encryption)',
        description:
          "Encrypt your drive and protect your data, so that if your computer is stolen, they don't steal the most important thing: its content.",
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video' as const,
      },
      {
        title: 'The Best Spotlight',
        description:
          'Say goodbye to the shitty spotlight that Apple created for the latest macOS. This spotlight is smart and can do a lot more things than the macOS one.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video' as const,
      },
      {
        title: 'Session Restore',
        description:
          'Reboot or power on, and every app, window, and document reopens on its own. Pick up right where you left off. It also supports hibernation to disk.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png',
        kind: 'image' as const,
      },
      {
        title: 'Sayri AI Assistant',
        description:
          'The safe, less expensive and functional alternative to Openclaw! try it now',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video' as const,
      },
      {
        title: 'Window Management',
        description:
          'Split view, Mission Control gestures, full screen on dynamic workspaces, and fluid window snapping built for power users.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video' as const,
      },
      {
        title: 'App Store',
        description:
          'Install any package (pkg, deb, aur, gnome extension, pulsar store), ask AI about the security of an app and ask it what is the best app for you. Now made with Pulsar UIKit.',
        media: 'https://hosted.inled.es/cdn/appinstall-appstore-pulsar-uikit-2.0-pulsaros.png',
        poster: 'https://hosted.inled.es/cdn/appinstall-appstore-pulsar-uikit-2.0-pulsaros.png',
        kind: 'image' as const,
      },
      {
        title: 'Time Machine',
        description:
          'Copies of your whole system, stored wherever you like: a network server, one of the 50 cloud providers, or a USB stick. If your computer ever breaks, put everything back.',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video' as const,
      },
      {
        title: 'Keyboard Remap',
        description:
          'Are you more of a Mac universe or do you prefer to keep the Linux and Windows commands? No problem: change all shortcuts from Mac to Linux and vice versa.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-keyboard-remap.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-keyboard-remap.png',
        kind: 'image' as const,
      },
    ],
  },
  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Pulsar Phone logo',
    eyebrow: 'Pulsar Phone',
    title: 'Your phone and your PC, together',
    body: 'Pulsar Phone is an Android app for Pulsar OS. No cables and no accounts.',
    items: [
      { title: 'See your PC', description: 'Your PC screens on the phone, with sound.' },
      { title: 'Phone on your PC', description: 'Your phone screen on the desktop, controlled with mouse and keyboard.' },
      { title: 'Full terminal', description: 'A real shell with special keys.' },
      { title: 'Clipboard & FlyDrop', description: 'Shared clipboard, and files, text and links in both directions.' },
      { title: 'Remote touchpad', description: 'The phone as trackpad and keyboard for the PC.' },
      { title: 'Notifications', description: 'Phone notifications on the Pulsar OS desktop.' },
    ],
    more: 'All features and download',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'See every Pulsar Phone feature on pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibility',
    title: 'Compatibility',
    lead: 'Apps from other systems, in your app list.',
    ecosystemAlt: 'macOS, Windows, Android and Linux logos',
    reimsAlt: 'reims vGPU logo',
    windowsLogoAlt: 'Pulsar Windows logo',
    phoneLogoAlt: 'Pulsar Phone logo',
    cards: [
      {
        id: 'macos-apps',
        title: 'macOS apps',
        body: 'Download .dmg files in Seafari and run the apps as native ones, without a VM. It is very early, and it relies on an external closed component that we do not distribute.',
        demoAria: 'macOS apps demo',
      },
      {
        id: 'windows',
        title: 'Windows apps and system',
        body: 'A real Windows runs underneath, with no emulation and 100% compatibility. Its apps show up in the app list as native ones. Based on WinBoat.',
        demoAria: 'Pulsar Windows demo',
      },
      {
        id: 'macos-full',
        title: 'Complete macOS system',
        body: 'A full macOS virtual machine with graphics acceleration, using our interface for the reims vGPU project.',
        demoAria: 'Complete macOS demo',
      },
      {
        id: 'phone-apps',
        title: 'Phone apps',
        body: 'Show your phone apps on your PC with Pulsar Phone.',
        imageAlt: 'Pulsar Phone showing a phone app on the PC',
        link: 'Learn more',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  fly: {
    aria: 'FlyDrop and FlyPlay',
    flydrop: {
      logoAlt: 'FlyDrop logo',
      title: 'FlyDrop',
      body: 'Send files and text to nearby devices, like AirDrop. It is built into Pulsar OS and based on the LocalSend protocol, so it is compatible with LocalSend apps and with Pulsar Phone.',
      demoAria: 'FlyDrop demo video',
      demoPlay: 'Play the FlyDrop demo',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'FlyPlay logo',
      title: 'FlyPlay',
      body: 'Like AirPlay: send your screen and audio to a Chromecast or any Android TV, using the Chromecast protocol.',
      soon: 'Demo video coming soon',
    },
  },

  community20: {
    aria: 'Pulsar OS 2.0 progress',
    eyebrow: 'Pulsar OS 2.0',
    title: '2.0 progress',
    subtitle:
      'Screenshots and clips that contributors share on Discord while they work. They may not match the state of the released version.',
    cta: 'See more on 2.inled.es',
    ctaUrl: 'https://2.inled.es/',
    prev: 'Previous',
    next: 'Next',
    slide: 'Slide {n} of {total}',
    by: 'Shared by {name}',
  },

  benefits: {
    aria: 'Why Pulsar OS',
    heading: 'And much more.',
    items: [
      {
        title: 'Always getting better.',
        description:
          'New versions, new apps and improvements arrive constantly. Your system moves forward the day it ships, and every day after.',
      },
      {
        title: 'Built to last.',
        description:
          'Without obsolescence. Your PC will receive updates until it is no longer able to function.',
      },
      {
        title: 'Completely free.',
        description:
          'No licenses, no subscriptions, no accounts. Download it, install it, use it. It costs nothing, today and always.',
      },
      {
        title: 'The first e2e auditable distro',
        description:
          'Everything is processed in a system called Github Actions, whose configuration you can review. The ISO is generated there, not on our computers, so we are the first e2e auditable distro.',
      },
      {
        title: 'A new life for your old Mac or PC',
        description:
          'That Mac gathering dust in a drawer can feel new again: same comfort, same familiarity, years more of use.',
      },
      {
        title: 'Free, and still comfortable.',
        description:
          'Step out of the Apple ecosystem without giving up an ounce of comfort. Everything is where you expect it, the way you already know.',
      },
    ],
  },

  cloud: {
    badge: 'Finder Integration',
    title: 'Native Support for 55 Cloud Providers',
    subtitle:
      'Access OneDrive, Google Drive, iCloud, Dropbox, Nextcloud, and Proton Drive directly inside Finder with zero sync latency.',
    more: '+ 47 More via Rclone',
  },

  editions: {
    aria: 'Editions and download',
    title: 'Install and download',
    subtitle: 'Arch is the edition we focus on. Debian is more stable.',
    cards: [
      {
        name: 'Arch Edition',
        headline: 'Our recommendation.',
        description: 'The edition we focus on the most.',
        badge: 'Recommended',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Debian Edition',
        headline: 'The more stable one.',
        description: 'A more stable base.',
        badge: 'Stable',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'Both editions come with rEFInd and GRUB. The installation ISO boots with rEFInd.',
    uefiTitle: 'UEFI only',
    uefiBodyHtml:
      'Pulsar OS is not made for BIOS devices. They are very old and GNOME would not run on them. For older devices we will release 3.0 soon, based on Hyprland.',
    installTitle: 'Installs in about a minute',
    installBody:
      'Like Omarchy. The time can vary depending on your hardware: we tested it in a VM.',
    installDemoAria: 'Pulsar OS 2.0 installation demo',
    requirementsTitle: 'What you need',
    requirements: [
      { id: 'arch', text: 'A 64-bit (AMD64) processor' },
      { id: 'ram', text: '4 GB of RAM' },
      { id: 'disk', text: '20 GB of free disk space' },
      { id: 'usb', text: 'An 8 GB USB stick' },
    ],
    usbBodyHtml:
      'To write the ISO to the USB: on Windows use <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> in <strong>DD mode</strong>, and on Linux use <strong>GNOME Disks</strong> (Restore Disk Image). Do not use Etcher or Ventoy.',
    downloadsTitle: 'Ready to download Pulsar OS?',
    downloadsBody: 'You can try it live from the USB without installing anything.',
    downloadsCta: 'Go to downloads',
  },

  recovery: {
    aria: 'Recovery',
    eyebrow: 'Recovery',
    title: 'Recovery',
    lead: 'Pulsar OS has a recovery environment, in the style of macOS Recovery. The Live ISO includes it too, with Installer, Debug and Recovery entries in rEFInd. This is everything it does.',
    imageAlt: 'Pulsar OS Recovery',
    groups: [
      {
        title: 'Restore',
        items: [
          { title: 'System snapshots', description: 'Go back to the state before an update. Btrfs snapshots are taken automatically before updates, or manually, and can be restored from Recovery.' },
          { title: 'Reinstall Pulsar OS', description: 'Uses the image stored on the computer. Keeps your accounts and /home.' },
          { title: 'Restore from USB', description: 'Finds .squashfs images on a USB drive, or lets you browse for a file.' },
          { title: 'Internet Recovery', description: 'Downloads a fresh system. You choose the system, version and mirror. It shows speed and time left, can be cancelled and checks SHA-256. It only replaces the system and keeps /home.' },
          { title: 'No image found', description: 'If there is no recovery image, a page explains it and offers USB or Internet.' },
          { title: 'Target disk and encryption', description: 'Choose where to restore and unlock LUKS encrypted disks with your passphrase.' },
          { title: 'Choose your apps', description: 'Pick which apps and drivers are reinstalled after the restore.' },
          { title: 'Wi-Fi', description: 'Connect to networks, hidden ones included, from the Wi-Fi page or the menu bar.' },
        ],
      },
      {
        title: 'Tools',
        items: [
          { title: 'Disk Utility', description: 'Manage disks and partitions with GParted.' },
          { title: 'Rescue files', description: 'Copy your user folders to a USB drive.' },
          { title: 'System Terminal', description: 'A root terminal inside your installed system.' },
          { title: 'Terminal', description: 'A root terminal of the recovery system itself.' },
          { title: 'Logs and Share', description: 'See the logs and share them with an animated QR code (scan it at qrs.inled.es) or with FlyDrop.' },
          { title: 'Seafari', description: 'A web browser to look for help.' },
          { title: 'Keyboard layout', description: 'Choose between 8 layouts. Restart and Shut Down are in the menu bar.' },
          { title: '8 languages', description: 'The interface is translated into 8 languages.' },
        ],
      },
    ],
  },

  faq: {
    badge: 'Questions? Answers.',
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about PulsarOS Bitten Fruit edition.',
    items: [
      {
        question: 'Why I should choose Pulsar OS and not other Mac-OS like distros?',
        answer:
          'Most Mac-type distributions that currently exist are either developed by a single person and only look good at first glance but then are not really usable. Others also claim to run Mac apps but are made entirely with AI.',
      },
      {
        question: 'What makes Pulsar OS different from other Linux distributions?',
        answer:
          'Normal Linux distributions give you only a base and a graphical environment, but many do not even add functionality and very few innovate. Pulsar OS focuses on replicating the look and, very importantly, workflow of the operating systems that people use to offer the good of Linux with the good of, in this case, macOS.',
      },
      {
        question: 'Can I install it on my Macbook?',
        answer:
          'Of course you can on those Macbooks that have an Intel chip (those manufactured before 2020). We are working on a new release that includes all the drivers so that everything on your Mac works perfectly.',
      },
      {
        question: 'Can I run macOS, Windows, and Android applications?',
        answer:
          'Yes. Windows apps run on a real Windows with Pulsar Windows and show up as native apps. For macOS you can run a full macOS VM with graphics acceleration, and there is an early beta compatibility layer to install macOS apps from a .dmg without a VM. Pulsar Phone can also show your Android phone apps on your PC.',
      },
      {
        question: 'Does it have an App Store?',
        answer:
          'Yes, we include a convenient program that allows you to install applications in multiple formats, without touching code. We also include the Pulsar Store, which allows you to install applications developed by people who love Pulsar OS, which have been reviewed by artificial intelligence.',
      },
    ],
    talkTitle: 'Talk to the humans behind it',
    talkBodyHtml:
      'Stuck installing? Curious about something? Just want to say hi? <strong class="text-on-surface-default">Our community is friendly and we are around every day</strong>. For any doubt you may have, someone will answer.',
    discordDesc: 'The busiest room. English and Spanish.',
    telegramDesc: 'Quick questions and news.',
    matrixDesc: 'Open and lightweight, for the curious.',
    githubDesc: 'Peek at how it is all made.',
    auditBefore: 'Prefer to check it yourself?',
    auditLink: 'Audit the code',
    auditAfter: 'Every line is public.',
  },

  community: {
    aria: 'People behind Pulsar OS',
    title: 'The people behind it',
    bodyHtml:
      'When you contribute to Pulsar OS, no matter how, you get recognized. We are a growing team, join us! <br />We are a really friendly community, no elitism, no politics or ideology, no hate and helping us together!',
    order: '(Listed in order of join)',
  },

  resources: {
    title: 'Useful links',
    subtitle: 'Links that you probably need to use, here quick to access',
    open: 'Open',
    items: [
      {
        title: 'App Store',
        description: 'Install apps built by the PulsarOS community, reviewed by AI.',
      },
      {
        title: 'Help & Docs',
        description: 'Guides for installation, hardware, contributing and more.',
      },
      {
        title: 'Press Kit',
        description:
          'Logos, wallpapers and other resources to write about Pulsar OS.',
      },
      {
        title: 'Report a Bug',
        description: "Something broke? Tell us at BugMe and we'll fix it.",
      },
      {
        title: 'RSS Feed',
        description: 'Subscribe and get every release and news in your reader.',
      },
    ],
  },

  footer: {
    aria: 'Footer Directory Navigation',
    editionLabel: 'Bitten Fruit Edition',
    columns: [
      {
        title: 'Explore PulsarOS',
        links: ['What is new in 2.0', 'Compatibility', 'Pulsar Phone', 'Editions', 'Recovery'],
      },
      {
        title: 'Download',
        links: ['Download Bitten Fruit ISO', 'Release Notes'],
      },
      {
        title: 'Community',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Help & Source',
        links: ['Help & Docs', 'Report a Bug', 'RSS Feed', 'GitHub Repository'],
      },
    ],
    footnotes: [
      '1. PulsarOS Bitten Fruit is an independent open-source Linux distribution project. macOS, Mac, OpenCore, and Apple logo design elements are trademarks of Apple Inc., registered in the U.S. and other countries and regions.',
    ],
    moreWaysHtml:
      'More ways to get PulsarOS: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">Download Bittenfruit ISO</a> or <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribute on GitHub</a>.',
    creditsHtml:
      'First website developed by our great contributor <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (main design)</a>. New changes by <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Releases',
      bug: 'Report a Bug',
      rss: 'RSS Feed',
      license: 'MIT-INLED license',
    },
  },

  banner: {
    text: 'We’re preparing the biggest update for Pulsar OS: version 2.0',
    link: 'Join Discord to stay up to date →',
  },

  popup: {
    close: 'Close popup',
    comingSoon: 'Coming soon',
    body: 'The biggest change in Pulsar OS. Nobody does what we do. No distro has achieved this. Stay tuned.',
    discord: 'Join Discord',
    progress: "View progress",
  },

  floating: {
    aria: 'Quick Actions',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Scroll to Top',
    scrollAria: 'Scroll to top of page',
  },

  lightbox: {
    maximize: 'Maximize {name}',
    close: 'Close video',
    seek: 'Seek',
    play: 'Play',
    pause: 'Pause',
  },
};

export type Content = typeof en;
