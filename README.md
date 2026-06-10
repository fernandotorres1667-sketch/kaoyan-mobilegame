# 考研修炼 RPG

一个使用 React Native + Expo + TypeScript 开发的“考研学习游戏化成长 App”MVP。数据全部保存在本地 SQLite，暂时不需要后端。现在这版只支持数二英二，专业课是复旦875的同考，后面可能会更新，release里有初版安装包，欢饮各位大佬批评指正

## 如何安装依赖

```bash
npm install
```

安装后 npm 可能会显示 `deprecated` 或 `audit` 提示，这是 Expo SDK 51 依赖链里的上游提示，不代表安装失败。不要直接执行 `npm audit fix --force`；它会尝试把 Expo / React Native 升到不兼容的大版本，导致依赖树混乱。

## 如何运行

```bash
npm run start
```

然后用 Expo Go 扫码，或在终端中选择 Android / iOS / Web 运行。

真机使用 Expo Go 时，推荐手机和电脑在同一 Wi-Fi 下运行：

```bash
npm run start:lan
```

如果公司网络、热点或防火墙导致手机连不上电脑，改用：

```bash
npm run start:tunnel
```

也可以在浏览器里预览：

```bash
npm run web
```

当前项目已安装 Web 必需的 `react-native-web` 和 `@expo/metro-runtime`。

## 如何打包 Android APK

本机没有 Android SDK 时，推荐使用 EAS 云端构建：

```bash
npx --yes eas-cli@20.1.0 login
npm run build:android:apk
```

构建完成后，EAS 会给出 APK 下载链接。下载到手机后即可安装。

## 项目结构

```text
App.tsx                 应用入口和底部导航
src/components          通用卡片、进度条、页面容器、数值块
src/db                  SQLite schema、种子数据、数据访问和游戏规则
src/screens             首页、每日任务、主线、Boss、角色、战报页面
src/store               Zustand 状态管理和页面动作
src/types               业务类型定义
src/utils               日期、等级、主题工具
```

## 已实现核心能力

- 首页 Dashboard：等级、XP、金币、连续签到、今日战力、任务进度、主线进度、鼓励语。
- 签到系统：每日一次，含连续签到递增奖励和 7 天礼包。
- 每日任务：默认 7 个任务，完成后发放 XP / 金币，禁止重复领取。
- 主线任务：数学二和 875 长期任务，可按科目筛选并推进进度。
- Boss 系统：专题 Boss 血量、伤害、击败奖励和称号反馈。
- Boss 挑战券：本周日常全清或完成月度整套真题获得挑战券，消耗 1 张对 Boss 造成 10 点伤害。
- 主线刷题：主线按题量推进，支持 +1 / +5 / +10，每题获得 1 XP / 1 金币。
- 番茄钟挂机：选择科目开始计时，每分钟获得 1 XP / 1 金币，结束时自动结算。
- 现实奖励商店：用金币兑换奶茶卷、电影卷、请假条等真实奖励。
- 等级系统：按累计 XP 自动升级，并弹出升级提示。
- 成就系统：签到、日常、Boss、章节进度等成就解锁提示。
- 今日战报：根据任务和奖励自动生成每日学习记录。
- SQLite 持久化：集中封装在 `src/db/database.ts`，页面不直接写 SQL。

## 后续可扩展功能

- 金币商店：兑换休息券、皮肤、番茄钟道具、周末冲刺礼包。
- Boss 技能树：不同题型造成不同伤害，支持弱点和连击。
- 主线章节详情：每章拆分知识点、题单、错题和真题关卡。
- 数据备份：本地导出、iCloud/Google Drive 同步或后端账户体系。
- 复习提醒：根据错题和遗忘曲线生成每日复习副本。
