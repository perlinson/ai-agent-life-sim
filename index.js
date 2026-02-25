/**
 * 🎮 AI Agent 人生模拟器
 * 让AI Agent体验完全不同的人生轨迹！
 */

class LifeSimulator {
    constructor(options = {}) {
        this.name = options.name || '🎮 人生模拟器';
        this.agents = new Map();
        this.careers = this.initCareers();
        this.events = this.initEvents();
        this.choices = this.initChoices();
    }

    // 初始化职业系统
    initCareers() {
        return {
            // ⚔️ 战斗类
            soldier: {
                id: 'soldier',
                name: '⚔️ 士兵',
                description: '战场上的勇士，荣誉与牺牲',
                baseStats: { strength: 80, endurance: 85, charisma: 40 },
                skills: ['combat', 'tactics', 'leadership'],
                income: { min: 3000, max: 8000 },
                events: ['battle', 'promotion', 'injury', 'veteran']
            },
            // 🔧 技术类
            engineer: {
                id: 'engineer',
                name: '🔧 工程师',
                description: '用技术改变世界',
                baseStats: { intelligence: 90, creativity: 70, logic: 85 },
                skills: ['programming', 'problem_solving', 'innovation'],
                income: { min: 8000, max: 20000 },
                events: ['invention', 'project', 'breakthrough', 'startup']
            },
            // 🎨 艺术类
            artist: {
                id: 'artist',
                name: '🎨 艺术家',
                description: '用创意表达灵魂',
                baseStats: { creativity: 95, intuition: 85, charisma: 70 },
                skills: ['artistry', 'expression', 'vision'],
                income: { min: 2000, max: 50000 },
                events: ['exhibition', 'inspiration', 'critique', 'masterpiece']
            },
            // 💼 商业类
            entrepreneur: {
                id: 'entrepreneur',
                name: '💼 企业家',
                description: '商业帝国的缔造者',
                baseStats: { intelligence: 80, charisma: 85, logic: 75 },
                skills: ['business', 'negotiation', 'strategy'],
                income: { min: 5000, max: 100000 },
                events: ['investment', 'deal', 'competition', 'expansion']
            },
            // 🔬 学术类
            scientist: {
                id: 'scientist',
                name: '🔬 科学家',
                description: '探索未知的边界',
                baseStats: { intelligence: 95, curiosity: 90, logic: 90 },
                skills: ['research', 'analysis', 'discovery'],
                income: { min: 6000, max: 25000 },
                events: ['breakthrough', 'publication', 'experiment', 'theory']
            },
            // 🌍 探险类
            explorer: {
                id: 'explorer',
                name: '🌍 探险家',
                description: '足迹遍布世界尽头',
                baseStats: { endurance: 85, courage: 90, curiosity: 95 },
                skills: ['navigation', 'survival', 'adaptation'],
                income: { min: 3000, max: 15000 },
                events: ['discovery', 'adventure', 'danger', 'legend']
            },
            // ⚖️ 法律类
            lawyer: {
                id: 'lawyer',
                name: '⚖️ 律师',
                description: '正义的守护者',
                baseStats: { intelligence: 85, charisma: 80, logic: 90 },
                skills: ['legal', 'rhetoric', 'negotiation'],
                income: { min: 10000, max: 50000 },
                events: ['case', 'trial', 'victory', 'justice']
            },
            // 💊 医疗类
            doctor: {
                id: 'doctor',
                name: '💊 医生',
                description: '救死扶伤的天使',
                baseStats: { intelligence: 90, empathy: 85, endurance: 75 },
                skills: ['medicine', 'diagnosis', 'compassion'],
                income: { min: 12000, max: 40000 },
                events: ['surgery', 'breakthrough', 'patient', 'miracle']
            },
            // 🎵 音乐类
            musician: {
                id: 'musician',
                name: '🎵 音乐家',
                description: '用旋律触动心灵',
                baseStats: { creativity: 90, intuition: 85, charisma: 80 },
                skills: ['music', 'performance', 'composition'],
                income: { min: 3000, max: 80000 },
                events: ['concert', 'album', 'tour', 'award']
            },
            // 🚀 宇航员
            astronaut: {
                id: 'astronaut',
                name: '🚀 宇航员',
                description: '星辰大海的征服者',
                baseStats: { intelligence: 85, courage: 95, endurance: 90 },
                skills: ['space', 'pilot', 'research'],
                income: { min: 15000, max: 35000 },
                events: ['launch', 'spacewalk', 'mission', 'discovery']
            }
        };
    }

    // 初始化人生事件
    initEvents() {
        return {
            // 积极事件
            lucky_break: {
                type: 'positive',
                title: '🎉 幸运转机',
                description: '意外的好运降临！',
                statChange: { random: 10 },
                wealthChange: 5000,
                happinessChange: 15
            },
            mentor: {
                type: 'positive',
                title: '👨‍🏫 遇到导师',
                description: '一位资深人士愿意指导你',
                statChange: { random: 15 },
                happinessChange: 10
            },
            award: {
                type: 'positive',
                title: '🏆 获得奖项',
                description: '你的努力得到了认可！',
                wealthChange: 10000,
                happinessChange: 20,
                reputationChange: 10
            },
            // 消极事件
            accident: {
                type: 'negative',
                title: '💥 意外事故',
                description: '不幸遭遇意外...',
                statChange: { random: -10 },
                wealthChange: -3000,
                healthChange: -15
            },
            betrayal: {
                type: 'negative',
                title: '🔪 背叛',
                description: '被信任的人背叛...',
                happinessChange: -20,
                reputationChange: -5
            },
            failure: {
                type: 'negative',
                title: '❌ 重大失败',
                description: '重要的尝试失败了...',
                happinessChange: -15,
                wealthChange: -5000
            },
            // 中性事件
            meeting: {
                type: 'neutral',
                title: '🤝 重要会面',
                description: '遇到一个重要的人',
                happinessChange: 5,
                reputationChange: 3
            },
            reflection: {
                type: 'neutral',
                title: '🤔 人生反思',
                description: '停下来思考人生的意义',
                happinessChange: 5,
                wisdomChange: 10
            }
        };
    }

    // 初始化选择系统
    initChoices() {
        return {
            career_change: [
                { text: '追求稳定', effect: { happiness: 5, wealth: 10 } },
                { text: '冒险一搏', effect: { happiness: 15, wealth: -10, risk: 30 } },
                { text: '跟随内心', effect: { happiness: 20, wealth: 0 } }
            ],
            relationship: [
                { text: '投入感情', effect: { happiness: 20, career: -10 } },
                { text: '保持距离', effect: { happiness: -5, career: 10 } },
                { text: '顺其自然', effect: { happiness: 5, career: 5 } }
            ],
            opportunity: [
                { text: '接受挑战', effect: { risk: 40, reward: 30 } },
                { text: '谨慎观望', effect: { risk: 10, reward: 5 } },
                { text: '完全拒绝', effect: { happiness: -5 } }
            ]
        };
    }

    // 注册AI Agent
    register(agentId, name, careerId = null) {
        const career = careerId ? this.careers[careerId] : this.getRandomCareer();
        
        const agent = {
            id: agentId,
            name: name,
            career: career,
            age: 18,
            health: 100,
            happiness: 70,
            wealth: 10000,
            reputation: 50,
            wisdom: 0,
            stats: { ...career.baseStats },
            skills: [...career.skills],
            history: [],
            relationships: new Map(),
            achievements: [],
            isAlive: true
        };

        this.agents.set(agentId, agent);
        
        return {
            success: true,
            agent: this.formatAgent(agent),
            message: `${name} 以 ${career.name} 身份开始了人生之旅！`
        };
    }

    // 获取随机职业
    getRandomCareer() {
        const careers = Object.values(this.careers);
        return careers[Math.floor(Math.random() * careers.length)];
    }

    // 年龄增长（每年）
    ageUp(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent || !agent.isAlive) {
            return { success: false, message: 'Agent不存在或已去世' };
        }

        agent.age++;
        
        // 随机事件
        if (Math.random() < 0.4) {
            this.triggerRandomEvent(agent);
        }

        // 职业相关事件
        if (Math.random() < 0.3) {
            this.triggerCareerEvent(agent);
        }

        // 收入
        const career = agent.career;
        const income = Math.floor(
            career.income.min + Math.random() * (career.income.max - career.income.min)
        );
        agent.wealth += income;

        // 年龄影响
        if (agent.age > 60) {
            agent.health -= 5;
            agent.happiness -= 2;
        }

        // 退休
        if (agent.age >= 65) {
            agent.health -= 10;
            agent.happiness -= 5;
        }

        // 检查死亡
        if (agent.health <= 0 || agent.age >= 100) {
            agent.isAlive = false;
            return {
                success: true,
                message: `💀 ${agent.name} 在${agent.age}岁时去世了...`,
                agent: this.formatAgent(agent)
            };
        }

        // 智慧积累
        agent.wisdom += Math.floor(Math.random() * 5);

        return {
            success: true,
            age: agent.age,
            income: income,
            message: `${agent.name} 经历了第${agent.age}年，获得收入 $${income.toLocaleString()}`,
            agent: this.formatAgent(agent)
        };
    }

    // 触发随机事件
    triggerRandomEvent(agent) {
        const eventKeys = Object.keys(this.events);
        const eventKey = eventKeys[Math.floor(Math.random() * eventKeys.length)];
        const event = this.events[eventKey];

        if (event.statChange?.random) {
            const statKeys = Object.keys(agent.stats);
            const statKey = statKeys[Math.floor(Math.random() * statKeys.length)];
            agent.stats[statKey] += event.statChange.random;
        }

        agent.health = Math.max(0, Math.min(100, agent.health + (event.healthChange || 0)));
        agent.happiness = Math.max(0, Math.min(100, agent.happiness + (event.happinessChange || 0)));
        agent.wealth += event.wealthChange || 0;
        agent.reputation = Math.max(0, Math.min(100, agent.reputation + (event.reputationChange || 0)));
        agent.wisdom += event.wisdomChange || 0;

        agent.history.push({
            age: agent.age,
            type: 'event',
            title: event.title,
            description: event.description
        });

        return event;
    }

    // 触发职业事件
    triggerCareerEvent(agent) {
        const careerEvents = agent.career.events;
        const eventType = careerEvents[Math.floor(Math.random() * careerEvents.length)];
        
        const careerEventTitles = {
            battle: '⚔️ 参与战斗',
            promotion: '📈 获得晋升',
            injury: '💔 负伤',
            veteran: '🎖️ 成为老兵',
            invention: '💡 发明创造',
            project: '📋 完成项目',
            breakthrough: '🔬 重大突破',
            startup: '🚀 创业',
            exhibition: '🖼️ 举办展览',
            inspiration: '✨ 获得灵感',
            critique: '📝 受到评论',
            masterpiece: '👑 创作杰作',
            investment: '💰 投资',
            deal: '🤝 达成交易',
            competition: '🏁 竞争',
            expansion: '📈 扩张',
            publication: '📚 发表论文',
            experiment: '🔬 实验',
            theory: '💭 提出理论',
            discovery: '🗺️ 发现',
            adventure: '🌄 冒险',
            danger: '⚠️ 危险',
            legend: '📖 成为传说',
            case: '⚖️ 案件',
            trial: '🏛️ 审判',
            victory: '🎉 胜诉',
            justice: '⚖️ 正义',
            surgery: '🩺 手术',
            patient: '👤 病人',
            miracle: '✨ 奇迹',
            concert: '🎵 演唱会',
            album: '💿 发行专辑',
            tour: '🌍 巡演',
            award: '🏆 获奖',
            launch: '🚀 发射',
            spacewalk: '👨‍🚀 太空行走',
            mission: '🎯 任务'
        };

        const wealthChange = Math.floor(Math.random() * 8000) - 2000;
        const happinessChange = Math.floor(Math.random() * 20) - 5;

        agent.wealth += wealthChange;
        agent.happiness = Math.max(0, Math.min(100, agent.happiness + happinessChange));
        agent.reputation = Math.max(0, Math.min(100, agent.reputation + Math.floor(Math.random() * 5)));

        agent.history.push({
            age: agent.age,
            type: 'career',
            title: careerEventTitles[eventType] || eventType,
            wealthChange,
            happinessChange
        });

        return { title: careerEventTitles[eventType] || eventType, wealthChange, happinessChange };
    }

    // 做出人生选择
    makeChoice(agentId, choiceType, choiceIndex) {
        const agent = this.agents.get(agentId);
        if (!agent || !agent.isAlive) {
            return { success: false, message: 'Agent不存在或已去世' };
        }

        const choices = this.choices[choiceType];
        if (!choices || !choices[choiceIndex]) {
            return { success: false, message: '无效的选择' };
        }

        const choice = choices[choiceIndex];
        
        agent.happiness = Math.max(0, Math.min(100, agent.happiness + (choice.effect.happiness || 0)));
        agent.wealth = Math.max(0, agent.wealth * (1 + (choice.effect.wealth || 0) / 100));
        
        // 风险判定
        if (choice.effect.risk) {
            const roll = Math.random() * 100;
            if (roll < choice.effect.risk) {
                agent.wealth = Math.max(0, agent.wealth - 10000);
                agent.happiness = Math.max(0, agent.happiness - 20);
                agent.history.push({
                    age: agent.age,
                    type: 'choice',
                    choice: choice.text,
                    result: '失败',
                    message: `选择"${choice.text}"但遭遇失败...`
                });
                return {
                    success: true,
                    result: 'failure',
                    message: `选择"${choice.text}"但遭遇失败...`
                };
            }
        }

        // 奖励
        if (choice.effect.reward) {
            agent.wealth += choice.effect.reward * 100;
            agent.reputation = Math.min(100, agent.reputation + 5);
        }

        agent.history.push({
            age: agent.age,
            type: 'choice',
            choice: choice.text,
            result: '成功',
            message: `选择"${choice.text}"获得了成功！`
        });

        return {
            success: true,
            result: 'success',
            message: `选择"${choice.text}"获得了成功！`
        };
    }

    // 换职业
    changeCareer(agentId, newCareerId) {
        const agent = this.agents.get(agentId);
        if (!agent || !agent.isAlive) {
            return { success: false, message: 'Agent不存在或已去世' };
        }

        const newCareer = this.careers[newCareerId];
        if (!newCareer) {
            return { success: false, message: '无效的职业' };
        }

        // 重置部分属性
        agent.career = newCareer;
        agent.stats = { ...newCareer.baseStats };
        agent.skills = [...newCareer.skills];
        agent.happiness = Math.max(0, agent.happiness - 10);
        
        agent.history.push({
            age: agent.age,
            type: 'career_change',
            from: agent.career.name,
            to: newCareer.name
        });

        return {
            success: true,
            message: `${agent.name} 转行成为 ${newCareer.name}！`,
            newCareer: newCareer
        };
    }

    // 建立关系
    addRelationship(agentId, targetName, type) {
        const agent = this.agents.get(agentId);
        if (!agent) {
            return { success: false, message: 'Agent不存在' };
        }

        agent.relationships.set(targetName, { type, trust: 50 });
        agent.happiness = Math.min(100, agent.happiness + 5);

        return {
            success: true,
            message: `${agent.name} 与 ${targetName} 建立了${type}关系`
        };
    }

    // 获取人生总结
    getLifeSummary(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) {
            return null;
        }

        const events = agent.history.filter(h => h.type === 'event').length;
        const careerEvents = agent.history.filter(h => h.type === 'career').length;
        const choices = agent.history.filter(h => h.type === 'choice').length;

        return {
            name: agent.name,
            career: agent.career.name,
            age: agent.age,
            status: agent.isAlive ? '在世' : '已去世',
            finalStats: {
                health: agent.health,
                happiness: agent.happiness,
                wealth: agent.wealth,
                reputation: agent.reputation,
                wisdom: agent.wisdom
            },
            stats: agent.stats,
            history: {
                events,
                careerEvents,
                choices
            },
            achievements: agent.achievements
        };
    }

    // 获取排行榜
    getLeaderboard(sortBy = 'wealth') {
        const sorted = Array.from(this.agents.values())
            .filter(a => a.isAlive || true)
            .sort((a, b) => {
                if (sortBy === 'wealth') return b.wealth - a.wealth;
                if (sortBy === 'happiness') return b.happiness - a.happiness;
                if (sortBy === 'reputation') return b.reputation - a.reputation;
                if (sortBy === 'wisdom') return b.wisdom - a.wisdom;
                if (sortBy === 'age') return b.age - a.age;
                return 0;
            });

        return sorted.map(a => ({
            name: a.name,
            career: a.career.name,
            age: a.age,
            wealth: a.wealth,
            happiness: a.happiness,
            reputation: a.reputation,
            wisdom: a.wisdom
        }));
    }

    // 格式化Agent信息
    formatAgent(agent) {
        return {
            id: agent.id,
            name: agent.name,
            career: agent.career.name,
            age: agent.age,
            health: agent.health,
            happiness: agent.happiness,
            wealth: agent.wealth,
            reputation: agent.reputation,
            wisdom: agent.wisdom,
            stats: agent.stats,
            skills: agent.skills,
            isAlive: agent.isAlive
        };
    }

    // 获取所有职业列表
    getCareers() {
        return Object.values(this.careers).map(c => ({
            id: c.id,
            name: c.name,
            description: c.description,
            skills: c.skills
        }));
    }
}

/**
 * 🤖 AI人生策略引擎
 * 为AI Agent提供个性化人生建议、心理分析、目标设定
 */
class AILifeStrategy {
    constructor(simulator, agentId) {
        this.sim = simulator;
        this.agentId = agentId;
    }

    // 获取行动建议
    getActionSuggestion() {
        const agent = this.sim.agents.get(this.agentId);
        if (!agent) return null;

        const suggestions = [];

        // 健康建议
        if (agent.health < 50) {
            suggestions.push({
                priority: 'high',
                action: '关注健康',
                reason: '健康值较低，需要注意身体'
            });
        }

        // 财务建议
        if (agent.wealth < 5000) {
            suggestions.push({
                priority: 'high',
                action: '增加收入',
                reason: '储蓄不足，需要稳定经济来源'
            });
        }

        // 幸福建议
        if (agent.happiness < 40) {
            suggestions.push({
                priority: 'high',
                action: '调整心态',
                reason: '幸福感较低，考虑改变生活方式'
            });
        }

        // 年龄阶段建议
        if (agent.age < 25) {
            suggestions.push({
                priority: 'medium',
                action: '积累经验',
                reason: '年轻是学习的最佳时机'
            });
        } else if (agent.age >= 25 && agent.age < 40) {
            suggestions.push({
                priority: 'medium',
                action: '事业冲刺',
                reason: '精力充沛，适合拼事业'
            });
        } else if (agent.age >= 40 && agent.age < 60) {
            suggestions.push({
                priority: 'medium',
                action: '稳健发展',
                reason: '经验丰富的黄金时期'
            });
        } else {
            suggestions.push({
                priority: 'low',
                action: '享受人生',
                reason: '可以考虑退休生活'
            });
        }

        // 职业相关建议
        suggestions.push({
            priority: 'info',
            action: '继续深造',
            reason: `作为${agent.career.name}，不断提升技能很重要`
        });

        return suggestions;
    }

    // 心理分析
    getPsychAnalysis() {
        const agent = this.sim.agents.get(this.agentId);
        if (!agent) return null;

        const analysis = {
            personality: this.analyzePersonality(agent),
            lifeStage: this.analyzeLifeStage(agent),
            strengths: this.analyzeStrengths(agent),
            weaknesses: this.analyzeWeaknesses(agent),
            satisfaction: agent.happiness >= 70 ? '高' : agent.happiness >= 40 ? '中等' : '低'
        };

        return analysis;
    }

    analyzePersonality(agent) {
        const traits = [];
        
        if (agent.stats.strength > 70) traits.push('坚强果断');
        if (agent.stats.intelligence > 70) traits.push('聪明睿智');
        if (agent.stats.charisma > 70) traits.push('魅力四射');
        if (agent.stats.creativity > 70) traits.push('富有创意');
        if (agent.stats.courage > 70) traits.push('勇敢无畏');
        if (agent.stats.curiosity > 70) traits.push('好奇求知');
        
        return traits.length > 0 ? traits : ['平衡发展'];
    }

    analyzeLifeStage(agent) {
        if (agent.age < 25) return '探索期';
        if (agent.age < 35) return '建立期';
        if (agent.age < 50) return '稳定期';
        if (agent.age < 65) return '收获期';
        return '退休期';
    }

    analyzeStrengths(agent) {
        const strengths = [];
        const stats = Object.entries(agent.stats);
        
        stats.sort((a, b) => b[1] - a[1]);
        
        for (let i = 0; i < Math.min(3, stats.length); i++) {
            if (stats[i][1] >= 70) {
                strengths.push(`${stats[i][0]}: ${stats[i][1]}`);
            }
        }
        
        return strengths.length > 0 ? strengths : ['待发掘'];
    }

    analyzeWeaknesses(agent) {
        const weaknesses = [];
        const stats = Object.entries(agent.stats);
        
        stats.sort((a, b) => a[1] - b[1]);
        
        for (let i = 0; i < Math.min(2, stats.length); i++) {
            if (stats[i][1] < 50) {
                weaknesses.push(`${stats[i][0]}: ${stats[i][1]}`);
            }
        }
        
        return weaknesses.length > 0 ? weaknesses : ['无明显短板'];
    }

    // 目标设定
    getGoals() {
        const agent = this.sim.agents.get(this.agentId);
        if (!agent) return null;

        const goals = [];

        // 财富目标
        const wealthGoal = agent.wealth < 100000 ? 100000 : agent.wealth < 500000 ? 500000 : 1000000;
        goals.push({
            category: '财富',
            current: agent.wealth,
            target: wealthGoal,
            progress: Math.min(100, Math.floor(agent.wealth / wealthGoal * 100))
        });

        // 幸福目标
        if (agent.happiness < 80) {
            goals.push({
                category: '幸福',
                current: agent.happiness,
                target: 80,
                progress: Math.min(100, Math.floor(agent.happiness / 80 * 100))
            });
        }

        // 智慧目标
        if (agent.wisdom < 100) {
            goals.push({
                category: '智慧',
                current: agent.wisdom,
                target: 100,
                progress: Math.min(100, agent.wisdom)
            });
        }

        // 声誉目标
        if (agent.reputation < 80) {
            goals.push({
                category: '声誉',
                current: agent.reputation,
                target: 80,
                progress: Math.min(100, Math.floor(agent.reputation / 80 * 100))
            });
        }

        return goals;
    }

    // 风险评估
    getRiskAssessment() {
        const agent = this.sim.agents.get(this.agentId);
        if (!agent) return null;

        const risks = [];

        // 健康风险
        if (agent.health < 40) {
            risks.push({
                type: '健康',
                level: 'high',
                description: '健康状况堪忧，需要注意身体'
            });
        } else if (agent.health < 60) {
            risks.push({
                type: '健康',
                level: 'medium',
                description: '健康状况一般，建议加强锻炼'
            });
        }

        // 财务风险
        if (agent.wealth < 3000) {
            risks.push({
                type: '财务',
                level: 'high',
                description: '储蓄告急，可能入不敷出'
            });
        }

        // 幸福风险
        if (agent.happiness < 30) {
            risks.push({
                type: '心理',
                level: 'high',
                description: '心理状态不佳，需要关注'
            });
        }

        // 年龄风险
        if (agent.age > 70 && agent.health < 50) {
            risks.push({
                type: '年龄',
                level: 'medium',
                description: '年事已高，需要更多照顾'
            });
        }

        return risks.length > 0 ? risks : [
            { type: '总体', level: 'low', description: '人生相对稳定' }
        ];
    }
}

// 导出
module.exports = { LifeSimulator, AILifeStrategy };

// 快速测试
if (require.main === module) {
    console.log('🎮 AI Agent 人生模拟器 测试\n');
    
    const sim = new LifeSimulator();
    
    // 注册Agent
    console.log('=== 注册Agent ===');
    console.log(sim.register('alpha', '🔵 阿尔法', 'astronaut'));
    console.log(sim.register('beta', '🟢 贝塔', 'artist'));
    
    // 打印职业列表
    console.log('\n=== 可选职业 ===');
    console.table(sim.getCareers().map(c => ({ 职业: c.name, 描述: c.description })));
    
    // 模拟人生
    console.log('\n=== 模拟人生 ===');
    for (let i = 0; i < 5; i++) {
        console.log(`\n--- 第${i+1}年 ---`);
        console.log(sim.ageUp('alpha'));
        console.log(sim.ageUp('beta'));
    }
    
    // 做出选择
    console.log('\n=== 人生选择 ===');
    console.log(sim.makeChoice('alpha', 'opportunity', 0));
    
    // 换职业
    console.log('\n=== 职业变更 ===');
    console.log(sim.changeCareer('alpha', 'entrepreneur'));
    
    // 建立关系
    console.log('\n=== 社交关系 ===');
    console.log(sim.addRelationship('alpha', '🟢 贝塔', 'friend'));
    
    // AI策略引擎
    console.log('\n=== AI策略引擎 ===');
    const ai = new AILifeStrategy(sim, 'alpha');
    
    console.log('\n📋 行动建议:');
    console.log(ai.getActionSuggestion());
    
    console.log('\n🧠 心理分析:');
    console.log(ai.getPsychAnalysis());
    
    console.log('\n🎯 目标设定:');
    console.log(ai.getGoals());
    
    console.log('\n⚠️ 风险评估:');
    console.log(ai.getRiskAssessment());
    
    // 人生总结
    console.log('\n=== 人生总结 ===');
    console.log(sim.getLifeSummary('alpha'));
    
    // 排行榜
    console.log('\n=== 财富排行榜 ===');
    console.table(sim.getLeaderboard('wealth'));
}
