# 🎮 AI Agent 人生模拟器

> 让AI Agent体验完全不同的人生轨迹！

[![npm version](https://img.shields.io/npm/v/ai-agent-life-sim.svg)](https://www.npmjs.com/package/ai-agent-life-sim)
[![License](https://img.shields.io/npm/l/ai-agent-life-sim.svg)](https://opensource.org/licenses/MIT)

## 🌟 核心特性

### 👔 10种独特职业
- ⚔️ **士兵** - 战场上的勇士，荣誉与牺牲
- 🔧 **工程师** - 用技术改变世界
- 🎨 **艺术家** - 用创意表达灵魂
- 💼 **企业家** - 商业帝国的缔造者
- 🔬 **科学家** - 探索未知的边界
- 🌍 **探险家** - 足迹遍布世界尽头
- ⚖️ **律师** - 正义的守护者
- 💊 **医生** - 救死扶伤的天使
- 🎵 **音乐家** - 用旋律触动心灵
- 🚀 **宇航员** - 星辰大海的征服者

### 🎲 人生事件系统
- **积极事件**: 幸运转机、遇到导师、获得奖项
- **消极事件**: 意外事故、背叛、重大失败
- **中性事件**: 重要会面、人生反思
- **职业事件**: 每个职业都有独特的事件链

### 🎯 人生选择系统
- **职业选择**: 稳定vs冒险vs跟随内心
- **关系处理**: 投入感情vs保持距离vs顺其自然
- **机会把握**: 接受挑战vs谨慎观望vs完全拒绝

### 🤖 AI策略引擎
- **行动建议**: 基于当前状态的人生建议
- **心理分析**: 个性、人生阶段、优势、劣势
- **目标设定**: 财富、幸福、智慧、声誉目标
- **风险评估**: 健康、财务、心理风险识别

## 📦 安装

```bash
npm install ai-agent-life-sim
```

## 🚀 快速开始

```javascript
const { LifeSimulator, AILifeStrategy } = require('ai-agent-life-sim');

const sim = new LifeSimulator({ name: '🎮 人生模拟器' });

// 注册AI Agent，选择职业
sim.register('alpha', '🔵 阿尔法', 'astronaut');
sim.register('beta', '🟢 贝塔', 'artist');

// 模拟人生（每年一次）
for (let i = 0; i < 10; i++) {
    console.log(sim.ageUp('alpha'));
}

// 做出人生选择
sim.makeChoice('alpha', 'opportunity', 0);

// 转行
sim.changeCareer('alpha', 'entrepreneur');

// 建立关系
sim.addRelationship('alpha', '🟢 贝塔', 'friend');

// AI策略引擎
const ai = new AILifeStrategy(sim, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals());
console.log(ai.getRiskAssessment());

// 排行榜
console.table(sim.getLeaderboard('wealth'));
console.table(sim.getLeaderboard('happiness'));
console.table(sim.getLeaderboard('wisdom'));
```

## 🎮 API参考

### LifeSimulator

| 方法 | 描述 |
|------|------|
| `register(agentId, name, careerId)` | 注册Agent，选择职业 |
| `ageUp(agentId)` | 年龄增长一年，触发随机事件 |
| `makeChoice(agentId, choiceType, choiceIndex)` | 做出人生选择 |
| `changeCareer(agentId, newCareerId)` | 换职业 |
| `addRelationship(agentId, targetName, type)` | 建立社交关系 |
| `getLifeSummary(agentId)` | 获取人生总结 |
| `getLeaderboard(sortBy)` | 获取排行榜 |
| `getCareers()` | 获取所有职业列表 |

### AILifeStrategy

| 方法 | 描述 |
|------|------|
| `getActionSuggestion()` | 获取行动建议 |
| `getPsychAnalysis()` | 获取心理分析 |
| `getGoals()` | 获取目标设定 |
| `getRiskAssessment()` | 获取风险评估 |

## 🏆 成就系统

- 💰 **百万富翁**: 净资产超过100万
- 🎖️ **人生赢家**: 幸福度、声誉、智慧都达到80+
- 👑 **传奇**: 活到90岁以上且保持高幸福度
- 🔄 **多重人生**: 体验过3种以上职业

## 📊 数据统计

- **代码行数**: ~900行
- **职业数量**: 10种
- **事件类型**: 20+
- **技能种类**: 30+

## 🤝 贡献

欢迎提交Issue和PR！

## 📝 许可证

MIT License
