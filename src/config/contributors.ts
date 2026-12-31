import type { Locale } from '../i18n/config.ts';
export interface Contributor {
  name: string;
  role: string;
  roleI18n?: Partial<Record<Locale, string>>;
  avatar: string;
  discord: string;
  discordUser: string;
  /** Optional: some contributors have no GitHub account and get no icon. */
  github?: string;
}

export const CONTRIBUTORS: Contributor[] = [
  {
    name: "JaimeGH",
    role: "Main Developer and Founder",
    roleI18n: { ja: "メイン開発者・創設者" },
    avatar: "https://avatars.githubusercontent.com/u/200265524?v=4",
    discord: "https://discord.com/users/1383822429851222150",
    discordUser: "jaimegh_es",
    github: "https://github.com/jaimegh-es",
  },
  {
    name: "Victor Jesús Rosario Vásquez (a.k.a. Victor1890)",
    role: "App Dev, UI & Web Expert",
    roleI18n: { ja: "アプリ開発・UI・Webのエキスパート" },
    avatar: "/assets/people/victor1890.png",
    discord: "https://discord.com/users/1111731625663926382",
    discordUser: "vitico1890",
    github: "https://github.com/Victor1890",
  },
  {
    name: "Gautamvir Singh (a.k.a. hhh)",
    role: "Expert Desktop Dev & Media Team",
    roleI18n: { ja: "デスクトップ開発エキスパート・メディアチーム" },
    avatar: "/assets/people/hhh.png",
    discord: "https://discord.com/users/1237308179566690345",
    discordUser: "hhh092470",
    github: "https://github.com/ggg610523-lab",
  },
  {
    name: "Angelo Mario Pavia",
    role: "Expert UI Dev",
    roleI18n: { ja: "UI開発エキスパート" },
    avatar: "https://avatars.githubusercontent.com/u/332994032?v=4",
    discord: "https://discord.com/users/1387653470928240801",
    discordUser: "Agnell0_",
    github: "https://github.com/Agnell02010",
  },
];
