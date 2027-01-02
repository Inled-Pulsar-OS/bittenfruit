import type { Content } from './en';
import { media, poster } from '../data/media.ts';

const item = (title: string, description: string, slug: string, kind: 'video' | 'image' = 'video') => ({
  title,
  description,
  media: media(slug),
  poster: poster(slug),
  // en.ts infers "video" and "image" per item, so the type is widened here.
  kind: kind as 'video',
});

export const ja: Content = {
  meta: {
    title: 'PulsarOS Bittenfruit：Linuxで味わうmacOSの体験',
    description:
      'PulsarOS Bittenfruitは、macOSの画面と操作感を、Linuxにはなかった革新的な機能とともに再現します。無料のオープンソースで、コミュニティが開発しています。',
  },

  a11y: {
    skip: 'メインコンテンツへ移動',
  },

  nav: {
    home: 'PulsarOS Bitten Fruit ホーム',
    download: 'ISOをダウンロード',
    language: '言語を変更',
    theme: 'ダークモードを切り替える',
    primary: 'メインナビゲーション',
    overview: '概要',
    features: '機能',
    editions: 'エディション',
    faq: 'FAQ',
    appStore: 'Pulsar Store',
    help: 'ヘルプ',
    bug: '不具合を報告',
    rss: 'RSS',
    resources: 'リソース',
  },

  hero: {
    titleHtml:
      'Linuxで味わう<br />本物の<span>Mac</span><span class="bg-gradient-to-r from-[#0071e3] via-[#0066cc] to-on-surface-default text-transparent bg-clip-text">OS</span><br />体験',
    aria: 'トップの概要',
    download: 'ダウンロード',
    discord: 'Discordに参加',
    madeBy: 'コミュニティが開発',
    trust: '1,000人以上がPulsarOSを信頼',
    trustSource: '（SourceForgeのデータ）',
    seenOn: '掲載・紹介',
    avatarSuffix: 'のアバター',
  },

  features: {
    aria: 'Pulsar OSの機能',
    heading: 'Pulsar OSは、他のシステムよりもっとできる！',
    subheading: 'Pulsar OS 2.0は、これまでで最高のmacOSクローンです。',
    items: [
      item(
        '独自のアプリ',
        'ファイル（私たちのFinder™）、プレーヤー、システム設定、システムモニタなどは、もうGNOMEのアプリではありません。macOSのアプリを再現するために自分たちで作った、保守もしやすいアプリです。GTKではなく、誰でもアプリ作りに使えるPulsar UIKitを使っています。アプリストアも同様です。心を込めて作り、何か月も普段使いでテストして、最高の品質をお届けします。',
        'own-apps',
      ),
      item(
        'ウィジェット',
        'デスクトップと通知センターにウィジェットを配置。PulsarOS WidgetKitで自分だけのウィジェットも作れます。',
        'widgets',
      ),
      item(
        'コントロールセンターと通知センター',
        'macOSのような、そしてさらに美しい新しいコントロールセンターと通知センター。コントロールセンターの設定は、ショートカットとして上部バーに固定できます。',
        'control-center',
      ),
      item(
        '顔認証・指紋認証ログイン',
        'MacのTouch ID™やFace ID™のように、指紋や顔でログインとロック解除ができます。通常のカメラにも赤外線カメラにも対応し、より高い安全性を実現します。',
        'touch-face-id',
      ),
      item('ライブ壁紙', 'ロック画面とデスクトップで動く壁紙。とっておきの壁紙をお楽しみください。', 'live-wallpaper'),
      item(
        'Liquid Glass',
        'UI全体に広がる半透明のマテリアルデザイン。新たに2種類のLiquid Glassが加わりました。インターフェースの専門家であるコントリビューターのAngeloが制作しました。',
        'liquid-glass',
      ),
      item(
        'Isle',
        'Dynamic Island™のような、上部バーのインタラクティブな島。これまでたくさんのプラグインが必要だった機能をひとつにまとめ、大事な情報をひと目で確認できます。',
        'notch',
      ),
      item(
        'かこって検索とシェイクで発見',
        'かこって検索では、画面上のものを丸で囲んで、Googleで検索したり、Sayriに質問したり、OCRで文字をコピーしたりできます。シェイクで発見では、マウスを振るとカーソルが大きくなり、すぐに見つかります。未来を体験してください。',
        'circle-to-search',
      ),
      item(
        'PulsarOS Firewall',
        '面倒なターミナル設定との格闘は忘れて、シンプルな方法でコンピュータを守りましょう。',
        'firewall',
        'image',
      ),
      item(
        '本物のグローバルメニュー',
        '上部バーのメニューは、macOSの特徴としてよく知られているのに、ほとんど再現されていないもののひとつ。私たちは実現しました。',
        'global-menu',
      ),
      item(
        'DiskVault（ディスク暗号化）',
        'ドライブを暗号化してデータを保護。コンピュータが盗まれても、いちばん大切な中身までは奪われません。',
        'encryption',
      ),
      item(
        'Search Hub',
        'Spotlight™が恋しい方には、Search Hubがあります。アプリ、ファイル、設定を1か所から検索でき、macOSでの名前でも見つかります。',
        'spotlight',
      ),
      item(
        'FlyDrop',
        '近くのデバイスにファイルやテキストを送れます。標準搭載で、LocalSendアプリやPulsar Phoneと互換性があります。',
        'flydrop',
        'image',
      ),
      item('FlyPlay', '画面と音声を、ChromecastやAndroid TV搭載テレビに送れます。', 'flyplay'),
      item(
        'ティントとクリアのアイコン',
        '最新のトレンドを取り入れました。お使いのPulsarOSでお楽しみください。',
        'tinted-icons',
        'image',
      ),
      item(
        'セッション復元',
        '再起動や電源投入のあと、すべてのアプリ、ウインドウ、書類が自動で開き直します。中断したところからすぐに再開。ディスクへのハイバネーションにも対応しています。',
        'session-hibernation',
        'image',
      ),
      item('Sayri AIアシスタント', 'Openclawに代わる、安全で低コスト、しかも実用的な選択肢！今すぐお試しください。', 'sayri'),
      item(
        'ウインドウ管理',
        'Split View、Mission Control™風のジェスチャー、動的ワークスペースでのフルスクリーン、パワーユーザー向けの滑らかなウインドウスナップ。',
        'window-mode',
      ),
      item(
        'AppInstall',
        'あらゆる形式のパッケージ（pkg、deb、aur、GNOME拡張機能、Pulsar Store）をインストール。アプリの安全性や、あなたに最適なアプリをAIに質問できます。Pulsar UIKitで作り直しました。',
        'appinstall',
        'image',
      ),
      item(
        'Flashback Machine',
        'コンピュータをアップデートしても、もうエラーに悩まされません。どんなに困難な状況でも、正常に動く状態に戻せるFlashback Machineが登場しました。',
        'time-machine',
      ),
      item(
        'キー割り当ての変更',
        'Mac派ですか、それともLinuxやWindowsのショートカットを残したいですか？どちらでも大丈夫。すべてのショートカットをMac式とLinux式で自由に切り替えられます。',
        'keyboard-remap',
        'image',
      ),
    ],
  },

  phone: {
    aria: 'Pulsar Phone',
    logoAlt: 'Pulsar Phoneのロゴ',
    eyebrow: 'Pulsar Phone',
    title: 'スマホとPCを、ひとつに',
    body: 'Pulsar PhoneはPulsar OS向けのAndroidアプリです。ケーブルもアカウントも不要です。',
    items: [
      { title: 'PCを表示', description: 'PCの画面を、音声付きでスマホに表示します。' },
      { title: 'PCでスマホを操作', description: 'スマホの画面をデスクトップに表示し、マウスとキーボードで操作します。' },
      { title: 'フル機能のターミナル', description: '特殊キーも使える本物のシェルです。' },
      { title: 'クリップボードとFlyDrop', description: 'クリップボードを共有し、ファイル、テキスト、リンクを双方向で送れます。' },
      { title: 'リモートタッチパッド', description: 'スマホがPCのトラックパッドとキーボードになります。' },
      { title: '通知', description: 'スマホの通知をPulsar OSのデスクトップに表示します。' },
    ],
    more: 'すべての機能とダウンロード',
    moreUrl: 'https://pulsarphone.inled.es/',
    moreAria: 'pulsarphone.inled.esでPulsar Phoneの全機能を見る',
  },

  compat: {
    aria: '互換性',
    title: '互換性',
    lead: '他のシステムのアプリが、ここで動きます。',
    ecosystemAlt: 'macOS、Windows、Android、Linuxのロゴ',
    reimsAlt: 'reims vGPUのロゴ',
    windowsLogoAlt: 'Pulsar Windowsのロゴ',
    phoneLogoAlt: 'Pulsar Phoneのロゴ',
    cards: [
      {
        id: 'macos-apps',
        title: 'macOSアプリ',
        body: 'Seafariから.dmgファイルをダウンロードしてインストールし、ネイティブアプリとして実行できます。テスト段階の外部技術を使用しており、私たちのリポジトリからは配布していません。',
        demoAria: 'macOSアプリのデモ',
      },
      {
        id: 'windows',
        title: 'Windowsのアプリとシステム',
        body: '裏で本物のWindowsが動くため、エミュレーションなしで100%の互換性があります。アプリはネイティブアプリのようにアプリ一覧に表示されます。WinBoatがベースです。',
        demoAria: 'Pulsar Windowsのデモ',
      },
      {
        id: 'macos-full',
        title: '完全なmacOSシステム',
        body: 'OS VM：グラフィックアクセラレーションに対応した完全なmacOS仮想マシン。reims vGPUプロジェクト向けの私たちの画面を備えています。',
        demoAria: '完全なmacOSのデモ',
      },
      {
        id: 'phone-apps',
        title: 'スマホアプリ',
        body: 'Pulsar Phoneで、スマホのアプリをPCに表示できます。',
        imageAlt: 'スマホアプリをPCに表示しているPulsar Phone',
        link: '詳しく見る',
        linkUrl: 'https://pulsarphone.inled.es/',
      },
    ],
  },

  news: {
    aria: 'お知らせとニュース',
    title: 'お知らせとニュース',
    lead: 'Pulsar OSチームからの最新情報。',
    latest: '最新のお知らせ',
    more: 'さらに表示',
    less: '表示を減らす',
  },
  noslop: {
    aria: 'AIへの取り組み',
    title: '雑な作りはしない。AIは使う。',
    alt: 'シール: Certified。No slop, yes AI。Don’t hate。Trust the distro。',
    paragraphs: [
      '私たちは、Pulsar OSの安全性と品質に誰よりも関心を持っています。開発に参加する各自が必要に応じてAIを使い、公開する前にシステム全体を徹底的にレビューしています。',
      'レビューは人の手で行うため、小さな不具合が残ることはありますが、そのぶん安心して使えます。',
      '重要な部分は作り直しません。成熟した解決策がすでにあれば、それを使います。だからPulsar OSは、AIのおかげで最新の技術を取り入れながら、信頼できるシステムになっています。',
      '私たちにとってAIは道具です。嫌ってもいませんし、夢中でもありません。',
    ],
  },
  tech: {
    aria: '技術情報',
    title: '技術情報',
    lead: 'Pulsar OSをレビューする前に知っておきたいこと。',
    items: [
      { label: 'ベース', body: 'GNOMEベースです。Debianではバージョン48、Archではバージョン51です。' },
      { label: '自社開発', body: '搭載しているアプリの大半は自社で開発しています。他のプロジェクトも使用しており、PKGのREADMEに記載しています。', linkLabel: 'PKGのREADMEを読む' },
      { label: 'Finder', body: 'Finderは独自のファイルマネージャーで、Nautilusではありません。' },
      { label: '設定', body: '設定アプリも独自のものです。' },
      { label: 'ブラウザ', body: 'ブラウザのSeafari（現Sailor）も自社製です。' },
      { label: '「Preview」の理由', body: '2.0がPreviewなのは、まだリリース候補（RC）ではないためです。' },
    ] as Array<{ label: string; body: string; linkLabel?: string }>,
  },
  reviews: {
    aria: 'YouTubeのレビュー',
    title: 'YouTubeのレビュー',
    lead: 'Pulsar OS 2.0を試したクリエイターの声。',
    quote: 'macOSよりmacOSらしい。',
    quoteBy: 'Mattscreative（YouTube）',
    teamLabel: 'Pulsar OSチームからの返信',
    play: 'レビューを再生',
    responses: {
      sqQENxf1Xgo: 'Pulsar OS 2.0を試してレビューしてくださり、ありがとうございます。動画に映っているエラーはすべて修正済みで、修正版は近日中にリリースします。',
    } as Record<string, string>,
  },
  video: {
    aria: 'Pulsar OS 2.0の動画',
    play: 'Pulsar OS 2.0の動画を再生',
  },

  fly: {
    aria: 'FlyDropとFlyPlay',
    flydrop: {
      logoAlt: 'FlyDropのロゴ',
      title: 'FlyDrop',
      body: 'AirDrop™のように、近くのデバイスにファイルやテキストを送れます。Pulsar OSに標準搭載され、LocalSendプロトコルがベースなので、LocalSendアプリやPulsar Phoneと互換性があります。',
      demoAria: 'FlyDropのデモ動画',
      demoPlay: 'FlyDropのデモを再生',
      demoUrl: 'https://www.youtube-nocookie.com/embed/mH22wdb2IOQ?autoplay=1',
    },
    flyplay: {
      logoAlt: 'FlyPlayのロゴ',
      title: 'FlyPlay',
      body: 'AirPlay™のように、Chromecastプロトコルを使って、画面と音声をChromecastやAndroid TV搭載テレビに送れます。',
      soon: 'デモ動画は近日公開',
    },
  },

  community20: {
    aria: 'Pulsar OS 2.0の開発状況',
    eyebrow: 'Pulsar OS 2.0',
    title: '2.0の開発状況',
    subtitle:
      'コントリビューターが作業中にDiscordで共有したスクリーンショットと動画です。公開版の状態とは異なる場合があります。',
    cta: '2.inled.esでもっと見る',
    ctaUrl: 'https://2.inled.es/',
    prev: '前へ',
    next: '次へ',
    slide: '{total}枚中{n}枚目',
    by: '{name}さんが共有',
  },

  macbook: {
    aria: '古いMacBookから最新のPCまで',
    title: '古いMacBookから、新しいハイエンドPCまで',
    lead: 'Pulsar OSは、10年前の機種と現行のノートPCでテストしています。以下の数値は特定の1例によるもので、性能を保証するものではありません。',
    deviceTitle: '私たちの2014年型MacBook Air',
    deviceSpecs: 'Core i7-4650U・RAM 8GB・HD 5000グラフィックス',
    videoTitle: '2014年型MacBook Airで動作する顔認証ログイン',
    videoText: 'FaceTime HDカメラは、フリーのドライバーで顔認証ログインに使えます。',
    measuredNote: '2014年型MacBook Airでの測定値です。他の機種には当てはまりません。',
    stats: [
      { value: '2-3%', label: 'アイドル時のCPU', text: '最適化後' },
      { value: '24 s → 15-17 s', label: 'デスクトップ起動時のCPU時間', text: '以前は24秒' },
      { value: '1.4 s', label: 'スリープからの復帰', text: '以前はACPIファームウェアのループが原因で31秒' },
      { value: '1.x → 2.0', label: 'この機種でアップグレードを検証', text: '7件の問題を修正' },
      { value: 'FaceTime HD', label: '顔認証ログインに対応', text: 'フリーのドライバーで動くカメラ' },
      { value: 'Broadcom Wi-Fi', label: 'ドライバー探しは不要', text: '設定内のドライバーアシスタント' },
    ],
    flagshipTitle: '最新のノートPCでも',
    flagshipText: '同じシステムが、2画面を備えた超高解像度の最新ノートPCで、VividモードのLiquid Glassとともに動きます。',
    extras: [
      { title: '長く使える。', text: '陳腐化はありません。PCが動かなくなるまで、アップデートを受け取れます。' },
      { title: '完全無料。', text: 'ライセンスもサブスクリプションもアカウントも不要。今もこれからも無料です。' },
      { title: '端から端まで監査可能。', text: 'ISOはGitHub Actionsで生成され、その設定は誰でも確認できます。' },
    ],
  },

  brandPage: {
    metaTitle: 'ブランドアイデンティティ | Pulsar OS',
    description: 'Pulsar OSのロゴ、書体、カラーと、ダウンロードできるキット一式。',
    eyebrow: 'ブランド',
    title: 'ブランドアイデンティティ',
    lead: 'Pulsar OSの見せ方と表記方法（ロゴ、書体、アクセントカラー）と、ダウンロードできるファイル。',
    logoTitle: 'ロゴ',
    logoLightAlt: '明るい背景用のPulsar OS横型ロゴ',
    logoDarkAlt: '暗い背景用のPulsar OS横型ロゴ',
    logoNote: '2つの球体と、Open Rundeで組んだ名称で構成されます。明るい背景にはライト版、暗い背景にはダーク版を使ってください。',
    markTitle: 'シンボルと単色版',
    markColor: 'カラー',
    markBlack: '黒',
    markWhite: '白',
    markBlue: '青',
    typeTitle: '書体',
    typeRundeText: '見出し、強調、システムの時計に使用。SemiboldとBold。SIL OFLライセンス。',
    typeInterText: '本文、リスト、メニュー、ボタン、ラベルに使用。RegularとMedium。SIL OFLライセンス。',
    colorTitle: 'アクセントカラー',
    colorName: '青',
    colorSampleButton: 'プライマリボタン',
    colorSampleLink: '強調リンク',
    colorContrast: 'この青の上の白文字：コントラスト比4.7:1。',
    usageTitle: '基本的な使い方',
    spaceTitle: '余白とサイズ',
    space: [
      'ロゴの周囲には、小さい球体の直径と同じ余白を確保してください。',
      '横型ロゴの最小サイズ：画面上で高さ24px。それより小さい場合はシンボルのみを使ってください。',
      'シンボルの最小サイズ：16px。',
    ],
    dontTitle: '禁止事項',
    dont: [
      '引き伸ばす、回転させる、球体を離す。',
      '色を変える、影や縁取り、光彩を加える。',
      '名称を別の書体で組み直す。',
      '細部の多い写真の上に配置する。',
    ],
    downloadsTitle: 'ダウンロード',
    downloads: [
      '横型ロゴ（明るい背景用）',
      '横型ロゴ（暗い背景用）',
      'シンボル（カラー）',
      'シンボル（単色・黒）',
      'シンボル（単色・白）',
      'シンボル（単色・青）',
    ],
  },

  editions: {
    aria: 'エディションとダウンロード',
    title: 'インストールとダウンロード',
    subtitle: '最も力を入れているのはArch版です。安定性ならDebian版です。',
    cards: [
      {
        name: 'Arch Edition',
        headline: 'おすすめ。',
        description: '私たちが最も力を入れているエディションです。',
        badge: 'おすすめ',
        bootVariants: ['rEFInd', 'GRUB'],
      },
      {
        name: 'Debian Edition',
        headline: '最も安定。',
        description: 'より安定したベースです。',
        badge: '安定版',
        bootVariants: ['rEFInd', 'GRUB'],
      },
    ],
    bootNote: 'どちらのエディションにもrEFIndとGRUBが含まれます。インストール用ISOはrEFIndで起動します。',
    uefiTitle: 'UEFI専用',
    uefiBodyHtml:
      'Pulsar OSはBIOS搭載機向けには設計されていません。非常に古い機種ではGNOMEが動かないためです。古い機種向けには、Hyprlandをベースにした3.0をまもなく公開します。',
    installTitle: '約1分でインストール',
    installBody: 'Omarchyのように。時間はハードウェアによって異なります（仮想マシンで検証しました）。',
    installDemoAria: 'Pulsar OS 2.0のインストールデモ',
    requirementsTitle: '必要なもの',
    requirements: [
      { id: 'arch', text: '64ビット（AMD64）プロセッサ' },
      { id: 'ram', text: '4GBのRAM' },
      { id: 'disk', text: '20GBの空きディスク容量' },
      { id: 'usb', text: '8GBのUSBメモリ' },
    ],
    usbBodyHtml:
      'ISOをUSBメモリに書き込むには、Windowsでは<a class="text-secondary hover:underline" href="https://rufus.ie" target="_blank" rel="noopener">Rufus</a>を<strong>DDモード</strong>で使い、Linuxでは<strong>GNOME Disks</strong>（ディスクイメージをリストア）を使います。EtcherとVentoyは使わないでください。',
    downloadsTitle: 'Pulsar OSをダウンロードしませんか？',
    downloadsBody: '何もインストールせずに、USBメモリから起動して試せます。',
    downloadsCta: 'ダウンロードページへ',
  },

  recovery: {
    aria: 'リカバリ',
    eyebrow: 'リカバリ',
    title: 'リカバリ',
    lead: 'Pulsar OSには、macOSの復旧機能のようなリカバリ環境があります。ライブISOにも搭載され、rEFIndにはInstaller、Debug、Recoveryの項目があります。できることは以下のとおりです。',
    imageAlt: 'Pulsar OSのリカバリ',
    groups: [
      {
        title: '復元',
        items: [
          { title: 'システムスナップショット', description: 'アップデート前の状態に戻せます。Btrfsのスナップショットはアップデート前に自動で、または手動で作成され、リカバリから復元します。' },
          { title: 'Pulsar OSの再インストール', description: 'コンピュータに保存されたイメージを使います。アカウントと/homeは保持されます。' },
          { title: 'USBから復元', description: 'USBドライブ内の.squashfsイメージを検索するか、ファイルを指定できます。' },
          { title: 'インターネットリカバリ', description: '新しいシステムをダウンロードします。システム、バージョン、ミラーを選択できます。速度と残り時間を表示し、中止も可能で、SHA-256を検証します。置き換えるのはシステムだけで、/homeは保持されます。' },
          { title: 'イメージがない場合', description: 'リカバリイメージがないときは、説明ページが表示され、USBかインターネットを選べます。' },
          { title: '復元先ディスクと暗号化', description: '復元先を選び、LUKSで暗号化されたディスクはパスワードで解除します。' },
          { title: 'アプリの選択', description: '復元後に再インストールするアプリとドライバーを選べます。' },
          { title: 'Wi-Fi', description: 'Wi-Fiページやメニューバーから、非公開ネットワークを含めて接続できます。' },
        ],
      },
      {
        title: 'ツール',
        items: [
          { title: 'ディスクユーティリティ', description: 'GPartedでディスクとパーティションを管理します。' },
          { title: 'ファイルの救出', description: 'ユーザーフォルダをUSBドライブにコピーします。' },
          { title: 'システムのターミナル', description: 'インストール済みシステム内のrootターミナルです。' },
          { title: 'ターミナル', description: 'リカバリシステム自体のrootターミナルです。' },
          { title: 'ログと共有', description: 'ログを表示し、アニメーションQRコード（qrs.inled.esで読み取り）やFlyDropで共有できます。' },
          { title: 'Seafari', description: 'ヘルプを調べるためのWebブラウザです。' },
          { title: 'キーボード配列', description: '8種類の配列から選べます。再起動とシステム終了はメニューバーにあります。' },
          { title: '8言語', description: '画面は8言語に翻訳されています。' },
        ],
      },
    ],
  },

  faq: {
    badge: '疑問にお答えします。',
    title: 'よくある質問',
    subtitle: 'PulsarOS Bitten Fruitについて知っておきたいことをまとめました。',
    items: [
      {
        question: '他のMac風ディストリビューションではなく、Pulsar OSを選ぶ理由は？',
        answer:
          '現在あるMac風ディストリビューションの多くは、一人で開発されていて、第一印象は良くても実際には使い物になりません。Macアプリが動くとうたいながら、すべてAIで作られたものもあります。',
      },
      {
        question: '本物のシステムですか？AIで雑に作られたものではありませんか？',
        answer:
          '最近は、知識ゼロの人が作ったLinuxディストリビューションや、ゼロから作ったとうたうOSが急増しています。vibe coderを自称する人もいれば、デモ動画が単なるHTMLのモックアップという詐欺もあります。そうした詐欺にだまされず、PulsarOSのように自分で試して中身を確認できるフリーソフトウェアを信頼してください。',
      },
      {
        question: 'MacBookにインストールできますか？',
        answer:
          'Intelチップ搭載のMacBook（2020年より前に製造されたもの）なら、もちろんできます。Macのすべての機能が完全に動くように、全ドライバーを含む新しいバージョンを準備中です。',
      },
      {
        question: 'macOS、Windows、Androidのアプリは使えますか？',
        answer:
          'はい。裏で本物のWindowsが動くので、エミュレーションなしでWindowsアプリを実行できます。macOSアプリも、仮想マシンなしでネイティブアプリのように実行でき、完全なmacOSシステムを動かすこともできます。さらに、スマホのAndroidアプリもPCで使えます。',
      },
      {
        question: 'アプリストアはありますか？',
        answer:
          'はい。AppInstallが私たちのアプリストアで、コードを触らずに、さまざまな形式のアプリをインストールできます。Pulsar Storeも同梱しており、Pulsar OSを愛する人たちが開発し、AIがレビューしたアプリをインストールできます。',
      },
    ],
    talkTitle: 'コミュニティに参加して話す',
    talkBodyHtml:
      'インストールでつまずいた？提案がある？ちょっと挨拶したい？<strong class="text-on-surface-default">私たちのコミュニティは親切で、毎日誰かがいます</strong>。どんな疑問にも、誰かがお答えします。',
    discordDesc: 'いちばん賑やかな場所',
    telegramDesc: 'ちょっとした質問とニュース。',
    githubDesc: '作り方をのぞいてみましょう。',
    auditBefore: '自分で確かめたいですか？',
    auditLink: 'コードを監査する',
    auditAfter: 'すべての行を公開しています。',
  },

  community: {
    aria: 'Pulsar OSを支える人たち',
    title: '開発を支える人たち',
    bodyHtml:
      'どんな形でもPulsar OSに貢献すれば、その功績は称えられます。成長中のチームに参加しませんか！<br />エリート主義も、政治や思想も、嫌な雰囲気もない、助け合うフレンドリーなコミュニティです。',
    order: '（参加順）',
  },

  resources: {
    title: '便利なリンク',
    subtitle: 'よく使うリンクを、ここにまとめました',
    open: '開く',
    items: [
      { title: 'Pulsar Store', description: 'PulsarOSコミュニティが作り、AIがレビューしたアプリをインストールできます。' },
      { title: 'ヘルプとドキュメント', description: 'インストール、ハードウェア、貢献方法などのガイド。' },
      { title: 'ブランドアイデンティティ', description: 'Pulsar OSのロゴ、書体、カラーと、ダウンロードできるファイル。' },
    ],
  },

  footer: {
    aria: 'フッターのナビゲーション',
    editionLabel: 'Bitten Fruit Edition',
    columns: [
      { title: 'PulsarOSを知る', links: ['2.0の新機能', '互換性', 'Pulsar Phone', 'エディション', 'リカバリ'] },
      { title: 'ダウンロード', links: ['Bitten Fruit ISOをダウンロード', 'リリースノート'] },
      { title: 'コミュニティ', links: ['Discord', 'Telegram', 'Reddit', 'YouTube'] },
      { title: 'ヘルプとソース', links: ['ヘルプとドキュメント', '不具合を報告', 'RSSフィード', 'GitHubリポジトリ'] },
    ],
    brandLink: 'ブランドアイデンティティ',
    footnotes: [
      '1. Pulsar OSは独立したオープンソースプロジェクトであり、Apple Inc.との提携、後援、推奨はありません。',
      '2. ™ Apple、macOS、Mac、iCloud、Finder、QuickTime Player、Spotlight、Time Machine、Mission Control、Touch ID、Face ID、Dynamic Island、AirDrop、AirPlayは、米国その他の国と地域で登録されたApple Inc.の商標です。Pulsar OSの各機能がmacOSのどの機能に対応するかを示す目的でのみ記載しています。Pulsar OSの機能名は独自のものです。',
      '3. Chromecast、Android TV、Google DriveはGoogle LLCの商標、Windows、OneDrive、MicrosoftはMicrosoft Corporationの商標です。その他の名称および商標は、それぞれの所有者に帰属します。',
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
    text: 'ご注意：2.0を準備中です。このサイトには古い動画が含まれるため、まもなく更新します',
    link: 'Discordに参加して最新情報を受け取る →',
  },

  popup: {
    close: 'ポップアップを閉じる',
    comingSoon: '近日公開',
    body: 'Pulsar OS史上最大の変化。私たちのようなことは誰もしていません。どのディストリビューションも成し遂げていないことです。ご期待ください！',
    discord: 'Discordに参加',
    progress: '開発状況を見る',
  },

  floating: {
    aria: 'クイック操作',
    brand: 'PulsarOS Bittenfruit',
    scrollTop: '上へ戻る',
    scrollAria: 'ページの先頭へ戻る',
  },

  lightbox: {
    maximize: '{name}を拡大表示',
    close: '動画を閉じる',
    seek: '再生位置',
    play: '再生',
    pause: '一時停止',
  },
};
