// 每个分卷对应一种测试环境。列表顺序就是目录顺序，首篇为默认阅读页。
// id 用作永久链接，发布后不要更改。path 以仓库根目录为起点。
const catalog = [
  {
    id: "s19", name: "S19 · 决水下邳", environment: "赛季特性",
    reports: [
      {id: "lvlingqi", hero: "吕玲绮", title: "阵容寻优与战法拆解", version: "5.6.0", path: "Sanmou/S19/s19-lvlingqi-full-opt-v5.6.0-s19.html"},
      {id: "lvlingqi-pvp", hero: "吕玲绮", title: "最佳阵容 PVP 测试", version: "5.6.0", path: "Sanmou/S19/s19-lvlingqi-pvp-v5.6.0-s19.html"},
      {id: "zhangliao", hero: "群张辽", title: "全空间阵容寻优", version: "5.6.0", path: "Sanmou/S19/s19-zhangliao-full-opt-v5.6.0-s19.html"},
      {id: "zhangliao-pvp", hero: "群张辽", title: "六阵 PVP 对抗分析", version: "5.6.0", path: "Sanmou/S19/s19-zhangliao-pvp6-v5.6.0-s19.html"}
    ]
  },
  {
    id: "base", name: "常规环境", environment: "无赛季特性",
    reports: [
      {id: "base-zhangliao", hero: "群张辽", title: "全空间阵容寻优", version: "5.6.0", path: "Sanmou/S19/s19-zhangliao-full-opt-v5.6.0-base.html"},
      {id: "base-zhangliao-pvp", hero: "群张辽", title: "六阵 PVP 对抗分析", version: "5.6.0", path: "Sanmou/S19/s19-zhangliao-pvp6-v5.6.0-base.html"}
    ]
  }
];
