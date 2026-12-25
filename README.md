# 三国谋定天下 · 配将攻略手册

[在线阅读攻略手册](https://ruiyayangame.github.io/sanmou-guide/) · 左侧选择报告，右侧阅读正文。手机上点「目录」切换。

## S19 · 决水下邳（启用赛季特性）

| 武将 | 阵容寻优 | PVP 测试 |
| --- | --- | --- |
| 吕玲绮 | [九套配法与战法拆解](https://ruiyayangame.github.io/sanmou-guide/#lvlingqi) | [最佳钩行阵对阵 25 队](https://ruiyayangame.github.io/sanmou-guide/#lvlingqi-pvp) |
| 群张辽 | [全空间阵容寻优](https://ruiyayangame.github.io/sanmou-guide/#zhangliao) | [六阵对抗分析](https://ruiyayangame.github.io/sanmou-guide/#zhangliao-pvp) |

## 常规环境（无赛季特性）

| 武将 | 版本 | 阵容寻优 | PVP 测试 |
| --- | --- | --- | --- |
| 群张辽 | v5.6.0 | [全空间阵容寻优](https://ruiyayangame.github.io/sanmou-guide/#base-zhangliao) | [六阵对抗分析](https://ruiyayangame.github.io/sanmou-guide/#base-zhangliao-pvp) |

常规版使用 16 支常驻队等权评估，不加载赛季模组。S19 版按 9 支赛季队占 70%、16 支常驻队占 30% 评估。两组成绩各自排名。模拟结果仅供交流参考，禁止商用。

[下载仓库 ZIP](https://github.com/ruiyayangame/sanmou-guide/archive/refs/heads/main.zip) 后解压，用浏览器打开根目录的 `index.html`，也可以直接打开 `Sanmou/S19/` 中的单篇报告。保留目录结构和文件原名，即可离线跳转、筛选对手和导出 CSV。

## 以后如何收录

网页目录只读取 [catalog.js](catalog.js)，无需改首页布局或运行构建工具。目录顺序按分卷及报告的书写顺序，首篇为默认页。支持同一武将的不同版本或单篇报告。

1. 将独立 HTML 放入对应的资料目录，例如 `Sanmou/S20/`。没有赛季归属的资料可放在 `Sanmou/Base/`。同组互跳文件尽量放在一起。
2. 在清单中选分卷。新赛季复制赛季分卷，填写新 ID、名称和环境。无赛季特性报告统一追加到 `base` 分卷，即使采用某赛季的武将池。路径只表示存放位置。
3. 每篇填写稳定的英文小写 ID、武将、标题、版本和相对路径。新版本使用新 ID 和新文件名，保留旧链接。示意条目如下。

```js
{id: "base-hero-opt-v570", hero: "武将名", title: "阵容寻优", version: "5.7.0", path: "Sanmou/Base/hero-opt-v570.html"}
```

发布前用 Node.js 22 或更高版本执行 `node check-catalog.mjs`，检查重复 ID、漏收文件和站内链接。发布后用 `https://ruiyayangame.github.io/sanmou-guide/#报告ID` 分享指定报告。上方表格是 GitHub 仓库的手动快捷入口。
