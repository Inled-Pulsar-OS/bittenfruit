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
      'PulsarOS Bittenfruit reproduces the interface and experience of macOS with innovative features never seen on Linux. Free, open source and made by the community.',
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
    appStore: 'Pulsar Store',
    help: 'Help',
    bug: 'Report a bug',
    rss: 'RSS',
    resources: 'Resources',
  },

  hero: {
    titleHtml:
      'The real<br /><span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span> experience<br />on Linux',
    aria: 'Main overview',
    phrases: [
      'No reinventing the wheel',
      'Based on real user needs',
      'Not just another GNOME/KDE with a theme on top',
      'No AI slop or hate - AI as a help',
      'With a real ecosystem, from phone to Windows',
      'With direct support from the developers',
    ],
    comingSoon: 'Coming soon',
    discord: 'Join Discord',
    madeBy: 'Made by the community',
    trust: '+1,000 people trust PulsarOS',
    trustSource: '(SourceForge data)',
    featuredOn: 'Featured on',
    avatarSuffix: 'avatar',
  },

  features: {
    aria: 'Pulsar OS features',
    heading: 'Pulsar OS can do more than other systems!',
    subheading:
      'Pulsar OS 2.0 is the best macOS clone to date.',
    items: [
      {
        title: 'Our own apps',
        description:
          'Files (our Finder™), Player, System Settings, System Monitor and more are no longer GNOME apps. They are ours, made to replicate the macOS ones, and easier to maintain. They do not use GTK, they use Pulsar UIKit, which anyone can use to make apps. The app store uses it too. They have been made with care and love, and tested as daily drivers for months to give you the best quality.',
        media: media('own-apps'),
        poster: poster('own-apps'),
        kind: 'video' as const,
      },
      {
        title: 'Widgets',
        description:
          'Widgets on the desktop and in the notification center, and you can create your own thanks to PulsarOS WidgetKit',
        media: media('widgets'),
        poster: poster('widgets'),
        kind: 'video' as const,
      },
      {
        title: 'Control Center and Notification Center',
        description:
          'A new Control Center and a new Notification Center that are like the macOS ones, and even prettier. You can pin Control Center settings as shortcuts in the top bar.',
        media: media('control-center'),
        poster: poster('control-center'),
        kind: 'video' as const,
      },
      {
        title: 'Face Login & Touch Login',
        description: 'Log in and unlock with your fingerprint or your face, like Touch ID™ and Face ID™ on a Mac. It supports regular or infrared cameras, for a higher level of security.',
        media: media('touch-face-id'),
        poster: poster('touch-face-id'),
        kind: 'video' as const,
      },
      {
        title: 'Live Wallpapers',
        description:
          'Live wallpapers on the lock screen and on your desktop, enjoy the best ones.',
        media: media('live-wallpaper'),
        poster: poster('live-wallpaper'),
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'A translucent material design across the UI, now with two new types of Liquid Glass. Made by our contributor Angelo, an interface expert.',
        media: media('liquid-glass'),
        poster: poster('liquid-glass'),
        kind: 'video' as const,
      },
      {
        title: 'Isle',
        description:
          'An interactive island in the top bar, along the lines of the Dynamic Island™, that brings together in one place what used to require installing a thousand plugins, and shows you the most important information at a glance.',
        media: media('notch'),
        poster: poster('notch'),
        kind: 'video' as const,
      },
      {
        title: 'Draw to Search and Shake to find',
        description:
          'With Draw to Search you circle anything on the screen and search for it on Google, ask Sayri about it or copy the text with OCR. With Shake to find you shake the mouse and the cursor grows so you can find it. Say hello to the future.',
        media: media('circle-to-search'),
        poster: poster('circle-to-search'),
        kind: 'video' as const,
      },
      {
        title: 'PulsarOS Firewall',
        description:
          'Forget about fighting with awkward terminal configurations, protect your computer in a simple way',
        media: media('firewall'),
        poster: poster('firewall'),
        kind: 'video' as const,
      },
      {
        title: 'Real global menu',
        description:
          'The option menus in the top bar are one of the best-known details of macOS but one of the least replicated. We offer them.',
        media: media('global-menu'),
        poster: poster('global-menu'),
        kind: 'video' as const,
      },
      {
        title: 'Pulsar VPN',
        description:
          'Access your computer and other devices with 3 clicks and an email, with no strange configurations. It uses Tailscale.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-vpn-pulsarvpn-phone-2.0.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-vpn-pulsarvpn-phone-2.0.png',
        kind: 'image' as const,
      },
      {
        title: 'DiskVault (disk encryption)',
        description:
          "Encrypt your drive and protect your data: if your computer is stolen, they won't get the most important thing, its content.",
        media: media('encryption'),
        poster: poster('encryption'),
        kind: 'video' as const,
      },
      {
        title: 'Search Hub',
        description:
          'If you miss Spotlight™, here is Search Hub: apps, files and settings from a single place. It also finds things by the name they had in macOS.',
        media: media('spotlight'),
        poster: poster('spotlight'),
        kind: 'video' as const,
      },
      {
        title: 'FlyDrop',
        description:
          'Send files and text to nearby devices. It comes built in and is compatible with LocalSend apps and with Pulsar Phone.',
        media: 'https://hosted.inled.es/cdn/flydrop.svg',
        poster: 'https://hosted.inled.es/cdn/flydrop.svg',
        kind: 'image' as const,
      },
      {
        title: 'FlyPlay',
        description:
          'Send your screen and audio to a Chromecast or to any TV with Android TV.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-flyplay.webm',
        poster: '/assets/notable/flyplay.webp',
        kind: 'video' as const,
      },
      {
        title: 'Tinted and Clear icons',
        description:
          'We are on the latest trend, so you can enjoy it on your PulsarOS',
        media: '/assets/notable/tinted-icons.webp',
        poster: '/assets/notable/tinted-icons.webp',
        kind: 'image' as const,
      },
      {
        title: 'Session restore',
        description:
          'Reboot or power on, and every app, window and document reopens on its own. Pick up right where you left off. It also supports hibernation to disk.',
        media: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-pulsaros-2.0-session-restore-hibernacion-a-disco.png',
        kind: 'image' as const,
      },
      {
        title: 'Sayri AI Assistant',
        description:
          'The safe, cheaper and more functional alternative to Openclaw! Try it now.',
        media: media('sayri'),
        poster: poster('sayri'),
        kind: 'video' as const,
      },
      {
        title: 'Window management',
        description:
          'Split view, Mission Control™-style gestures, full screen on dynamic workspaces and fluid window snapping for power users.',
        media: media('window-mode'),
        poster: poster('window-mode'),
        kind: 'video' as const,
      },
      {
        title: 'AppInstall',
        description:
          'Install any package (pkg, deb, aur, gnome extension, pulsar store), ask the AI about the security of an app and which is the best app for you. Now made with Pulsar UIKit.',
        media: 'https://hosted.inled.es/cdn/appinstall-appstore-pulsar-uikit-2.0-pulsaros.png',
        poster: 'https://hosted.inled.es/cdn/appinstall-appstore-pulsar-uikit-2.0-pulsaros.png',
        kind: 'image' as const,
      },
      {
        title: 'Flashback Machine',
        description:
          'When you update your computer you will never get an error again. Introducing the Flashback Machine, which lets you restore your computer to a working state even in the most difficult situations',
        media: media('time-machine'),
        poster: poster('time-machine'),
        kind: 'video' as const,
      },
      {
        title: 'Keyboard remap',
        description:
          'Are you more of a Mac person, or do you prefer to keep the Linux and Windows shortcuts? No problem: change all shortcuts from Mac to Linux and vice versa.',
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
      { title: 'Remote touchpad', description: 'The phone as the PC trackpad and keyboard.' },
      { title: 'Notifications', description: 'Phone notifications on the Pulsar OS desktop.' },
    ],
    more: 'All features and download',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'See all Pulsar Phone features on pulsarphone.inled.es',
  },

  compat: {
    aria: 'Compatibility',
    title: 'Compatibility',
    lead: 'Apps from other systems, running here.',
    ecosystemAlt: 'macOS, Windows, Android and Linux logos',
    reimsAlt: 'reims vGPU logo',
    windowsLogoAlt: 'Pulsar Windows logo',
    phoneLogoAlt: 'Pulsar Phone logo',
    cards: [
      {
        id: 'macos-apps',
        title: 'macOS apps',
        body: 'Download .dmg files from Seafari and install them, running the applications as native ones. It uses a technology in testing phase, and it is external to us, it is not distributed from our repositories.',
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
        body: 'OS VM: a full macOS virtual machine with graphics acceleration, with our interface for the reims vGPU project.',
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
      body: 'Send files and text to nearby devices, like AirDrop™. It is built into Pulsar OS and based on the LocalSend protocol, so it is compatible with LocalSend apps and with Pulsar Phone.',
      demoAria: 'FlyDrop demo video',
      demoPlay: 'Play the FlyDrop demo',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'FlyPlay logo',
      title: 'FlyPlay',
      body: 'Like AirPlay™: send your screen and audio to a Chromecast or to any TV with Android TV, using the Chromecast protocol.',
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



  macbook: {
    aria: 'From the old MacBook to the flagship PC',
    title: 'From your old MacBook to your new flagship PC',
    lead: 'Pulsar OS is tested on ten-year-old machines and on current laptops. These figures come from one specific case, not a general promise.',
    deviceTitle: 'Our 2014 MacBook Air',
    deviceSpecs: 'Core i7-4650U · 8 GB of RAM · HD 5000 graphics',
    videoTitle: 'Face login working on a 2014 MacBook Air',
    videoText: 'The FaceTime HD camera, with a free driver, can be used to log in with your face.',
    measuredNote: 'Measured on our 2014 MacBook Air. Do not extrapolate it to other machines.',
    stats: [
      { value: '2-3%', label: 'CPU at idle', text: 'after optimization' },
      { value: '24 s → 15-17 s', label: 'of CPU when starting the desktop', text: 'previously 24 s' },
      { value: '1.4 s', label: 'to wake from suspend', text: 'previously 31 s, because of an ACPI firmware loop' },
      { value: '1.x → 2.0', label: 'upgrade tested here', text: '7 problems fixed' },
      { value: 'FaceTime HD', label: 'and Face login', text: 'camera with a free driver' },
      { value: 'Broadcom Wi-Fi', label: 'without hunting for drivers', text: 'Drivers assistant in Settings' },
    ],
    flagshipTitle: 'And on a modern laptop',
    flagshipText: 'The same system runs on a modern very-high-resolution laptop with two screens, with Liquid Glass in Vivid mode.',
    extras: [
      { title: 'Built to last.', text: 'No obsolescence. Your PC will keep receiving updates until it can no longer run.' },
      { title: 'Completely free.', text: 'No licenses, no subscriptions, no accounts. It costs nothing, today and always.' },
      { title: 'Auditable end to end.', text: 'The ISO is generated on GitHub Actions, with a configuration you can review.' },
    ],
  },

  brandPage: {
    metaTitle: 'Brand identity | Pulsar OS',
    description: 'Pulsar OS logo, typography and color, with the kit files to download.',
    eyebrow: 'Brand',
    title: 'Brand identity',
    lead: 'How Pulsar OS looks and is written: logo, typography and accent color, with files to download.',
    logoTitle: 'Logo',
    logoLightAlt: 'Pulsar OS horizontal logo for light backgrounds',
    logoDarkAlt: 'Pulsar OS horizontal logo for dark backgrounds',
    logoNote: 'Two spheres and the name in Open Runde. Use the light version on light backgrounds and the dark one on dark backgrounds.',
    markTitle: 'Symbol and monochrome versions',
    markColor: 'Color',
    markBlack: 'Black',
    markWhite: 'White',
    markBlue: 'Blue',
    typeTitle: 'Typography',
    typeRundeText: 'Titles and highlights, and the system clock. Semibold and Bold. SIL OFL license.',
    typeInterText: 'Text, lists, menus, buttons and labels. Regular and Medium. SIL OFL license.',
    colorTitle: 'Accent color',
    colorName: 'Blue',
    colorSampleButton: 'Primary button',
    colorSampleLink: 'Highlighted link',
    colorContrast: 'White text on this blue: 4.7:1 contrast.',
    usageTitle: 'Basic usage',
    spaceTitle: 'Space and size',
    space: [
      'Leave a clear margin around the logo equal to the diameter of the small sphere.',
      'Minimum size of the horizontal logo: 24 px high on screen. Below that, use only the symbol.',
      'Minimum size of the symbol: 16 px.',
    ],
    dontTitle: 'What not to do',
    dont: [
      'Stretch it, rotate it or separate the spheres.',
      'Change its colors or add shadows, outlines or glows.',
      'Rewrite the name in another typeface.',
      'Place it over very detailed photos.',
    ],
    downloadsTitle: 'Downloads',
    downloads: [
      'Horizontal logo, light background',
      'Horizontal logo, dark background',
      'Symbol in color',
      'Symbol, monochrome black',
      'Symbol, monochrome white',
      'Symbol, monochrome blue',
    ],
  },

  editions: {
    aria: 'Editions and download',
    title: 'Install and download',
    subtitle: 'Arch is the edition we focus on the most. Debian is more stable.',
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
        headline: 'The most stable.',
        description: 'A more stable base.',
        badge: 'Stable',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'Both editions include rEFInd and GRUB. The installation ISO boots with rEFInd.',
    uefiTitle: 'UEFI only',
    uefiBodyHtml:
      'Pulsar OS is not designed for BIOS devices. They are very old and GNOME would not run. For older devices we will soon release 3.0, based on Hyprland.',
    installTitle: 'Installs in about a minute',
    installBody:
      'Like Omarchy. The time may vary depending on your hardware: we tested it in a virtual machine.',
    installDemoAria: 'Pulsar OS 2.0 installation demo',
    requirementsTitle: 'What you need',
    requirements: [
      { id: 'arch', text: 'A 64-bit (AMD64) processor' },
      { id: 'ram', text: '4 GB of RAM' },
      { id: 'disk', text: '20 GB of free disk space' },
      { id: 'usb', text: 'An 8 GB USB drive' },
    ],
    usbBodyHtml:
      'To write the ISO to the USB drive: on Windows use <a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a> in <strong>DD mode</strong>, and on Linux use <strong>GNOME Disks</strong> (Restore Disk Image). Do not use Etcher or Ventoy.',
    downloadsTitle: 'Ready to download Pulsar OS?',
    downloadsBody: 'You can try it live from the USB drive without installing anything.',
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
          { title: 'System snapshots', description: 'Go back to the state before an update. Btrfs snapshots are taken automatically before updating, or manually, and are restored from Recovery.' },
          { title: 'Reinstall Pulsar OS', description: 'Uses the image stored on the computer. Keeps your accounts and /home.' },
          { title: 'Restore from USB', description: 'Looks for .squashfs images on a USB drive, or lets you pick a file.' },
          { title: 'Internet Recovery', description: 'Downloads a fresh system. You choose the system, version and mirror. It shows speed and time remaining, can be cancelled and checks SHA-256. It only replaces the system and keeps /home.' },
          { title: 'No image', description: 'If there is no recovery image, a page explains it and offers USB or Internet.' },
          { title: 'Target disk and encryption', description: 'Choose where to restore and unlock LUKS encrypted disks with your password.' },
          { title: 'Choose your apps', description: 'Select which apps and drivers are reinstalled after the restore.' },
          { title: 'Wi-Fi', description: 'Connect to networks, hidden ones too, from the Wi-Fi page or the menu bar.' },
        ],
      },
      {
        title: 'Tools',
        items: [
          { title: 'Disk Utility', description: 'Manage disks and partitions with GParted.' },
          { title: 'Rescue files', description: 'Copy your user folders to a USB drive.' },
          { title: 'System Terminal', description: 'A root terminal inside your installed system.' },
          { title: 'Terminal', description: 'A root terminal of the recovery system itself.' },
          { title: 'Logs and sharing', description: 'View the logs and share them with an animated QR code (scan it at qrs.inled.es) or with FlyDrop.' },
          { title: 'Seafari', description: 'A web browser to look for help.' },
          { title: 'Keyboard layout', description: 'Choose among 8 layouts. Restart and Shut Down are in the menu bar.' },
          { title: '8 languages', description: 'The interface is translated into 8 languages.' },
        ],
      },
    ],
  },

  faq: {
    badge: 'Questions? Answers.',
    title: 'Frequently asked questions',
    subtitle: 'Everything you need to know about the PulsarOS Bitten Fruit edition.',
    items: [
      {
        question: 'Why should I choose Pulsar OS and not other Mac-like distros?',
        answer:
          'Most of the Mac-like distributions that exist now are developed by a single person and only look good at first glance, but then they are not really usable. Others claim to run Mac apps, but are made entirely with AI.',
      },
      {
        question: 'Is it a real system? Is it another vibe-slopped mess?',
        answer:
          'We are currently seeing a surge of Linux distributions, and even operating systems supposedly built from scratch, made by people with zero knowledge, some of whom call themselves vibe-coders, and others are scams whose demo videos are pure HTML mockups. Do not fall for those scams, trust free software that you can try and review, like PulsarOS.',
      },
      {
        question: 'Can I install it on my MacBook?',
        answer:
          'Of course you can on MacBooks with an Intel chip (those made before 2020). We are working on a new version that includes all the drivers so everything works perfectly on your Mac.',
      },
      {
        question: 'Can I run macOS, Windows and Android applications?',
        answer:
          'YES. You can run Windows apps without emulation, with a real Windows underneath; you can also run macOS applications as native ones, without a virtual machine, or a full macOS system. And Android applications from your phone on the PC too.',
      },
      {
        question: 'Does it have an app store?',
        answer:
          'Yes, AppInstall is our app store: it lets you install applications in several formats without touching code. We also include Pulsar Store, which lets you install applications developed by people who love Pulsar OS, reviewed by artificial intelligence.',
      },
    ],
    talkTitle: 'Join and talk to the community',
    talkBodyHtml:
      'Stuck on the installation? Any suggestion? Just want to say hi? <strong class="text-on-surface-default">Our community is friendly and we are around every day</strong>: whatever doubt you have, someone will answer.',
    discordDesc: 'The busiest place',
    telegramDesc: 'Quick questions and news.',
    matrixDesc: 'Open and lightweight, for the curious.',
    githubDesc: 'Take a look at how everything is made.',
    auditBefore: 'Prefer to check it yourself?',
    auditLink: 'Audit the code',
    auditAfter: 'Every line is public.',
  },

  community: {
    aria: 'People behind Pulsar OS',
    title: 'The people behind it',
    bodyHtml:
      'When you contribute to Pulsar OS, in any way, your contribution is recognized. We are a growing team, join us! <br />We are a friendly community, with no elitism, no politics or ideology, no bad vibes, and helping each other together.',
    order: '(In order of joining)',
  },

  resources: {
    title: 'Useful links',
    subtitle: 'Links you will probably need, right here at hand',
    open: 'Open',
    items: [
      {
        title: 'Pulsar Store',
        description: 'Install apps made by the PulsarOS community, reviewed by AI.',
      },
      {
        title: 'Help and documentation',
        description: 'Guides for installation, hardware, contributing and much more.',
      },
      {
        title: 'Brand identity',
        description:
          'Pulsar OS logos, typography and color, with the files to download.',
      },
    ],
  },

  footer: {
    aria: 'Footer navigation',
    editionLabel: 'Bitten Fruit Edition',
    columns: [
      {
        title: 'Explore PulsarOS',
        links: ['What is new in 2.0', 'Compatibility', 'Pulsar Phone', 'Editions', 'Recovery'],
      },
      {
        title: 'Download',
        links: ['Download Bitten Fruit ISO', 'Release notes'],
      },
      {
        title: 'Community',
        links: ['Discord', 'Telegram', 'Reddit', 'YouTube'],
      },
      {
        title: 'Help and source',
        links: ['Help and documentation', 'Report a bug', 'RSS feed', 'GitHub repository'],
      },
    ],
    brandLink: 'Brand identity',
    footnotes: [
      '1. Pulsar OS is an independent open-source project, with no affiliation with, sponsorship by or endorsement from Apple Inc.',
      '2. ™ Apple, macOS, Mac, iCloud, Finder, QuickTime Player, Spotlight, Time Machine, Mission Control, Touch ID, Face ID, Dynamic Island, AirDrop and AirPlay are trademarks of Apple Inc., registered in the U.S. and other countries and regions. They are mentioned only to indicate which macOS feature each Pulsar OS feature corresponds to. The names of Pulsar OS features are our own.',
      '3. Chromecast, Android TV and Google Drive are trademarks of Google LLC; Windows, OneDrive and Microsoft are trademarks of Microsoft Corporation. All other names and trademarks belong to their respective owners.',
    ],
    moreWaysHtml:
      'More ways to get PulsarOS: <a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">download the Bittenfruit ISO</a> or <a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">contribute on GitHub</a>.',
    creditsHtml:
      'First website developed by our great contributor <a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario (main design)</a>. New changes by <a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>',
    legal: {
      github: 'GitHub',
      releases: 'Releases',
      bug: 'Report a bug',
      rss: 'RSS feed',
      license: 'MIT-INLED license',
    },
  },

  banner: {
    text: 'Attention! We are preparing 2.0, this site contains outdated videos, so it will receive updates soon',
    link: 'Join Discord to stay up to date →',
  },

  popup: {
    close: 'Close popup',
    comingSoon: 'Coming soon',
    body: 'The biggest change in Pulsar OS. Nobody does what we do. No distro has achieved this. Stay tuned!',
    discord: 'Join Discord',
    progress: "View progress",
  },

  floating: {
    aria: 'Quick actions',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: 'Back to top',
    scrollAria: 'Back to the top of the page',
  },

  lightbox: {
    maximize: 'Maximize {name}',
    close: 'Close video',
    seek: 'Video position',
    play: 'Play',
    pause: 'Pause',
  },
};

export type Content = typeof en;
