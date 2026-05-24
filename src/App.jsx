import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Box,
  Crosshair,
  ExternalLink,
  Gauge,
  Info,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from "lucide-react";

const proPlayers = [
  {
    name: "Verhulst",
    team: "TSM",
    category: "pro",
    categoryLabel: "职业验证",
    look: "4",
    ads: "3",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "Battle Beaver PS5",
    updated: "2024-09-06",
    source: "https://liquipedia.net/apexlegends/Verhulst",
    sourceLabel: "资料来源",
    extra: "Controller",
    fit: "适合已经有手柄基础、想抄职业主流跟枪手感的玩家。",
    risk: "无死区对摇杆漂移更敏感，新手可能会觉得镜头太冲。",
    tags: ["职业主流", "4-3 线性", "跟枪"],
  },
  {
    name: "Effect",
    team: "Aurora Gaming",
    category: "pro",
    categoryLabel: "职业验证",
    look: "4",
    ads: "3",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "Sony DualSense Edge",
    updated: "2023-07-12",
    source: "https://liquipedia.net/apexlegends/Effect",
    sourceLabel: "资料来源",
    extra: "Controller",
    fit: "适合想要低延迟、直接输入、快速拉枪的进阶玩家。",
    risk: "需要稳定摇杆控制，手抖或漂移明显时建议先加小死区。",
    tags: ["职业主流", "DualSense", "无死区"],
  },
  {
    name: "Knoqd",
    team: "Geekay Esports",
    category: "pro",
    categoryLabel: "职业验证",
    look: "4",
    ads: "3",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "Battle Beaver PS4",
    updated: "2024-02-13",
    source: "https://liquipedia.net/apexlegends/Knoqd",
    sourceLabel: "资料来源",
    extra: "Controller",
    fit: "适合想保持职业圈标准 4-3 线性节奏的玩家。",
    risk: "和多数职业档案差异不大，主要用于建立基准。",
    tags: ["基准档案", "4-3 线性", "PS4 手柄"],
  },
  {
    name: "Koyful",
    team: "Shopify Rebellion",
    category: "pro",
    categoryLabel: "职业验证",
    look: "4",
    ads: "3",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "Battle Beaver PS4",
    updated: "2024-02-22",
    source: "https://liquipedia.net/apexlegends/Koyful",
    sourceLabel: "资料来源",
    extra: "Controller",
    fit: "适合中近距离跟枪和身法节奏都想保持快反应的玩家。",
    risk: "对微调要求高，不建议完全照抄后立刻打排位。",
    tags: ["职业主流", "快节奏", "近战"],
  },
  {
    name: "Genburten",
    team: "Team Falcons",
    category: "pro",
    categoryLabel: "职业验证",
    look: "ALC",
    ads: "130 / 130",
    curve: "ALC",
    deadzone: "0%",
    moveDeadzone: "Custom",
    controller: "Sony DualShock 4",
    updated: "2025-05-26",
    source: "https://www.esports.net/wiki/guides/genburten-apex-settings/",
    sourceLabel: "资料来源",
    extra: "Yaw/Pitch 500, Curve 0",
    fit: "适合愿意研究 ALC、追求高上限和极强转向速度的玩家。",
    risk: "上手门槛很高，不建议刚转手柄直接使用。",
    tags: ["ALC", "高上限", "进阶"],
  },
  {
    name: "usus",
    team: "主播在用",
    category: "streamer",
    categoryLabel: "主播在用",
    look: "4",
    ads: "3",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "彩虹 3",
    updated: "2026-05-23",
    source: "#videos",
    sourceLabel: "主播档案",
    extra: "主播个人设置，仅作参考",
    fit: "适合想了解主播手感思路的玩家，正式练习建议优先从主流模板开始。",
    risk: "主播设置会随版本、手柄和个人习惯变化，不建议直接当作大众推荐。",
    tags: ["主播在用", "彩虹 3", "个人参考"],
  },
  {
    name: "4-3 线性无死区",
    team: "国内主流模板",
    category: "template",
    categoryLabel: "主流模板",
    look: "4",
    ads: "3",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "彩虹 3 / G7 Pro / 常见国产手柄",
    updated: "2026-05-24",
    source: "#keybinds",
    sourceLabel: "模板说明",
    extra: "国内外通用起点",
    fit: "适合大多数 Apex 手柄玩家作为第一套认真练习的参数。",
    risk: "如果摇杆漂移或手部控制不稳，先改小死区再练。",
    tags: ["最推荐起点", "跟枪", "职业同系"],
  },
  {
    name: "4-3 经典小死区",
    team: "新手稳枪模板",
    category: "template",
    categoryLabel: "主流模板",
    look: "4",
    ads: "3",
    curve: "Classic",
    deadzone: "Small",
    moveDeadzone: "Small",
    controller: "Xbox / DualSense / 入门国产手柄",
    updated: "2026-05-24",
    source: "#keybinds",
    sourceLabel: "模板说明",
    extra: "更稳，更容易控枪",
    fit: "适合刚转手柄、还不适应线性响应和无死区的玩家。",
    risk: "响应会更黏，近距离极限跟枪不如线性直接。",
    tags: ["新手", "稳枪", "容错高"],
  },
  {
    name: "4-2 线性无死区",
    team: "近战稳定模板",
    category: "template",
    categoryLabel: "主流模板",
    look: "4",
    ads: "2",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "高回报率国产手柄",
    updated: "2026-05-24",
    source: "#keybinds",
    sourceLabel: "模板说明",
    extra: "降低开镜，保留线性",
    fit: "适合经常打喷子、腰射切 ADS、需要近战更稳的玩家。",
    risk: "远距离开镜拉枪会慢一点，需要更多预瞄。",
    tags: ["近战", "低 ADS", "线性"],
  },
  {
    name: "4-1 线性无死区",
    team: "低 ADS 近战模板",
    category: "template",
    categoryLabel: "主流模板",
    look: "4",
    ads: "1",
    curve: "Linear",
    deadzone: "None",
    moveDeadzone: "Small",
    controller: "彩虹 3 / 墨将系 / 多背键手柄",
    updated: "2026-05-24",
    source: "#keybinds",
    sourceLabel: "模板说明",
    extra: "低 ADS，强化近战稳定性",
    fit: "适合想降低开镜灵敏度、让近距离 ADS 更稳的玩家。",
    risk: "远距离快速修正会更慢，需要更多预瞄，不建议直接照搬到所有场景。",
    tags: ["低 ADS", "近战", "线性"],
  },
  {
    name: "ALC 稳枪模板",
    team: "进阶调参模板",
    category: "template",
    categoryLabel: "主流模板",
    look: "ALC",
    ads: "110 / 110",
    curve: "ALC",
    deadzone: "1%",
    moveDeadzone: "Small",
    controller: "TMR / 霍尔摇杆手柄",
    updated: "2026-05-24",
    source: "#tools",
    sourceLabel: "模板说明",
    extra: "Yaw/Pitch 420，Curve 2",
    fit: "适合想通过 ALC 微调中距离压枪和微瞄手感的玩家。",
    risk: "需要反复进训练场调试，不建议频繁换数值。",
    tags: ["ALC", "稳枪", "中距离"],
  },
  {
    name: "ALC 高速模板",
    team: "高上限调参模板",
    category: "template",
    categoryLabel: "主流模板",
    look: "ALC",
    ads: "130 / 130",
    curve: "ALC",
    deadzone: "0%",
    moveDeadzone: "Custom",
    controller: "旗舰高回报率手柄",
    updated: "2026-05-24",
    source: "#tools",
    sourceLabel: "模板说明",
    extra: "Yaw/Pitch 500，Curve 0",
    fit: "适合已经熟悉手柄并想追求极限拉枪速度的玩家。",
    risk: "手感非常激进，漂移、手抖、低帧率都会放大问题。",
    tags: ["ALC", "高速度", "高门槛"],
  },
];

const tutorialVideos = [
  {
    title: "APEX最卷转手柄教程01：设置、键位、灵敏度",
    owner: "老葛你又在打电动",
    views: "71.0万播放",
    tag: "入门设置",
    url: "https://www.bilibili.com/video/BV1MK421t7A7/",
    image: "/assets/video-apex-controller-setup.jpg",
  },
  {
    title: "【手柄FPS】全B站最细手柄射击游戏教学！",
    owner: "猪花花PigHH",
    views: "55.6万播放",
    tag: "FPS 基础",
    url: "https://www.bilibili.com/video/BV1dr4y1K7Mk/",
    image: "/assets/video-fps-controller-guide.jpg",
  },
  {
    title: "【手柄压枪教学】手柄压枪小技巧",
    owner: "JieXxxOne",
    views: "15.5万播放",
    tag: "压枪练习",
    url: "https://www.bilibili.com/video/BV1Ts4y1e7zK/",
    image: "/assets/video-recoil-control.jpg",
  },
  {
    title: "APEX手柄4-3设置为何成为主流",
    owner: "wifi饼哥",
    views: "9.1万播放",
    tag: "4-3 线性",
    url: "https://www.bilibili.com/video/BV1qV4113725/",
    image: "/assets/video-43-linear.jpg",
  },
];

const controllerTools = [
  {
    name: "ControllerMeta",
    eyebrow: "Gamepad 8K Diagnostic",
    url: "https://www.controllermeta.com/",
    Icon: Gauge,
    desc: "测试手柄输入、摇杆轨迹、按键响应与轮询率表现，适合检查新手柄、延迟和漂移趋势。",
    metrics: ["输入诊断", "轮询率", "摇杆轨迹", "按键响应"],
    browser: "Chrome / Edge 推荐",
    warning: "只做检测诊断，不修改手柄固件或校准数据。",
  },
  {
    name: "DualShock Tools",
    eyebrow: "DualShock Calibration GUI",
    url: "https://dualshock-tools.github.io/",
    Icon: Wrench,
    desc: "面向 DS4、DualSense、DualSense Edge 和 VR2 手柄，可读取信息、测试并进行摇杆校准。",
    metrics: ["DS4 / DS5", "WebHID", "摇杆校准", "控制器信息"],
    browser: "PC / Mac Chrome 或 Edge",
    warning: "校准会影响手柄数据；保存永久更改前请仔细阅读页面提示。",
  },
];

const gear = [
  {
    name: "八位堂 Ultimate 2C",
    maker: "8BitDo",
    tier: "性价比优先",
    logo: "8B",
    productUrl: "https://www.8bitdo.cn/ultimate-2c-black-myth-wukong/",
    driverUrl: "https://support.8bitdo.com/",
    softwareUrl: "https://app.8bitdo.com/",
    desc: "低价、1000Hz、霍尔摇杆/扳机，适合先转手柄练 Apex，入门性价比很强。",
    tags: ["1000Hz", "霍尔摇杆", "入门性价比"],
  },
  {
    name: "飞智冰原狼 3",
    maker: "Flydigi",
    tier: "性价比优先",
    logo: "FD",
    productUrl: "https://flydigi.net/products/flydigi-direwolf-3-wireless-controller-for-windows-pc-na-tv-android-laptop",
    driverUrl: "https://help.flydigi.com/docs/san-shen-du-zi-ding-yi-fei-zhi-kong-jian-zhan",
    softwareUrl: "https://apps.microsoft.com/detail/9NB9DQG1BN6P?hl=en-us&gl=CN&ocid=pdpshare",
    desc: "低价位给到 1000Hz、霍尔扳机、两背键，PC 优先 2.4G 或有线，练手很划算。",
    tags: ["1000Hz", "两背键", "PC 友好"],
  },
  {
    name: "盖世小鸡超新星",
    maker: "GameSir",
    tier: "性价比优先",
    logo: "GS",
    productUrl: "https://gamesirusa.com/gamesir-super-nova/",
    driverUrl: "https://gamesir.com/pages/software-detail",
    softwareUrl: "https://gamesir.com/pages/gamesir-connect-software",
    desc: "中低价位功能完整，充电底座、霍尔摇杆、1000Hz，综合体验比较均衡。",
    tags: ["霍尔摇杆", "充电底座", "GameSir Connect"],
  },
  {
    name: "墨将彩虹 2 Pro",
    maker: "BIGBIG WON",
    tier: "性价比优先",
    logo: "BW",
    productUrl: "https://shop.bigbigwon.com/products/bigbig-won-rainbow-2-pro-rgb-elite-controller",
    driverUrl: "https://www.bigbigwon.cn/support/controller/rainbow-2-pro-app/",
    softwareUrl: "https://www.bigbigwon.cn/support/controller/rainbow-2-pro-upgrade/",
    desc: "4 拓展键、细调能力强，Apex 玩家常见选择；固件升级建议严格按官方流程走。",
    tags: ["4 拓展键", "细调能力强", "Apex 常见"],
  },
  {
    name: "致动终极传奇",
    maker: "Z-DYNAMIC",
    tier: "性能旗舰",
    logo: "ZD",
    productUrl: "https://www.zd2015.com/",
    driverUrl: "https://www.zd2015.com/qudong",
    softwareUrl: "https://www.zd2015.com/page102",
    desc: "国产高性能旗舰手柄，主打模块化摇杆、双切扳机、多个拓展按键和高回报率。",
    tags: ["模块化摇杆", "双切扳机", "高回报率"],
  },
  {
    name: "盖世小鸡 G7 Pro 8K",
    maker: "GameSir",
    tier: "性能旗舰",
    logo: "8K",
    productUrl: "https://gamesirusa.com/gamesir-g7-pro-8k/",
    driverUrl: "https://gamesir.com/pages/software-detail",
    softwareUrl: "https://gamesir.com/pages/gamesir-connect-software",
    desc: "TMR 摇杆、8K 回报率、机械/光学按键，适合参数党和追求极限响应的玩家。",
    tags: ["8K 回报率", "TMR 摇杆", "参数党"],
  },
  {
    name: "北通鲲鹏 70",
    maker: "BEITONG",
    tier: "性能旗舰",
    logo: "BT",
    productUrl: "https://www.beitongfun.com/",
    driverUrl: "https://www.beitongfun.com/",
    softwareUrl: "https://apps.apple.com/cn/app/%E5%8C%97%E9%80%9A%E6%B8%B8%E6%88%8F%E5%8E%85/id1479667328",
    desc: "电容摇杆、AI 自适应扳机、星闪高回报，国产全能旗舰路线，适合想要多功能体验的玩家。",
    tags: ["电容摇杆", "AI 扳机", "全能旗舰"],
  },
  {
    name: "动感指尖天剑 Plus",
    maker: "LeadJoy",
    tier: "性能旗舰",
    logo: "LJ",
    productUrl: "https://www.leadjoy.top/product/game-controller/xeno-plus/",
    driverUrl: "https://www.leadjoy.top/appdownload/",
    softwareUrl: "https://apps.apple.com/cn/app/%E5%8A%A8%E6%84%9F%E6%8C%87%E5%B0%96/id6751181401",
    desc: "最新国产 FPS 向手柄之一，主打 TMR 摇杆、AI 统一摇杆曲线、四背键和双切扳机。",
    tags: ["TMR 摇杆", "四背键", "双切扳机"],
  },
];

const gearFilters = [
  { value: "all", label: "全部手柄", hint: "完整查看" },
  { value: "value", label: "性价比", hint: "入门优先" },
  { value: "flagship", label: "性能旗舰", hint: "响应优先" },
  { value: "highRate", label: "高回报率", hint: "1000Hz / 8K" },
  { value: "stick", label: "摇杆升级", hint: "霍尔 / TMR / 电容" },
  { value: "buttons", label: "背键/拓展", hint: "多按键" },
];

const keybindPresets = [
  {
    name: "无背键入门",
    device: "Xbox / DualSense / 普通手柄",
    level: "先适应手柄",
    Icon: Box,
    fit: "适合还没有背键、刚转手柄的玩家；优先减少改键成本，先把移动、跟枪和滑铲节奏练稳。",
    idea: "跳跃保留默认，蹲下放到右摇杆按下，尽量做到滑铲时右手不离开摇杆。",
    binds: [
      ["跳跃", "A / X"],
      ["蹲下/滑铲", "右摇杆按下"],
      ["互动/换弹", "X / □"],
      ["战术技能", "LB / L1"],
      ["终极技能", "LB+RB / L1+R1"],
      ["近战", "B / ○"],
    ],
    tags: ["低门槛", "少改动", "新手"],
  },
  {
    name: "双背键进阶",
    device: "飞智冰原狼 3 / 双背键手柄",
    level: "练身法优先",
    Icon: Crosshair,
    fit: "适合已经能稳定跟枪，想把跳跃和滑铲交给背键的玩家；这是从普通手柄过渡到竞技手柄最舒服的方案。",
    idea: "左背键跳跃，右背键蹲下/滑铲，让双手拇指尽量一直留在摇杆上。",
    binds: [
      ["左背键", "跳跃"],
      ["右背键", "蹲下/滑铲"],
      ["互动/换弹", "X / □"],
      ["切武器", "Y / △"],
      ["标记", "RB / R1"],
      ["近战", "右摇杆按下"],
    ],
    tags: ["双背键", "滑铲跳", "进阶"],
  },
  {
    name: "四背键 Apex 常用",
    device: "彩虹 3 / 彩虹 2 Pro / G7 Pro",
    level: "国内玩家推荐",
    Icon: Zap,
    fit: "适合多数国产多背键手柄，也是最值得优先尝试的 Apex 键位方案；兼顾身法、换弹、收枪和近战。",
    idea: "上背键负责跳蹲，下背键负责互动和切武器，把高频动作从正面按键转移出去。",
    binds: [
      ["左上背键", "跳跃"],
      ["右上背键", "蹲下/滑铲"],
      ["左下背键", "互动/换弹"],
      ["右下背键", "切武器/收枪"],
      ["战术技能", "LB / L1"],
      ["标记", "RB / R1"],
    ],
    tags: ["四背键", "彩虹 3", "最推荐"],
  },
  {
    name: "竞技极简",
    device: "旗舰高回报率手柄",
    level: "稳定性优先",
    Icon: ShieldCheck,
    fit: "适合不想改太复杂、追求长期稳定肌肉记忆的玩家；只迁移最影响操作连续性的动作。",
    idea: "背键只放跳跃、蹲下、互动，避免把所有动作都塞到背键导致误触和学习成本过高。",
    binds: [
      ["左背键", "跳跃"],
      ["右背键", "蹲下/滑铲"],
      ["第三背键", "互动/换弹"],
      ["第四背键", "可空置或近战"],
      ["切武器", "Y / △"],
      ["战术技能", "LB / L1"],
    ],
    tags: ["少误触", "长期练习", "稳定"],
  },
];

const comboPresets = [
  {
    name: "入门稳枪路线",
    level: "新手优先",
    Icon: Box,
    config: "4-3 经典小死区",
    keybind: "无背键入门",
    controller: "Xbox / DualSense / 入门国产手柄",
    desc: "刚转手柄先别追求极限灵敏度，用更稳的曲线和少改动键位把跟枪、滑铲、换弹节奏练顺。",
    steps: ["先进训练场确认无漂移", "练 4-3 经典 3 天", "稳定后再尝试线性"],
    tags: ["最稳", "低门槛", "不挑手柄"],
  },
  {
    name: "进阶跟枪路线",
    level: "主流上分",
    Icon: Crosshair,
    config: "4-3 线性无死区",
    keybind: "双背键进阶",
    controller: "双背键 / 1000Hz 手柄",
    desc: "适合已经能稳定压枪的玩家，把跳跃和滑铲放到背键，保留职业主流线性手感。",
    steps: ["先检测摇杆漂移", "背键绑定跳蹲", "排位前固定一套不要频繁换"],
    tags: ["跟枪", "双背键", "主流"],
  },
  {
    name: "彩虹 3 近战路线",
    level: "国内玩家",
    Icon: Zap,
    config: "4-1 线性无死区",
    keybind: "四背键 Apex 常用",
    controller: "彩虹 3 / 墨将系多背键手柄",
    desc: "适合想用国产多背键手柄打近战的玩家，低 ADS 配四背键，重点强化近距离 ADS 稳定性。",
    steps: ["先确认回报率稳定", "四背键放跳蹲换弹切枪", "远距离多靠预瞄"],
    tags: ["彩虹 3", "低 ADS", "近战"],
  },
  {
    name: "ALC 进阶路线",
    level: "高上限",
    Icon: ShieldCheck,
    config: "ALC 稳枪模板",
    keybind: "竞技极简",
    controller: "TMR / 霍尔 / 旗舰高回报率手柄",
    desc: "适合愿意调参的玩家，用 ALC 微调中距离压枪，同时保持键位简单，降低误触和学习成本。",
    steps: ["只改一组 ALC 参数", "每次训练记录手感", "不要一天内频繁换模板"],
    tags: ["ALC", "稳枪", "长期练习"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

function formatSetting(value) {
  const dictionary = {
    Linear: "线性",
    ALC: "高级视角控制（ALC）",
    Classic: "经典",
    None: "无",
    Small: "小",
    Large: "大",
    Custom: "自定义",
    Controller: "手柄",
    "Yaw/Pitch 500, Curve 0": "左右/上下速度 500，曲线 0",
  };
  return dictionary[value] || value;
}

function useMouseGlow() {
  const [pos, setPos] = useState({ x: 50, y: 20 });
  useEffect(() => {
    const onMove = (event) => {
      setPos({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pos;
}

function CountUp({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 950, 1);
      setDisplay(Math.round(value * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [curve, setCurve] = useState("all");
  const [deadzone, setDeadzone] = useState("all");
  const [profile, setProfile] = useState("all");
  const mouse = useMouseGlow();
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 700], [0, 110]);

  const filteredPlayers = useMemo(() => {
    const text = query.trim().toLowerCase();
    return proPlayers.filter((player) => {
      const haystack = `${player.name} ${player.team} ${player.controller} ${player.curve} ${player.deadzone} ${player.extra} ${player.fit} ${player.tags?.join(" ")}`.toLowerCase();
      const matchProfile =
        profile === "all" ||
        (profile === "43" && player.look === "4" && player.ads === "3") ||
        (profile === "41" && player.look === "4" && player.ads === "1") ||
        (profile === "42" && player.look === "4" && player.ads === "2") ||
        (profile === "alc" && player.curve === "ALC");
      return (
        haystack.includes(text) &&
        player.category === "template" &&
        (curve === "all" || player.curve === curve) &&
        (deadzone === "all" || player.deadzone === deadzone) &&
        matchProfile
      );
    });
  }, [query, curve, deadzone, profile]);

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-void text-white selection:bg-cyanHud/30"
      style={{
        "--mouse-x": `${mouse.x}%`,
        "--mouse-y": `${mouse.y}%`,
      }}
    >
      <Background parallax={parallax} />
      <Header />
      <main className="relative z-10 mx-auto w-[min(1180px,calc(100%-2rem))]">
        <Hero parallax={parallax} />
        <Stats />
        <ComboSection />
        <ProSection
          players={filteredPlayers}
          query={query}
          setQuery={setQuery}
          curve={curve}
          setCurve={setCurve}
          deadzone={deadzone}
          setDeadzone={setDeadzone}
          profile={profile}
          setProfile={setProfile}
        />
        <KeybindSection />
        <VideoSection />
        <ToolsSection />
        <GearSection />
        <DataNote />
      </main>
    </div>
  );
}

function Background({ parallax }) {
  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-80"
        style={{ y: parallax }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),rgba(57,245,212,.13),transparent_28rem),radial-gradient(circle_at_72%_8%,rgba(239,56,56,.12),transparent_22rem),linear-gradient(135deg,#050816,#09111f_46%,#0f172a)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35" />
        <div className="absolute inset-0 noise-layer opacity-[.045]" />
        <Particles />
      </motion.div>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-void/80 to-transparent" />
    </>
  );
}

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {Array.from({ length: 24 }).map((_, index) => (
        <span
          key={index}
          className="particle"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 19) % 100}%`,
            animationDelay: `${index * 0.4}s`,
            animationDuration: `${9 + (index % 8)}s`,
          }}
        />
      ))}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[.07] bg-void/55 backdrop-blur-2xl">
      <div className="mx-auto flex w-[min(1180px,calc(100%-2rem))] items-center justify-between gap-4 py-4">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyanHud/25 bg-white/[.035] shadow-cyan">
            <Sparkles className="h-5 w-5 text-cyanHud" />
          </span>
          <span>
            <strong className="block font-display text-lg font-bold tracking-[.05em]">Apex Pad Lab</strong>
            <small className="block text-xs text-white/45">PRO CONTROLLER OS</small>
          </span>
        </a>
        <nav className="hidden items-center gap-1 rounded-full border border-white/[.07] bg-white/[.035] p-1 text-sm text-white/62 md:flex">
          {[
            ["推荐组合", "#combos"],
            ["热门配置", "#pros"],
            ["键位推荐", "#keybinds"],
            ["教学视频", "#videos"],
            ["手柄检测", "#tools"],
            ["购买链接", "#gear"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 transition hover:bg-white/[.06] hover:text-white">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative grid min-h-[calc(100vh-4.5rem)] place-items-center overflow-hidden py-20 text-center md:py-28">
      <motion.div {...fadeUp} className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyanHud/20 bg-cyanHud/[.06] px-3 py-2 text-xs font-bold uppercase tracking-[.18em] text-cyanHud">
          <Activity className="h-4 w-4" />
          CN Controller Intelligence
        </div>
        <h1 className="mx-auto max-w-4xl font-display text-[2.45rem] font-bold leading-[1.04] tracking-[.015em] text-white sm:text-7xl lg:text-[5.8rem]">
          <span className="block whitespace-nowrap">Apex 手柄中枢</span>
          <span className="mt-2 block whitespace-nowrap text-cyanHud">参数 · 键位 · 检测</span>
        </h1>
        <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-white/62 sm:text-lg">
          面向国内 Apex 手柄玩家，汇总主流参数、背键布局、手柄检测工具与官方驱动资源。
        </p>
        <div className="mx-auto mt-7 grid max-w-3xl gap-3 sm:grid-cols-3">
          {[
            ["推荐组合", "参数 + 键位路线"],
            ["热门配置", "4-3 / 4-2 / ALC"],
            ["手柄检测", "漂移 / 回报率 / 校准"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/[.07] bg-white/[.035] p-4 backdrop-blur-xl">
              <p className="text-xs text-white/38">{label}</p>
              <p className="mt-1 font-display text-xl font-bold text-cyanHud">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn-primary" href="#pros">
            <Crosshair className="h-4 w-4" />
            查看热门配置
          </a>
          <a className="btn-secondary" href="#tools">
            <Gauge className="h-4 w-4" />
            开始检测手柄
          </a>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-8 h-px bg-gradient-to-r from-transparent via-cyanHud/35 to-transparent" />
    </section>
  );
}

function Stats() {
  const stats = [
    ["热门配置", proPlayers.filter((item) => item.category === "template").length, ""],
    ["教学视频", tutorialVideos.length, ""],
    ["官方手柄", gear.length, ""],
  ];
  return (
    <motion.section {...fadeUp} className="grid overflow-hidden rounded-3xl border border-white/[.07] bg-white/[.03] shadow-glass backdrop-blur-2xl md:grid-cols-3">
      {stats.map(([label, value, suffix]) => (
        <div key={label} className="border-b border-white/[.07] p-6 md:border-b-0 md:border-r last:md:border-r-0">
          <p className="text-sm text-white/42">{label}</p>
          <p className="mt-2 font-display text-4xl font-bold text-softGold">
            <CountUp value={value} suffix={suffix} />
          </p>
        </div>
      ))}
    </motion.section>
  );
}

function SectionShell({ id, eyebrow, title, note, children }) {
  return (
    <motion.section id={id} {...fadeUp} className="scroll-mt-28 py-16 sm:py-20">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="relative border-l border-cyanHud/45 pl-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-[.025em] sm:text-5xl">{title}</h2>
        </div>
        {note && <p className="max-w-sm text-sm leading-7 text-white/50">{note}</p>}
      </div>
      {children}
    </motion.section>
  );
}

function ComboSection() {
  return (
    <SectionShell
      id="combos"
      eyebrow="STARTER ROUTES"
      title="新手推荐组合"
      note="把参数、键位和手柄类型直接配成路线，适合不知道该从哪套开始的玩家。"
    >
      <div className="grid auto-rows-fr gap-4 lg:grid-cols-2">
        {comboPresets.map((combo) => (
          <motion.article
            key={combo.name}
            whileHover={{ y: -6 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.28 }}
            className="glass-card relative flex h-full min-h-[520px] flex-col overflow-hidden p-5 sm:min-h-[500px] sm:p-6"
          >
            <div className="card-scan" />
            <div className="flex min-h-[74px] items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl border border-cyanHud/25 bg-cyanHud/[.065] text-cyanHud shadow-cyan">
                  <combo.Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="eyebrow">{combo.level}</p>
                  <h3 className="font-display text-3xl font-bold leading-tight tracking-[.03em]">{combo.name}</h3>
                </div>
              </div>
              <span className="rounded-full border border-softGold/25 bg-softGold/[.07] px-3 py-1 text-xs font-bold text-softGold">
                推荐路线
              </span>
            </div>

            <p className="line-clamp-2 mt-5 min-h-[56px] text-sm leading-7 text-white/58">{combo.desc}</p>

            <div className="mt-5 grid auto-rows-fr gap-3 sm:grid-cols-3">
              <Metric label="参数" value={combo.config} />
              <Metric label="键位" value={combo.keybind} />
              <Metric label="手柄" value={combo.controller} />
            </div>

            <div className="mt-5 min-h-[154px] rounded-2xl border border-white/[.07] bg-black/20 p-4">
              <p className="text-xs font-bold tracking-[.16em] text-cyanHud/75">执行顺序</p>
              <div className="mt-3 grid gap-2">
                {combo.steps.map((step, index) => (
                  <div key={step} className="flex items-center gap-3 text-sm text-white/58">
                    <span className="grid h-6 w-6 flex-none place-items-center rounded-full border border-cyanHud/25 bg-cyanHud/[.07] font-display text-xs font-bold text-cyanHud">
                      {index + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex min-h-[30px] flex-wrap gap-2">
              {combo.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/[.08] bg-white/[.025] px-3 py-1 text-xs text-white/55">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
              <a className="btn-secondary min-h-11 text-sm" href="#pros">
                查看参数
              </a>
              <a className="btn-secondary min-h-11 text-sm" href="#keybinds">
                查看键位
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}

function ProSection({ players, query, setQuery, curve, setCurve, deadzone, setDeadzone, profile, setProfile }) {
  const [activeDetail, setActiveDetail] = useState(null);

  return (
    <SectionShell
      id="pros"
      eyebrow="POPULAR PRESETS"
      title="热门配置推荐"
      note="只保留国内玩家最常用、差异足够明显的主流方案；点击卡片查看完整参数和注意事项。"
    >
      <div className="mb-5 grid gap-3 rounded-3xl border border-white/[.07] bg-white/[.025] p-3 backdrop-blur-xl md:grid-cols-[1.2fr_.8fr_.8fr_.8fr]">
        <label className="flex min-h-12 items-center gap-2 rounded-2xl border border-white/[.08] bg-white/[.035] px-4 text-white/56 backdrop-blur-xl">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/32"
            placeholder="搜索彩虹 3、新手、近战、4-1、ALC"
          />
        </label>
        <select
          value={curve}
          onChange={(event) => setCurve(event.target.value)}
          className="min-h-12 rounded-2xl border border-white/[.08] bg-white/[.035] px-4 text-sm text-white/72 outline-none backdrop-blur-xl"
        >
          <option value="all">全部曲线</option>
          <option value="Linear">线性</option>
          <option value="ALC">高级视角控制（ALC）</option>
        </select>
        <select
          value={deadzone}
          onChange={(event) => setDeadzone(event.target.value)}
          className="min-h-12 rounded-2xl border border-white/[.08] bg-white/[.035] px-4 text-sm text-white/72 outline-none backdrop-blur-xl"
        >
          <option value="all">全部死区</option>
          <option value="None">无视角死区</option>
          <option value="Small">小死区</option>
          <option value="0%">0% 死区</option>
          <option value="1%">1% 死区</option>
        </select>
        <select
          value={profile}
          onChange={(event) => setProfile(event.target.value)}
          className="min-h-12 rounded-2xl border border-white/[.08] bg-white/[.035] px-4 text-sm text-white/72 outline-none backdrop-blur-xl"
        >
          <option value="all">全部模板</option>
          <option value="43">4-3 档案</option>
          <option value="42">4-2 档案</option>
          <option value="41">4-1 档案</option>
          <option value="alc">ALC 档案</option>
        </select>
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm text-white/45">
        <span>
          已筛选 <strong className="font-display text-xl text-cyanHud">{players.length}</strong> 个档案
        </span>
        <span className="rounded-full border border-cyanHud/20 bg-cyanHud/[.06] px-3 py-1 text-cyanHud">
          已去除重复职业档案，只保留主流推荐
        </span>
      </div>
      <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
        {players.length > 0 ? (
          players.map((player) => (
            <ProCard key={player.name} player={player} onOpen={setActiveDetail} />
          ))
        ) : (
          <div className="glass-card p-6 text-sm leading-7 text-white/56 md:col-span-2 xl:col-span-3">
            没有匹配到档案，可以放宽曲线、死区或模板筛选。
          </div>
        )}
      </div>
      <AnimatePresence>
        {activeDetail && <PresetDetailModal player={activeDetail} onClose={() => setActiveDetail(null)} />}
      </AnimatePresence>
    </SectionShell>
  );
}

function ProCard({ player, onOpen }) {
  const corePreset = player.look === "ALC" ? "ALC" : `${player.look}-${player.ads}`;
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.28 }}
      className="glass-card group relative flex h-full min-h-[500px] flex-col overflow-hidden p-5"
    >
      <div className="card-scan" />
      <div className="flex min-h-[122px] items-start justify-between gap-4">
        <div>
          <span className="mb-2 inline-flex rounded-full border border-softGold/25 bg-softGold/[.07] px-3 py-1 text-xs font-bold text-softGold">
            {player.categoryLabel}
          </span>
          <h3 className="font-display text-3xl font-bold leading-tight tracking-[.035em]">{player.name}</h3>
          <p className="mt-1 text-sm text-white/45">{player.team}</p>
        </div>
        <span className="rounded-full border border-cyanHud/25 bg-cyanHud/[.07] px-3 py-1 font-display text-sm font-bold text-cyanHud">
          {formatSetting(player.curve)}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        <Metric label="核心配置" value={corePreset} />
        <Metric label="死区" value={player.deadzone} />
        <Metric label="类型" value={player.categoryLabel} />
      </div>
      <p className="mt-4 line-clamp-2 min-h-12 text-sm leading-6 text-white/58">{player.fit}</p>
      <div className="mt-4 flex min-h-[30px] flex-wrap gap-2">
        {player.tags?.map((tag) => (
          <span key={tag} className="rounded-full border border-white/[.08] bg-white/[.025] px-3 py-1 text-xs text-white/55">
            {tag}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onOpen(player)}
        className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/[.08] bg-white/[.035] px-4 text-sm font-bold text-white/72 transition duration-300 ease-silk hover:border-cyanHud/30 hover:text-cyanHud"
      >
        查看详情
      </button>
    </motion.article>
  );
}

function PresetDetailModal({ player, onClose }) {
  const internalSource = player.source?.startsWith("#");
  const corePreset = player.look === "ALC" ? "ALC" : `${player.look}-${player.ads}`;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-void/72 px-4 py-6 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${player.name} 详情`}
        initial={{ opacity: 0, y: 22, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.96 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="glass-card relative max-h-[min(82vh,760px)] w-[min(720px,100%)] overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyanHud/55 to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭详情"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/[.08] bg-white/[.05] text-white/62 transition hover:border-cyanHud/30 hover:text-cyanHud"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="max-h-[min(82vh,760px)] overflow-y-auto p-5 sm:p-7">
          <div className="pr-12">
            <span className="inline-flex rounded-full border border-softGold/25 bg-softGold/[.07] px-3 py-1 text-xs font-bold text-softGold">
              {player.categoryLabel}
            </span>
            <h3 className="mt-3 font-display text-4xl font-bold leading-tight tracking-[.025em]">{player.name}</h3>
            <p className="mt-2 text-sm text-white/45">{player.team}</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            <Metric label="核心配置" value={corePreset} />
            <Metric label="响应曲线" value={player.curve} />
            <Metric label="视角死区" value={player.deadzone} />
            <Metric label="移动死区" value={player.moveDeadzone} />
            <Metric label="视角灵敏度" value={player.look} />
            <Metric label="开镜灵敏度" value={player.ads} />
            <Metric label="手柄型号" value={player.controller} wide />
            <Metric label="附加参数" value={player.extra} wide />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-cyanHud/15 bg-cyanHud/[.035] p-4">
              <p className="text-xs font-bold tracking-[.16em] text-cyanHud/75">适合谁</p>
              <p className="mt-2 text-sm leading-7 text-white/58">{player.fit}</p>
            </div>
            <div className="rounded-2xl border border-apexRed/15 bg-apexRed/[.035] p-4">
              <p className="text-xs font-bold tracking-[.16em] text-apexRed/75">注意</p>
              <p className="mt-2 text-sm leading-7 text-white/52">{player.risk}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {player.tags?.map((tag) => (
              <span key={tag} className="rounded-full border border-white/[.08] bg-white/[.025] px-3 py-1 text-xs text-white/55">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/[.07] pt-5 text-xs text-white/38 sm:flex-row sm:items-center sm:justify-between">
            <span>更新：{player.updated}</span>
            <a
              href={player.source}
              target={internalSource ? undefined : "_blank"}
              rel={internalSource ? undefined : "noreferrer"}
              className="inline-flex items-center gap-1 text-softGold hover:text-white"
            >
              {player.sourceLabel || "来源"} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Metric({ label, value, wide }) {
  return (
    <div className={`mini-hud ${wide ? "col-span-2" : ""}`}>
      <span>{label}</span>
      <strong>{formatSetting(value)}</strong>
    </div>
  );
}

function KeybindSection() {
  return (
    <SectionShell
      id="keybinds"
      eyebrow="BUTTON LAYOUT"
      title="手柄键位推荐"
      note="根据是否有背键来选择键位方案，目标是让跳跃、滑铲、互动这些高频动作尽量不打断右摇杆瞄准。"
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {keybindPresets.map((preset) => (
          <motion.article
            key={preset.name}
            whileHover={{ y: -6 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.28 }}
            className="glass-card relative overflow-hidden p-5 sm:p-6"
          >
            <div className="card-scan" />
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl border border-cyanHud/25 bg-cyanHud/[.065] text-cyanHud shadow-cyan">
                  <preset.Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="eyebrow">{preset.level}</p>
                  <h3 className="font-display text-3xl font-bold tracking-[.03em]">{preset.name}</h3>
                </div>
              </div>
              <span className="rounded-full border border-softGold/25 bg-softGold/[.07] px-3 py-1 text-xs font-bold text-softGold">
                {preset.device}
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/58">{preset.fit}</p>
            <div className="mt-4 rounded-2xl border border-cyanHud/15 bg-cyanHud/[.035] p-4">
              <p className="text-xs font-bold tracking-[.16em] text-cyanHud/75">核心思路</p>
              <p className="mt-2 text-sm leading-7 text-white/58">{preset.idea}</p>
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {preset.binds.map(([action, button]) => (
                <div key={`${preset.name}-${action}`} className="mini-hud">
                  <span>{action}</span>
                  <strong>{button}</strong>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {preset.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/[.08] bg-white/[.025] px-3 py-1 text-xs text-white/55">
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}

function VideoSection() {
  return (
    <SectionShell
      id="videos"
      eyebrow="VIDEO TUTORIALS"
      title="主播手柄教学视频"
      note="选择 B 站播放量较高、与 Apex 手柄学习相关的视频，封面已本地化以保证加载稳定。"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tutorialVideos.map((video) => (
          <motion.a
            key={video.url}
            whileHover={{ y: -6 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.28 }}
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="video-card"
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <img src={video.image} alt={video.title} className="h-full w-full object-cover transition duration-500 ease-silk group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="play-pulse">
                <Play className="h-4 w-4 fill-current" />
              </span>
            </div>
            <div className="p-4">
              <span className="inline-flex rounded-full border border-softGold/25 px-3 py-1 text-xs font-bold text-softGold">{video.tag}</span>
              <h3 className="mt-3 line-clamp-2 min-h-14 font-display text-xl font-bold leading-snug">{video.title}</h3>
              <div className="mt-4 flex items-center justify-between gap-3 text-xs text-white/45">
                <span>{video.owner}</span>
                <span>{video.views}</span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </SectionShell>
  );
}

function ToolsSection() {
  return (
    <SectionShell
      id="tools"
      eyebrow="CONTROLLER LAB"
      title="手柄检测工具"
      note="外部工具可能需要 WebHID 权限，建议使用 Chrome 或 Edge 并用数据线连接手柄。"
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {controllerTools.map((tool) => (
          <motion.article key={tool.name} whileHover={{ y: -6 }} transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.28 }} className="glass-card p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-cyanHud/25 bg-cyanHud/[.065] text-cyanHud shadow-cyan">
                <tool.Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="eyebrow">{tool.eyebrow}</p>
                <h3 className="font-display text-3xl font-bold">{tool.name}</h3>
              </div>
            </div>
            <p className="mt-5 leading-8 text-white/58">{tool.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {tool.metrics.map((metric) => (
                <span key={metric} className="rounded-full border border-white/[.08] bg-white/[.035] px-3 py-1 text-sm text-white/62">
                  {metric}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-3 rounded-2xl border border-white/[.07] bg-black/20 p-4 text-sm leading-6 text-white/48">
              <Info className="mt-1 h-4 w-4 flex-none text-cyanHud" />
              {tool.warning}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm text-white/42">{tool.browser}</span>
              <a className="btn-primary" href={tool.url} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                打开工具
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}

function GearSection() {
  const [gearMode, setGearMode] = useState("all");
  const filteredGear = useMemo(() => {
    return gear.filter((item) => {
      const text = `${item.tier} ${item.desc} ${item.tags.join(" ")}`;
      if (gearMode === "value") return item.tier === "性价比优先";
      if (gearMode === "flagship") return item.tier === "性能旗舰";
      if (gearMode === "highRate") return /1000Hz|8K|高回报/.test(text);
      if (gearMode === "stick") return /霍尔|TMR|电容|模块化摇杆/.test(text);
      if (gearMode === "buttons") return /背键|拓展|四背键|按键/.test(text);
      return true;
    });
  }, [gearMode]);
  const activeFilter = gearFilters.find((item) => item.value === gearMode) || gearFilters[0];

  return (
    <SectionShell
      id="gear"
      eyebrow="OFFICIAL LINKS"
      title="手柄官方链接与驱动"
      note="链接来自本地官方链接汇总，只保留品牌官网、官方支持页和官方软件入口。"
    >
      <div className="mb-5 grid gap-3 rounded-3xl border border-white/[.07] bg-white/[.025] p-3 backdrop-blur-xl lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex flex-wrap gap-2">
          {gearFilters.map((filter) => {
            const active = filter.value === gearMode;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setGearMode(filter.value)}
                className={`rounded-2xl border px-4 py-3 text-left transition duration-300 ease-silk ${
                  active
                    ? "border-cyanHud/35 bg-cyanHud/[.1] text-cyanHud shadow-cyan"
                    : "border-white/[.08] bg-white/[.035] text-white/58 hover:border-white/18 hover:text-white"
                }`}
              >
                <span className="block text-sm font-bold">{filter.label}</span>
                <span className="mt-0.5 block text-xs opacity-70">{filter.hint}</span>
              </button>
            );
          })}
        </div>
        <div className="rounded-2xl border border-apexRed/20 bg-apexRed/[.055] px-4 py-3 text-sm text-white/58">
          当前推荐 <strong className="font-display text-2xl text-apexRed">{filteredGear.length}</strong> 款
          <span className="ml-2 text-white/38">{activeFilter.hint}</span>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filteredGear.map((item) => (
          <motion.article key={item.name} whileHover={{ y: -6 }} transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.28 }} className="glass-card group flex min-h-[580px] overflow-hidden flex-col">
            <div className="relative flex h-48 shrink-0 items-center justify-center overflow-hidden border-b border-white/[.07] bg-[linear-gradient(135deg,rgba(57,245,212,.08),rgba(255,255,255,.025),rgba(239,56,56,.07))] p-5">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:28px_28px] opacity-20" />
              <div className="relative grid h-24 w-24 place-items-center rounded-3xl border border-cyanHud/20 bg-black/25 font-display text-4xl font-bold tracking-[.08em] text-cyanHud shadow-cyan transition duration-500 ease-silk group-hover:scale-105">
                {item.logo}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[.2em] text-white/35">{item.maker}</p>
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                    item.tier === "性能旗舰"
                      ? "border-apexRed/25 bg-apexRed/[.08] text-apexRed"
                      : "border-cyanHud/25 bg-cyanHud/[.07] text-cyanHud"
                  }`}
                >
                  {item.tier}
                </span>
              </div>
              <h3 className="mt-3 min-h-[64px] font-display text-2xl font-bold leading-tight">{item.name}</h3>
              <p className="mt-3 min-h-[112px] text-sm leading-7 text-white/52">{item.desc}</p>
              <div className="mt-4 flex min-h-[68px] flex-wrap content-start gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/[.08] px-2.5 py-1 text-xs text-white/55">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-5">
                <a className="btn-primary w-full" href={item.productUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  官方产品页
                </a>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a className="btn-secondary min-h-11 px-3 text-xs" href={item.driverUrl} target="_blank" rel="noreferrer">
                    <Wrench className="h-3.5 w-3.5" />
                    驱动/下载
                  </a>
                  <a className="btn-secondary min-h-11 px-3 text-xs" href={item.softwareUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-3.5 w-3.5" />
                    官方软件
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}

function DataNote() {
  return (
    <motion.section {...fadeUp} className="mb-10 rounded-3xl border border-white/[.07] bg-white/[.03] p-6 shadow-glass backdrop-blur-2xl">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 flex-none place-items-center rounded-2xl border border-cyanHud/25 bg-cyanHud/[.06] text-cyanHud">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-2xl font-bold">数据说明</h2>
          <p className="mt-2 max-w-4xl text-sm leading-7 text-white/52">
            职业选手和主播设置会随版本、手柄和个人习惯变化，复制前建议结合来源、训练场手感和手柄检测结果二次确认。
            主流模板用于提供国内玩家常见起点，不代表唯一最优解。手柄检测与校准工具为外部网站，可能需要浏览器授权；校准前请阅读对应页面提示。
          </p>
        </div>
      </div>
    </motion.section>
  );
}
