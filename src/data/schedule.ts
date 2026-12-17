export type ScheduleItem = {
  name: string;
  date: string;
  dateObj: Date;
  status: "finished" | "upcoming";
  joinUrl: string | null;
  edition?: number;
};

export const schedule2026: ScheduleItem[] = [
  {
    name: "バーチャル鞆の浦弁天島花火大会",
    date: "2026年5月30日(土)",
    dateObj: new Date("2026-05-30"),
    status: "finished",
    joinUrl: null,
  },
  {
    name: "バーチャル呉花火大会",
    date: "2026年7月18日(土)",
    dateObj: new Date("2026-07-18"),
    status: "finished",
    joinUrl: null,
    edition: 5,
  },
  {
    name: "バーチャル広島花火大会",
    date: "2026年7月25日(土)",
    dateObj: new Date("2026-07-25"),
    status: "finished",
    joinUrl: null,
  },
  {
    name: "バーチャルあしだ川花火大会",
    date: "2026年8月15日(土)",
    dateObj: new Date("2026-08-15"),
    status: "finished",
    joinUrl: null,
  },
  {
    // 都市バース（hiroshima-metaverse リポジトリ）の呉市で開催。cluster ではなくブラウザで参加する。
    name: "バーチャル呉花火大会（都市バース）",
    date: "2026年12月19日(土) 21:00〜21:30・ブラウザで参加（アプリ不要）",
    dateObj: new Date("2026-12-19"),
    status: "upcoming",
    joinUrl: "https://toshi-verse.com/kure/",
  },
];
