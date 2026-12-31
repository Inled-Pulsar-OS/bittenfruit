import type { Content } from './en';

export const ja: Content = {
  meta: {
    title: 'PulsarOS Bitten Fruit — Macがなくても、macOSの体験を',
    description:
      'PulsarOS Bittenfruitは、macOSのUIとUXを革新的な機能とともにLinuxで再現します。無料のオープンソースで、コミュニティが開発しています。',
  },

  a11y: {
    skip: 'メインコンテンツへ移動',
  },

  nav: {
    home: 'PulsarOS Bitten Fruit ホーム',
    download: 'ISOをダウンロード',
    language: '言語を変更',
    primary: 'メインナビゲーション',
    overview: '概要',
    features: '機能',
    editions: 'エディション',
    faq: 'FAQ',
    appStore: 'App Store',
    help: 'ヘルプ',
    bug: '不具合を報告',
    rss: 'RSS',
    resources: 'リソース',
  },

  hero: {
    titleHtml:
      'Linuxで味わう<br />本物の<span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-[#1d1d1f] text-transparent bg-clip-text">OS</span><br />体験',
    aria: 'トップの概要',
    phrases: [
      '車輪の再発明はしません',
      'ユーザーの本当のニーズに基づいて開発',
      'テーマを被せただけのGNOME/KDEではありません',
      'AIの粗製乱造もAI嫌いもなし。AIは手助けとして',
      'スマホからWindowsまで、本物のエコシステム',
      '開発者が直接サポート',
    ],
    comingSoon: '近日公開',
    discord: 'Discordに参加',
    madeBy: 'コミュニティが開発',
    trust: '1,000人以上が信頼',
    trustSource: '（SourceForge統計）',
    avatarSuffix: 'のアバター',
  },

  features: {
    aria: 'Pulsar OSの機能',
    heading: 'Pulsar OSは、他のOSよりもっとできる！',
    subheading: 'Bitten FruitをLinuxで本物のmacOS体験にする機能をご覧ください。',
    items: [
      {
        title: 'Touch ID & Face ID',
        description: 'なりすましを防ぐ保護機能を備えたTouch IDとFace ID',
        media: '/videos/touch-face-id.webm',
        poster: '/videos/touch-face-id.webp',
        kind: 'video' as const,
      },
      {
        title: 'ライブ壁紙',
        description: 'デスクトップとログイン画面で動く壁紙。ロック画面への対応は開発中です。',
        media: '/videos/live-wallpaper.webm',
        poster: '/videos/live-wallpaper.webp',
        kind: 'video' as const,
      },
      {
        title: 'Liquid Glass',
        description:
          'UI全体に広がる、美しい半透明のマテリアルデザイン。あらゆる面に奥行きと光と洗練を。UIの専門家であるコントリビューターのAngeloが制作しました。',
        media: '/videos/liquid-glass.webm',
        poster: '/videos/liquid-glass.webp',
        kind: 'video' as const,
      },
      {
        title: 'ノッチ',
        description:
          'macOSのノッチに欲しかったのに、たくさんのプラグインが必要だった機能。それがここにすべてまとまっています。',
        media: '/videos/notch.webm',
        poster: '/videos/notch.webp',
        kind: 'video' as const,
      },
      {
        title: 'かこって検索',
        description:
          'カーソルを振って画面上のものを丸で囲むと、Googleで検索したり、Sayriに質問したり、OCRで文字を取り出したりできます。',
        media: '/videos/circle-to-search.webm',
        poster: '/videos/circle-to-search.webp',
        kind: 'video' as const,
      },
      {
        title: 'Pulsar Firewall',
        description:
          'PulsarOSはUFWを標準搭載。本当に簡単に設定できる唯一のファイアウォール画面です。アプリがポートで待ち受けようとするとPulsarが確認するので、設定に悩む必要はありません。',
        media: '/videos/firewall.webm',
        poster: '/videos/firewall.webp',
        kind: 'video' as const,
      },
      {
        title: '本物のグローバルメニュー',
        description:
          'GNOMEでこれを実現したLinuxディストリビューションは他にありません。macOSと同じように、すべてのアプリで画面上部に本物のグローバルメニューバーが表示されます。',
        media: '/videos/global-menu.webm',
        poster: '/videos/global-menu.webp',
        kind: 'video' as const,
      },
      {
        title: 'Pulsar VPN',
        description:
          'WireGuardの面倒はもう不要。Pulsar OSにはTailscale用のシンプルな画面があり、ログインするだけで使えます。',
        media: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        poster: 'https://hosted.inled.es/cdn/pulsar-vpn-static-pulsar-demos.png',
        kind: 'image' as const,
      },
      {
        title: 'Pulsar Windows',
        description:
          'Windowsアプリを、デスクトップのネイティブアプリのように。裏では本物のWindowsが最小限のリソースで動作します。Windowsのライセンス認証は不要です。',
        media: '/videos/pulsar-windows.webm',
        poster: '/videos/pulsar-windows.webp',
        kind: 'video' as const,
      },
      {
        title: 'File Vault（暗号化）',
        description:
          'ドライブを暗号化してデータを保護。コンピュータが盗まれても、いちばん大切な中身までは奪われません。',
        media: '/videos/encryption.webm',
        poster: '/videos/encryption.webp',
        kind: 'video' as const,
      },
      {
        title: '最高のSpotlight',
        description:
          'Appleが最新のmacOSで作った残念なSpotlightとはお別れです。このSpotlightは賢く、macOSのものよりずっと多くのことができます。',
        media: '/videos/spotlight.webm',
        poster: '/videos/spotlight.webp',
        kind: 'video' as const,
      },
      {
        title: 'セッション復元',
        description:
          '再起動や電源投入のあと、すべてのアプリ、ウインドウ、書類が自動で開き直します。中断したところからすぐに再開。他のLinuxディストリビューションにはない機能です。',
        media: '/videos/session-restore.webm',
        poster: '/videos/session-restore.webp',
        kind: 'video' as const,
      },
      {
        title: 'Sayri AIアシスタント',
        description: 'Openclawに代わる、安全で低コスト、しかも実用的な選択肢。今すぐお試しください！',
        media: '/videos/sayri.webm',
        poster: '/videos/sayri.webp',
        kind: 'video' as const,
      },
      {
        title: 'ウインドウ管理',
        description:
          'Split View、Mission Controlのジェスチャー、動的ワークスペースでのフルスクリーン、滑らかなウインドウスナップ。パワーユーザー向けの設計です。',
        media: '/videos/window-mode.webm',
        poster: '/videos/window-mode.webp',
        kind: 'video' as const,
      },
      {
        title: '生まれ変わったFinder',
        description:
          'おなじみのファイルマネージャー。Mac風の操作、プレビュー、タグに加え、Google Drive、Dropbox、OneDrive、Nextcloudなど50以上のクラウドサービスを、ファイルと同じ場所で使えます。',
        media: '/videos/nautilus-providers.webm',
        poster: '/videos/nautilus-providers.webp',
        kind: 'video' as const,
      },
      {
        title: 'App Store',
        description:
          'あらゆる形式のパッケージ（pkg、deb、aur、GNOME拡張機能、Pulsar Store）をインストール。アプリの安全性や、目的に最適なアプリをAIに質問できます。',
        media: '/videos/app-store.webm',
        poster: '/videos/app-store.webp',
        kind: 'video' as const,
      },
      {
        title: 'Time Machine',
        description:
          'システム全体のコピーを好きな場所に保存。ネットワークサーバー、50のクラウドサービス、USBメモリから選べます。コンピュータが壊れても、すべて元に戻せます。',
        media: '/videos/time-machine.webm',
        poster: '/videos/time-machine.webp',
        kind: 'video' as const,
      },
      {
        title: 'リカバリを標準搭載',
        description:
          '独立したリカバリシステムを備えた唯一のLinuxディストリビューション。最悪の事態を想定して設計されており、ファイルを失わずにコンピュータ、データ、システムを復旧できます。',
        media: '/videos/recovery.webm',
        poster: '/videos/recovery.webp',
        kind: 'video' as const,
      },
      {
        title: 'キー割り当ての変更',
        description:
          'Mac派ですか、それともLinuxやWindowsの操作を残したいですか？どちらでも大丈夫。すべてのショートカットをMac式とLinux式で自由に切り替えられます。',
        media: '/videos/remap-live-wallpaper.webm',
        poster: '/videos/remap-live-wallpaper.webp',
        kind: 'video' as const,
      },
    ],
  },

  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Pulsar Phoneのロゴ',
    eyebrow: 'Pulsar Phone',
    title: 'Apple製品なしで、Appleのエコシステム以上のことを',
    body:
      'これひとつで何でもできるアプリです。スマホとPCの間でファイルを送受信し、PCのファイルシステムをスマホにマウントし、スマホからPCのターミナルを操作。クリップボードと通知の共有、画面の表示と共有、PCのアプリをスマホアプリのように操作、QRコードでの同期、ワンクリックのスマホVPN、そしてスマホアプリのPC上でのネイティブ実行まで。余計なアプリも手間も不要です。',
    items: [
      {
        title: 'ファイル転送',
        description: 'ケーブルや複雑なソフトなしで、スマホとPCの間でファイルを送受信できます。',
      },
      {
        title: 'PCのファイルシステム',
        description: 'PCのファイルシステムをスマホにマウントして、すべてのファイルに直接アクセスできます。',
      },
      {
        title: 'ターミナル操作',
        description: 'スマホからPCのターミナルを使い、いつでもどこでもコマンドを実行できます。',
      },
      {
        title: 'クリップボードと通知',
        description: 'スマホとPCの間で、クリップボードと通知をスムーズに共有できます。',
      },
      {
        title: '画面操作',
        description: '画面を表示・共有し、PCのアプリをスマホアプリのようにワンクリックで操作できます。',
      },
    ],
  },

  windows: {
    aria: 'Pulsar Windows',
    logoAlt: 'Pulsar Windowsのロゴ',
    eyebrow: 'Pulsar Windows',
    title: 'エミュレーションなしで、Windowsアプリをネイティブのように',
    body:
      '本物のWindowsをワンクリックで起動し、Pulsar OS上でWindowsアプリを使えます。アプリはWindows上で動きながら、Pulsar OSではネイティブアプリのように表示されるので、面倒はありません。さらに、リソース消費の少ないオープンソース版Windows 11であるTiny11（ISOのビルドスクリプトがオープンソース）も利用できます。',
    demoAria: 'Pulsar Windowsのデモ',
  },

  benefits: {
    aria: 'Pulsar OSを選ぶ理由',
    heading: 'まだまだあります。',
    items: [
      {
        title: '進化し続ける。',
        description:
          '新しいバージョン、新しいアプリ、改善が次々に届きます。システムは届いたその日から、毎日前へ進みます。',
      },
      {
        title: '長く使える。',
        description: '陳腐化はありません。PCが動かなくなるまで、アップデートを受け取れます。',
      },
      {
        title: '完全無料。',
        description:
          'ライセンスもサブスクリプションもアカウントも不要。ダウンロードして、インストールして、使うだけ。今もこれからも無料です。',
      },
      {
        title: '初のエンドツーエンド監査可能なディストリビューション',
        description:
          'すべての処理はGitHub Actionsという仕組みで行われ、その設定は誰でも確認できます。ISOは私たちのコンピュータではなくそこで生成されるため、初のエンドツーエンドで監査可能なディストリビューションです。',
      },
      {
        title: '古いMacやPCに新しい命を',
        description:
          '引き出しで眠っているMacが、また新品のように。同じ快適さ、同じ使い心地で、さらに何年も使えます。',
      },
      {
        title: '無料で、快適さはそのまま。',
        description:
          'Appleのエコシステムを離れても、快適さは少しも失いません。すべてが、あなたの知っているとおりの場所にあります。',
      },
    ],
  },

  cloud: {
    badge: 'Finder統合',
    title: '55のクラウドサービスにネイティブ対応',
    subtitle:
      'OneDrive、Google Drive、iCloud、Dropbox、Nextcloud、Proton Driveに、同期の遅延なくFinderから直接アクセスできます。',
    more: '+ Rclone経由でさらに47',
  },

  editions: {
    aria: '提供エディション、ブートローダー、ダウンロード',
    title: 'エディションを選ぶ',
    subtitle:
      'Bitten FruitにはDebianとArchの2つのベースエディションがあります。どちらもGRUBとrEFIndの2種類の起動方式を用意しています。rEFIndはMacに最も近く、快適に使えます。',
    cards: [
      {
        name: 'Debian Edition',
        headline: '堅牢でシンプルな土台。',
        description:
          '古いコンピュータや、何よりも安定性を重視する方に最適です。GRUB版とrEFInd版があり、rEFInd版のほうがずっとMacらしく快適です。',
        badge: '安定版ベース',
        bootVariants: ['GRUB（BIOS搭載機）', 'rEFInd（UEFI搭載機）'],
      },
      {
        name: 'Arch Edition',
        headline: '常に最新。',
        description:
          '最新のドライバーとパッケージ。新しいハードウェアならこちら。GRUB版とrEFInd版があり、rEFInd版のほうがずっとMacらしく快適です。',
        badge: 'ローリングリリース',
        bootVariants: ['GRUB（BIOS搭載機）', 'rEFInd（UEFI搭載機）'],
      },
    ],
    bootTitle: 'どの起動方式を選べばいい？',
    bootLeadHtml:
      'GRUB版は<strong>BIOS搭載のコンピュータでのみ動作します</strong>。お使いのコンピュータがUEFIの場合は、rEFInd版をご利用ください。',
    explainers: [
      {
        title: '64ビット（AMD64）プロセッサとは？',
        body:
          '過去15年ほどのほぼすべてのPCで使われているタイプのプロセッサです。「AMD64」は64ビット設計の名称で、AMDとIntelのどちらのプロセッサにも対応します。Windows 8以降が動くコンピュータなら、ほぼ確実に条件を満たしています。',
      },
      {
        title: 'BIOSとは？',
        body:
          'BIOSはコンピュータの古い起動方式で、2012年より前の機種によく使われています。電源を入れると、文字だけの簡素なメニューが表示されます。PCがBIOSの場合は、GRUB版をダウンロードしてください。',
      },
      {
        title: 'UEFIとは？',
        body:
          'UEFIはBIOSに代わる現代的な起動方式です。この10年に販売されたコンピュータはすべて採用しています。分かりやすいグラフィカルなメニューで起動し、rEFIndならMacに最も近い感覚になります。PCがUEFIの場合は、rEFInd版をダウンロードしてください。',
      },
      {
        title: '見分け方は？',
        body:
          '簡単な目安：Windows 8、10、11が付属していたコンピュータはUEFIなので、rEFIndを選びます。BIOSを使うのは、かなり古いPC（Windows 7以前、おおよそ2012年より前）だけなので、GRUBを選びます。迷ったら、下の互換性チェックをご利用ください。',
      },
    ],
    compatTitle: 'あなたのPCで動く？',
    compatLead:
      'PCの機種名を入力すると、Pulsar OSが動作するか、どのエディションをダウンロードすべきかをGoogle AIに質問します。',
    compatPlaceholder: '例：Lenovo ThinkPad T480、HP Pavilion 15、Dell Inspiron 3520…',
    compatInputAria: 'PCの機種名',
    compatButton: '互換性を確認',
    compatNote:
      '機種名、Pulsar OSの動作要件、適したエディションについて、GoogleのAIモードで検索します。',
    compatQuery:
      '私のコンピュータでPulsar OS Bitten Fruitは動きますか？機種：{model}。動作要件：64ビット（AMD64）プロセッサ、RAM 4GB、ディスク20GB、USBメモリ8GB。DebianとArchのどちらのエディションを選ぶべきですか？また起動方式は、レガシーBIOSならGRUB、UEFIならrEFIndのどちらですか？日本語で答えてください。',
    requirementsTitle: '必要なもの',
    requirements: [
      '64ビット（AMD64）プロセッサ',
      '4GBのRAM',
      '20GBの空きディスク容量',
      '8GBのUSBメモリ。これだけです。',
    ],
    requirementsNoteHtml:
      '必要なものはこれだけ。使い心地を知るいちばんの方法は？<strong>ご自分のPCで試すことです</strong>。何もインストールせず、コンピュータの中身を変えることもなく、USBメモリからPulsar OSをそのまま起動できます。',
    usbTitle: 'Pulsar OSをUSBメモリに書き込む',
    usbBodyHtml:
      'Windowsでは<a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a>を使い、確認画面が出たら<strong>DDモード</strong>を選んでください。Linuxでは<strong>GNOME Disks</strong>（「ディスクイメージをリストア」）を使います。<strong>EtcherとVentoyは使わない</strong>ことをおすすめします（VentoyはこれらのISOではまだ実験段階です）。',
    downloadsTitle: 'Pulsar OSをダウンロードしませんか？',
    downloadsBody:
      'すべてのエディションと起動方式は、ダウンロードページで入手できます。お使いのPCに合ったISOを選び、USBメモリからPulsar OSを試してみてください。',
    downloadsCta: 'ダウンロードページへ',
    copied: 'コピーしました ✓',
  },

  recovery: {
    aria: 'リカバリ',
    eyebrow: 'リカバリ',
    title: '壊れたままにはなりません。',
    lead:
      'Macのように、Pulsar OSには隠しリカバリパーティションがあります。しかも、それだけではありません。どんなにひどいトラブルでも、必ず戻る道があります。下の段階ほど状況は深刻ですが、どの段階からでも復旧できます。',
    steps: [
      {
        title: 'Time Machine',
        description:
          'ディスク、USBドライブ、NAS、または55のクラウドサービスにシステムをバックアップ。ワンクリックですべて復元でき、何かが壊れたとすら感じません。',
      },
      {
        title: 'インターネットリカバリ',
        description:
          'システムが起動しない？リカバリに入れば、インターネットリカバリがApple製品のように、新しいリカバリ環境を私たちのサーバーからダウンロードします。',
      },
      {
        title: 'USBリカバリ',
        description: 'ネットワークがない？squashfsを含むライブ環境のUSBを接続して、そこから復元できます。',
      },
      {
        title: 'ライブISO',
        description:
          'ブートローダーもリカバリパーティションも消してしまった？インストールに使ったISOそのものに、完全なリカバリ環境が入っています。起動すれば、修復、リセット、ロールバックができます。締め出されることはありません。',
      },
    ],
    bestCase: '軽度',
    worstCase: '最悪',
    level: 'レベル{n}',
    reassuranceTitle: '慌てる必要はありません。',
    reassuranceBodyHtml:
      'それに、ディスク、USBメモリ、NAS、55のクラウドサービスで快適に使える<strong class="text-on-surface-default">Time Machine</strong>があれば、データが危険にさらされることはそもそもありません。',
  },

  faq: {
    badge: '疑問にお答えします。',
    title: 'よくある質問',
    subtitle: 'PulsarOS Bitten Fruitについて知っておきたいことをまとめました。',
    items: [
      {
        question: '他のmacOS風ディストリビューションではなく、Pulsar OSを選ぶ理由は？',
        answer:
          '現在あるMac風ディストリビューションの多くは、一人で開発されていて、第一印象は良くても実際には使い物になりません。Macアプリが動くとうたいながら、すべてAIで作られたものもあります。',
      },
      {
        question: 'Pulsar OSは他のLinuxディストリビューションと何が違いますか？',
        answer:
          '一般的なLinuxディストリビューションはベースとデスクトップ環境を提供するだけで、機能を追加しないものも多く、革新的なものはごくわずかです。Pulsar OSは、人々が使っているOSの見た目と、とりわけ操作の流れを再現することに力を入れ、Linuxの良さと、ここではmacOSの良さを両立させます。',
      },
      {
        question: 'MacBookにインストールできますか？',
        answer:
          'Intelチップ搭載のMacBook（2020年より前に製造されたもの）なら、もちろんできます。Macのすべての機能が完全に動くように、全ドライバーを含む新しいリリースを準備中です。',
      },
      {
        question: 'macOS、Windows、Androidのアプリは使えますか？',
        answer:
          'はい、必要なアプリはすべて同梱しています。macOSアプリは、仮想マシンで完全なmacOSを動かす必要があります。古いAMDまたはNVIDIAのGPUがない場合はグラフィックアクセラレーションが使えません。これはmacOS側の制限で、解決できません。macOSアプリへの対応は近日中に取り組む予定です。',
      },
      {
        question: 'App Storeはありますか？',
        answer:
          'はい。コードを触らずに、さまざまな形式のアプリをインストールできる便利なプログラムがあります。Pulsar Storeも同梱しており、Pulsar OSを愛する人たちが開発し、AIがレビューしたアプリをインストールできます。',
      },
    ],
    talkTitle: '開発している人たちと話す',
    talkBodyHtml:
      'インストールでつまずいた？気になることがある？ちょっと挨拶したい？<strong class="text-on-surface-default">私たちのコミュニティは親切で、毎日誰かがいます</strong>。どんな疑問にも、誰かがお答えします。',
    discordDesc: 'いちばん賑やかな場所。英語とスペイン語。',
    telegramDesc: 'ちょっとした質問とニュース。',
    matrixDesc: 'オープンで軽量。気になる方はこちら。',
    githubDesc: '作り方をのぞいてみましょう。',
    auditBefore: '自分で確かめたいですか？',
    auditLink: 'コードを監査する',
    auditAfter: '（すべての行を公開しています）',
  },

  community: {
    aria: 'Pulsar OSを支える人たち',
    title: '開発を支える人たち',
    bodyHtml:
      'どんな形でもPulsar OSに貢献すれば、その功績は称えられます。成長中のチームに参加しませんか！<br />エリート主義も、政治や思想も、ヘイトもない、とてもフレンドリーで助け合うコミュニティです！',
    order: '（参加順に掲載）',
  },

  resources: {
    title: '便利なリンク',
    subtitle: 'よく使うリンクに、ここからすぐアクセスできます',
    open: '開く',
    items: [
      {
        title: 'App Store',
        description: 'PulsarOSコミュニティが作り、AIがレビューしたアプリをインストールできます。',
      },
      {
        title: 'ヘルプ & ドキュメント',
        description: 'インストール、ハードウェア、貢献方法などのガイド。',
      },
      {
        title: 'プレスキット',
        description: 'Pulsar OSについて記事を書きたい方は、こちらで素材を入手できます。',
      },
      {
        title: '不具合を報告',
        description: '何か壊れましたか？BugMeでお知らせください。修正します。',
      },
      {
        title: 'RSSフィード',
        description: '購読すると、すべてのリリースとニュースをリーダーで受け取れます。',
      },
    ],
  },

  footer: {
    aria: 'フッターのサイト内ナビゲーション',
    editionLabel: 'Bitten Fruit Edition',
    columns: [
      {
        title: 'PulsarOSを知る',
        links: [
          'Bitten Fruit Edition',
          'セッション復元',
          'Sayri AIアシスタント',
          'Spotlight検索',
          'コントロールセンター',
        ],
      },
      {
        title: '仮想化',
        links: [
          'MacBoat (OpenCore)',
          'WinBoat App Runtime',
          'DroidTux Mobile',
          'GSConnect デバイス同期',
          'ネイティブKVMパススルー',
        ],
      },
      {
        title: 'エコシステム & アプリ',
        links: [
          'App Store (Flathub & AUR)',
          '55のクラウドサービス',
          'ダイナミック壁紙',
          'macOSキー割り当て',
        ],
      },
      {
        title: 'エディション & ダウンロード',
        links: [
          'Debian 安定版ベース',
          'Arch ローリングリリース',
          'Bitten Fruit ISOをダウンロード',
          'リリースノート',
        ],
      },
      {
        title: 'コミュニティと理念',
        links: [
          'GitHubリポジトリ',
          '不具合を報告',
          'RSSフィード',
          'オープンソース (MIT-INLED)',
          'プライバシー重視の設計',
          'ハードウェア対応',
        ],
      },
    ],
    footnotes: [
      '1. PulsarOS Bitten Fruitは、独立したオープンソースのLinuxディストリビューションプロジェクトです。macOS、Mac、OpenCore、およびAppleロゴのデザイン要素は、米国その他の国と地域で登録されたApple Inc.の商標です。',
      '2. macOSの仮想マシンではGPUアクセラレーションを利用できません！',
    ],
    moreWaysHtml:
      'PulsarOSの入手方法はほかにも：<a href="{downloads}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">Bittenfruit ISOをダウンロード</a>、または<a href="{github}" target="_blank" rel="noopener" class="text-primary hover:underline font-normal">GitHubで貢献</a>。',
    creditsHtml:
      '最初のウェブサイトは、素晴らしいコントリビューターの<a href="https://www.victorrosario.dev/" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">Victor Rosario（メインデザイン）</a>が開発しました。新しい変更は<a href="https://jaimegh.com" target="_blank" rel="noopener" class="hover:text-on-surface-default hover:underline">JaimeGH</a>によるものです。',
    legal: {
      github: 'GitHub',
      releases: 'リリース',
      bug: '不具合を報告',
      rss: 'RSSフィード',
      license: 'MIT-INLEDライセンス',
    },
  },

  banner: {
    text: 'Pulsar OS史上最大のアップデート、バージョン2.0を準備中です',
    link: 'Discordに参加して最新情報を受け取る →',
  },

  popup: {
    close: 'ポップアップを閉じる',
    comingSoon: '近日公開',
    body: 'Pulsar OS史上最大の変化。私たちのようなことは誰もしていません。どのディストリビューションも成し遂げていないことです。ご期待ください。',
    discord: 'Discordに参加',
  },

  floating: {
    aria: 'クイック操作',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: '上へ戻る',
    scrollAria: 'ページの先頭へ移動',
  },

  lightbox: {
    maximize: '{name}を拡大表示',
    close: '動画を閉じる',
  },
};
