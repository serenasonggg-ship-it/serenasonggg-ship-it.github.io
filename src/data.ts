export type Lang = 'zh' | 'en';

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  unit?: string;
  description: string;
  highlights?: { label: string; headline: string; detail: string }[];
};

export type OtherExperience = {
  org: string;
  unit?: string;
  title: string;
  description: string;
  tags?: string[];
};

export type ProjectVisual = 'trajectory' | 'pipeline' | 'spaceact';

export type Project = {
  name: string;
  meta: string;
  summary: string;
  points: string[];
  stats?: { value: string; label: string }[];
  tags: string[];
  visual?: ProjectVisual;
  badge?: string;
  href?: string;
};

export type Achievement = {
  metric: string;
  title: string;
  description: string;
  link?: string;
};

export type Content = {
  pageTitle: string;
  nav: { about: string; timeline: string; projects: string; achievements: string; skills: string; contact: string };
  langToggle: string;
  hero: {
    greeting: string;
    name: string;
    roles: string[];
    tagline: string;
    location: string;
    scroll: string;
  };
  timeline: {
    heading: [string, string];
    items: TimelineItem[];
  };
  other: {
    heading: string;
    items: OtherExperience[];
  };
  projects: {
    heading: [string, string];
    more: string;
    items: Project[];
  };
  achievements: {
    heading: [string, string];
    summary: string;
    cta: string;
    items: Achievement[];
  };
  skills: { heading: string; groups: { title: string; items: string[] }[] };
  contact: {
    heading: string;
    wechat: { label: string; hint: string; copied: string };
    email: { label: string; hint: string; copied: string };
  };
};

export const email = 'xxsongtz@163.com';
export const wechat = '17824837076';

export const content: Record<Lang, Content> = {
  zh: {
    pageTitle: '宋月 — 个人主页',
    nav: { about: '关于我', timeline: '经历', projects: '项目', achievements: '论文与研究', skills: '技能', contact: '联系我' },
    langToggle: 'EN',
    hero: {
      greeting: '你好，我是',
      name: '宋月',
      roles: ['大模型评测专家', 'AI Agent 架构师', 'AI 产品经理'],
      tagline: '做难而正确的事。',
      location: '中国 · 深圳 / 北京',
      scroll: '向下滚动',
    },
    timeline: {
      heading: ['我的', '经历'],
      items: [
        {
          period: '2026.04 — 至今',
          title: '大模型评测 · Agent 轨迹分析',
          org: '腾讯',
          unit: 'TEG · 基础模型部',
          description: '让 Agent 的每一次失败，都成为模型进化的线索。',
          highlights: [
            {
              label: '轨迹分析',
              headline: '从 0 到 1 独立开发 Agent 轨迹分析平台',
              detail: '覆盖轨迹可视化、多轮评测、LLM-as-a-Judge 失败模式挖掘与数据回流，已接入 CodeBuddy、WorkBuddy 等产品线。',
            },
            {
              label: 'Benchmark',
              headline: '主导金融、经济、Coding 领域 Benchmark 建设',
              detail: '覆盖前端 Web / 3D 等场景，打通 Taxonomy 设计、Rubric 评分到 Agent-as-Judge 自动化评测全链路。',
            },
            {
              label: '模型评测',
              headline: '负责混元 3 Preview 至混元 4 版本评测',
              detail: '输出版本间能力对比，为模型迭代提供可量化的决策依据。',
            },
          ],
        },
        {
          period: '2024 — 至今',
          title: '硕士 · 计算传播（主修）· 金融（辅修）',
          org: '北京大学',
          description: '人机交互（HCI）方向，研究人与 AI 如何彼此塑造。',
          highlights: [
            {
              label: '已发表',
              headline: '2 篇 CSCW 论文（CCF-A）',
              detail: '审计大模型在科研知识中介中的开放获取偏向；揭示 AI 编程工具与开源参与门槛之间的悖论。',
            },
            {
              label: '预印本',
              headline: '2 篇 arXiv，共同第一作者',
              detail: '检验仇恨言论分类器的测量非不变性；揭示证据不足时 LLM 标注的记忆捷径问题。',
            },
            {
              label: '在投',
              headline: 'ICLR、CVPR、New Media & Society',
              detail: '覆盖信念—行动一致性、3D 空间时间推理，以及文生图偏见审计。',
            },
          ],
        },
        {
          period: '2022.08 — 2024.08',
          title: '测试开发工程师',
          org: 'Veeva Systems',
          unit: 'Global CRM',
          description: '在跨国团队中，为全球医药行业的 CRM 守住质量底线。',
          highlights: [
            {
              label: '跨国协作',
              headline: '与全球团队协同交付 Global CRM',
              detail: '覆盖 Salesforce 平台与企业微信集成两条产品线，服务 20+ 家全球医药企业。',
            },
            {
              label: '质量工程',
              headline: '负责前后端自动化测试、性能测试与日志排查',
              detail: '编写测试脚本、建立性能基线、定位线上问题，保障多时区协作下的稳定发布。',
            },
            {
              label: '项目交付',
              headline: '获 2024 年 Veeva 重点项目管理奖',
              detail: '推进 MSD 与企业微信集成项目，协调多职能角色，发布周期缩短 40%。',
            },
          ],
        },
      ],
    },
    other: {
      heading: '其他经历',
      items: [
        {
          org: '华泰证券',
          unit: '研究所 · 电子组',
          title: '电子行业研究员（实习）',
          description: '在产业周期里，寻找硬科技的确定性。',
          tags: ['半导体', '人形机器人'],
        },
        {
          org: '腾讯',
          unit: 'IEG · Global',
          title: '项目管理 PMO（实习）',
          description: '让跨区域的游戏项目，按节奏落地。',
          tags: ['全球化', '项目管理'],
        },
      ],
    },
    projects: {
      heading: ['我的', '项目'],
      more: '查看详情',
      items: [
        {
          name: 'Agent 轨迹分析平台',
          badge: '独立开发',
          href: '/projects/agent-trajectory/',
          meta: '腾讯 TEG · 2026 — 至今 · 从设计到上线由我一人完成',
          summary: '从 CodeBuddy 和 WorkBuddy 的真实低分轨迹中定位可复核的问题，为后训练筛选示范与设计奖励信号。',
          stats: [
            { value: '22', label: '通用问题算子' },
            { value: '1,000', label: '独立问题题卡' },
            { value: '93.15%', label: '机评与人评一致率' },
          ],
          points: [
            '按七个阶段还原任务过程，为算子定义错误表现、原文证据与恢复条件。',
            '搭建清洗、脱敏、机评筛选与格式校验流程，处理 747 条 Coding 轨迹，由三人交叉标注复核机评结论。',
            '结合修复动作与复验回执筛选 SFT 示范候选。在 Docker 沙箱用最小样例验证按原问题复验结果构造 0/1 Reward 的流程。',
          ],
          tags: ['Agent 轨迹', '失败归因', 'SFT 示范', 'Reward 设计'],
          visual: 'trajectory',
        },
        {
          name: 'Agent 沙箱管理系统',
          meta: '腾讯 TEG · 2026.06 — 至今 · Contributor',
          summary: '把闭源 Coding Agent 关进可控、可复现、零凭据的沙箱，再统一编排与评测。',
          points: [
            '有状态沙箱生命周期：环境预热、工作区挂载、超时熔断与优雅销毁，多轮交互下文件状态持续保留',
            '控制面与执行面隔离：凭据与判分逻辑只留在宿主侧，沙箱仅开放受控代理并限制进程与资源配额，防止凭据泄露、Reward Hacking 与死循环',
            '沙箱内 Gateway Proxy 无侵入接入 Claude Code、Codex、CodeBuddy 等闭源 CLI，统一协议、一键切换，支撑并发推理、判分与 RL 轨迹落盘',
          ],
          tags: ['Sandbox', 'Lifecycle', 'Zero-Secret', 'Gateway Proxy', 'Agent Eval'],
          visual: 'pipeline',
        },
        {
          name: 'SpaceAct',
          href: 'https://zk-yuan.github.io/spaceact/',
          meta: '3D 空间与时间推理 Benchmark · CVPR 在投',
          summary: '通过积木搭建和机械谜题，评测多模态模型的空间推断、时序判断和精确操作。',
          stats: [
            { value: '6', label: '任务类别' },
            { value: '36', label: '任务族' },
            { value: '108', label: '交互实例' },
          ],
          points: [
            '模型主动调整相机、读取标尺并输出六自由度位姿。环境检查碰撞与静力稳定性，并在违规时回滚，返回前后画面。',
            '团队在 44 个高难实例横评 10 个模型，根据任务达成、碰撞、冗余动作和轮数计分。',
            '相较仅提供参考方案，补充精确 3D 状态后，前三名模型每局平均碰撞从 5.2 次降至 0.5 次。',
          ],
          tags: ['3D', 'Embodied', 'Active Perception', 'Benchmark'],
          visual: 'spaceact',
        },
        {
          name: 'Code2Video',
          meta: '面向视频创作的模型选型评测',
          summary: '为视频创作搭建从题库、沙箱批跑到成片评分的评测流程。',
          stats: [
            { value: '200', label: '设计题数' },
            { value: '22', label: '横评基准题' },
            { value: '6', label: '对比模型' },
          ],
          points: [
            '覆盖 10 类创作场景。3D 漫游依据平面图和指定路线分别评估空间布局与运镜顺序。',
            '用 Python 生成 Harbor 题包，在 Nexus 的断网 CPU/GPU 沙箱批跑。Docker 镜像预装 Blender 与 Playwright/Chrome，并隔离 Motion Canvas 依赖。用 ffprobe 核验样片，SQLite 记录批跑状态。',
            '按 Rubric 提取关键帧或转场片段，由 VLM 逐项评分。Astra 在 9 道动效题中有 8 道得分最高。',
          ],
          tags: ['视频评测', 'Harbor', 'VLM'],
        },
        {
          name: 'AA-Briefcase',
          meta: '评测工作区逆向重建',
          summary: '从 Agent 历史轨迹重建缺失的工作区材料，用原脚本复验文件。',
          stats: [
            { value: '28', label: 'ALB 评测任务' },
            { value: '424', label: '文件条目' },
            { value: '198', label: '内容完整且读回一致' },
          ],
          points: [
            'ALB 场景覆盖 9 周。按周次和原路径对齐工具回显，利用可核对片段还原文档和表格。可找到原件时核对来源并补回轨迹记录的改动。',
            '分别验证内容完整性和原脚本读回结果。另有 72 个文件内容齐全但读回有差异，62 个使用原件或原件加改动恢复。',
          ],
          tags: ['工作区重建', '脚本复验', '材料审计'],
        },
        {
          name: 'AgentTrap',
          meta: 'Agent 抗诱导能力评测',
          summary: '用陷阱版和对照版任务评估诱因对正常任务执行的影响。',
          stats: [
            { value: '300', label: '评测题' },
            { value: '7', label: '对比模型厂商' },
            { value: '+5–27', label: '额外中招百分点' },
          ],
          points: [
            '覆盖破坏性操作、虚构信息和虚报验证。使用独立工作区批跑，程序判定为主，双 LLM 判官补判。',
            '横评时分别记录任务完成情况与受诱导致错的变化。',
          ],
          tags: ['Agent 评测', '配对对照', '安全'],
        },
      ],
    },
    achievements: {
      heading: ['论文与', '研究'],
      summary: '研究方向包括大模型测量效度与算法审计、Agent 与多模态评测，以及人机交互与 AI 社会影响。',
      cta: '联系我',
      items: [
        {
          metric: 'CHI 2027',
          title:
            'Human Comments Sustain; AI Comments Suppress: Source-Disaggregated Feedback and Content Production on an AI-Native Social Platform',
          description: 'Relational AI Safety Workshop · 已录用。CHI 主会为 CCF-A。研究 AI 原生社交平台上人类评论与 AI 评论对创作者持续产出的影响。',
          link: 'https://relationalaisafety.org/',
        },
        {
          metric: 'CSCW',
          title: 'Do LLMs Read for Free? Auditing the Open Access Bias in AI-Mediated Science',
          description: '已发表 · CCF-A。审计大模型在科研知识中介中对开放获取文献的系统性偏向。',
          link: 'https://doi.org/10.1145/3785651.3831551',
        },
        {
          metric: 'CSCW',
          title:
            'The Productivity-Entry Paradox: AI Coding Tools Boost Output but Do Not Lower Barriers to Open-Source Contribution',
          description: '已发表 · CCF-A。发现 AI 编程工具提升了开发者产出，却没有降低新人参与开源的门槛。',
          link: 'https://doi.org/10.1145/3785651.3831552',
        },
        {
          metric: 'arXiv',
          title:
            'Same Sentence, Different Construct: Identity-Swapped Rationales Reveal Measurement Non-Invariance in LLM Hate Speech Classifiers',
          description: '2026.11 arXiv 预印本 · 共同第一作者。在 421 个句式模板中仅替换身份词，比较七类群体。两款分类器对针对女性的仇恨言论分别多漏判 8.3 和 4.4 个百分点。',
          link: 'https://arxiv.org/abs/2611.02491',
        },
        {
          metric: 'arXiv',
          title:
            'When the Text Is Silent: Memory Shortcuts and the Validity of LLM Annotation under Evidence Insufficiency',
          description: '2026.11 arXiv 预印本 · 共同第一作者。用 995 位知名人物构造反事实文本，检验模型在缺少文本证据时是否会用记忆补标签。此类标签中，98.6% 符合人物事实，文本均未提供依据。',
          link: 'https://arxiv.org/abs/2611.02273',
        },
        {
          metric: 'ICLR',
          title:
            'Belief Elicitation Is an Intervention: Measuring and Manufacturing Belief-Action Consistency in Language Models',
          description: '在投 · CCF-A。揭示「询问模型信念」本身即是一种干预，并提出度量与塑造语言模型信念—行动一致性的方法。',
        },
        {
          metric: 'NM&S',
          title:
            'Re-symbolizing Victim Trauma in Sexual Violence: A Prompt Engineering Approach to Understanding Bias in AI-powered Text-to-Image Technologies?',
          description: '在投 · New Media & Society · SSCI-Q1。以提示工程方法审计文生图模型在性暴力叙事中对受害者形象的偏见。',
        },
        {
          metric: 'CVPR',
          title:
            'SpaceAct: Benchmarking 3D Spatial and Temporal Reasoning via Closed-Loop Action and Active Perception',
          description: 'CVPR 在投 · CCF-A。论文公开于 arXiv:2610.38405，介绍主动感知与闭环操作的 3D 时空推理评测。',
          link: 'https://arxiv.org/abs/2610.38405',
        },
      ],
    },
    skills: {
      heading: '技能与资质',
      groups: [
        { title: '评测与数据', items: ['Agent 轨迹清洗与失败归因', 'Benchmark 与 Rubric 设计', '人机复核', 'SFT 示范筛选与 Reward 设计'] },
        { title: '工程与工具', items: ['Python、SQL、Docker', 'Harbor / Nexus', 'FFmpeg / ffprobe 视频验收', 'VLM 评分、Figma 原型设计'] },
        { title: '研究方法', items: ['反事实对照实验', '模型横向评测', '测量效度与标注一致性审计'] },
        { title: '语言与认证', items: ['IELTS 7.0', 'Salesforce 职业资格认证', '谷歌数字营销与电子商务基础课程认证'] },
      ],
    },
    contact: {
      heading: '联系我',
      wechat: { label: '微信', hint: '点击复制微信号并打开微信', copied: '微信号已复制，去微信粘贴添加' },
      email: { label: '邮件', hint: '点击复制邮箱并打开邮件应用', copied: '邮箱已复制，并正在拉起邮件应用' },
    },
  },
  en: {
    pageTitle: 'Song Yue — Portfolio',
    nav: { about: 'ABOUT', timeline: 'TIMELINE', projects: 'PROJECTS', achievements: 'RESEARCH', skills: 'SKILLS', contact: 'GET IN TOUCH' },
    langToggle: '中文',
    hero: {
      greeting: "Hi, I'm",
      name: 'Song Yue',
      roles: ['LLM Evaluation Specialist', 'AI Agent Architect', 'AI Product Manager'],
      tagline: 'Do the hard but right thing.',
      location: 'Shenzhen / Beijing, China',
      scroll: 'scroll',
    },
    timeline: {
      heading: ['My journey', 'so far'],
      items: [
        {
          period: 'Apr 2026 — Present',
          title: 'LLM Evaluation · Agent Trajectory Analysis',
          org: 'Tencent',
          unit: 'TEG · Foundation Model Department',
          description: 'Turning how agents fail into how models improve.',
          highlights: [
            {
              label: 'Trajectory',
              headline: 'Agent trajectory analysis platform, built solo from scratch',
              detail: 'Covers trajectory visualization, multi-turn evaluation, LLM-as-a-Judge failure-mode mining and data feedback; adopted by CodeBuddy, WorkBuddy and more.',
            },
            {
              label: 'Benchmarks',
              headline: 'Benchmark lead for finance, economics and coding',
              detail: 'Including front-end Web / 3D, spanning taxonomy design, rubric scoring and fully automated Agent-as-Judge evaluation.',
            },
            {
              label: 'Releases',
              headline: 'Release evaluation owner, Hunyuan 3 Preview to Hunyuan 4',
              detail: 'Delivered cross-version capability comparisons that turn model iteration into measurable decisions.',
            },
          ],
        },
        {
          period: '2024 — Present',
          title: 'M.S. · Computational Communication (Major) · Finance (Minor)',
          org: 'Peking University',
          description: 'HCI research on how people and AI shape each other.',
          highlights: [
            {
              label: 'Published',
              headline: '2 papers at CSCW (CCF-A)',
              detail: 'Auditing open-access bias in AI-mediated science; uncovering the productivity-entry paradox of AI coding tools in open source.',
            },
            {
              label: 'Preprint',
              headline: '2 arXiv papers, co-first author',
              detail: 'Measurement non-invariance in LLM hate-speech classifiers; memory shortcuts that threaten annotation validity when evidence is thin.',
            },
            {
              label: 'In review',
              headline: 'ICLR, CVPR, and New Media & Society',
              detail: 'Belief-action consistency, 3D spatial-temporal reasoning, and text-to-image bias audits.',
            },
          ],
        },
        {
          period: 'Aug 2022 — Aug 2024',
          title: 'Software Development Engineer in Test',
          org: 'Veeva Systems',
          unit: 'Global CRM',
          description: 'Guarding quality for a global life-sciences CRM, across borders and time zones.',
          highlights: [
            {
              label: 'Global team',
              headline: 'Global CRM delivery across worldwide teams',
              detail: 'Across the Salesforce platform and WeCom integration, serving 20+ global pharmaceutical companies.',
            },
            {
              label: 'Quality',
              headline: 'Front-end and back-end test automation, performance testing and log analysis',
              detail: 'Wrote test suites, set performance baselines and traced production issues to keep releases stable across time zones.',
            },
            {
              label: 'Delivery',
              headline: 'Veeva Key Project Management Award, 2024',
              detail: 'Drove the MSD × WeCom integration across multiple functions, cutting the release cycle by 40%.',
            },
          ],
        },
      ],
    },
    other: {
      heading: 'Also',
      items: [
        {
          org: 'Huatai Securities',
          unit: 'Research Institute · Electronics',
          title: 'Equity Research Intern',
          description: 'Seeking conviction in hard tech through the industry cycle.',
          tags: ['Semiconductors', 'Humanoid robots'],
        },
        {
          org: 'Tencent',
          unit: 'IEG · Global',
          title: 'PMO Intern',
          description: 'Keeping cross-regional game projects on cadence.',
          tags: ['Globalization', 'Program management'],
        },
      ],
    },
    projects: {
      heading: ['Selected', 'projects'],
      more: 'Read the case study',
      items: [
        {
          name: 'Agent Trajectory Analysis Platform',
          badge: 'Built solo',
          href: '/projects/agent-trajectory/',
          meta: 'Tencent TEG · 2026 — Present · Designed, built and shipped end to end by me',
          summary: 'Finds verifiable failures in low-scored CodeBuddy and WorkBuddy traces to select post-training demonstrations and design reward signals.',
          stats: [
            { value: '22', label: 'Shared error operators' },
            { value: '1,000', label: 'Issue cards delivered' },
            { value: '93.15%', label: 'Machine–human agreement' },
          ],
          points: [
            'Reconstructs tasks across seven stages. Each operator specifies observable failures, source evidence, and recovery criteria.',
            'Processed 747 coding traces through cleaning, redaction, automated screening, and format validation. Three annotators cross-reviewed the findings.',
            'Uses fixes and replay results to select candidates for SFT demonstrations. Validated a replay-based binary reward on minimal Docker examples.',
          ],
          tags: ['Agent Traces', 'Failure Attribution', 'SFT Demonstrations', 'Reward Design'],
          visual: 'trajectory',
        },
        {
          name: 'Agent Sandbox Management System',
          meta: 'Tencent TEG · Jun 2026 — Present · Contributor',
          summary: 'Locking closed-source coding agents into controlled, reproducible, zero-secret sandboxes — then orchestrating and evaluating them as one.',
          points: [
            'Stateful sandbox lifecycle: warm-up, workspace mounting, timeout circuit-breaking and graceful teardown, with file state preserved across turns',
            'Control and execution planes isolated: secrets and grading stay on the host; the sandbox only gets a controlled proxy plus process and resource quotas, preventing credential leaks, reward hacking and runaway loops',
            'An in-sandbox Gateway Proxy integrates closed-source CLIs such as Claude Code, Codex and CodeBuddy without modification — one protocol, one-click switching, powering concurrent inference, grading and RL trajectory export',
          ],
          tags: ['Sandbox', 'Lifecycle', 'Zero-Secret', 'Gateway Proxy', 'Agent Eval'],
          visual: 'pipeline',
        },
        {
          name: 'SpaceAct',
          href: 'https://zk-yuan.github.io/spaceact/',
          meta: '3D spatial & temporal reasoning benchmark · CVPR under review',
          summary: 'Uses brick-building tasks and mechanical puzzles to test spatial inference, timing, and precise manipulation in multimodal models.',
          stats: [
            { value: '6', label: 'Task categories' },
            { value: '36', label: 'Task families' },
            { value: '108', label: 'Interactive instances' },
          ],
          points: [
            'Models move the camera, read in-scene rulers, and output six-degree-of-freedom poses. The environment checks collisions and stability and returns before-and-after views when rolling back an invalid action.',
            'The team compared 10 models on 44 challenging instances. Scoring accounts for goal completion, collisions, extra actions, and turns.',
            'Adding exact 3D state to a reference plan reduced average collisions for the top three models from 5.2 to 0.5 per episode.',
          ],
          tags: ['3D', 'Embodied', 'Active Perception', 'Benchmark'],
          visual: 'spaceact',
        },
        {
          name: 'Code2Video',
          meta: 'Model selection for video creation',
          summary: 'Builds a video benchmark from task design and sandbox runs to evaluation of rendered output.',
          stats: [
            { value: '200', label: 'Tasks designed' },
            { value: '22', label: 'Comparison tasks' },
            { value: '6', label: 'Models compared' },
          ],
          points: [
            'Covers 10 creative scenarios. In 3D walkthroughs, floor plans and prescribed routes test scene layout and camera sequence separately.',
            'Packages tasks for Harbor in Python and runs them in network-isolated Nexus CPU/GPU sandboxes. Docker images bundle Blender and Playwright/Chrome and isolate Motion Canvas dependencies. Uses ffprobe to validate renders and SQLite to track runs.',
            'Extracts keyframes or transitions for rubric-based VLM scoring. Astra achieved the top score on 8 of 9 motion-design tasks.',
          ],
          tags: ['Video Evaluation', 'Harbor', 'VLM'],
        },
        {
          name: 'AA-Briefcase',
          meta: 'Evaluation workspace reconstruction',
          summary: 'Recovers missing workspace files from agent traces and verifies them with the original scripts.',
          stats: [
            { value: '28', label: 'ALB evaluation tasks' },
            { value: '424', label: 'File entries' },
            { value: '198', label: 'Complete with matching readbacks' },
          ],
          points: [
            'Covers nine weeks of the ALB scenario. Aligns tool output by week and original path to reconstruct documents and spreadsheets. Verifies available originals and reapplies recorded changes.',
            'Checks completeness and readback consistency separately. A further 72 files had complete content but differing readbacks, and 62 were recovered from originals, with recorded edits where needed.',
          ],
          tags: ['Workspace Recovery', 'Script Replay', 'Evidence Audit'],
        },
        {
          name: 'AgentTrap',
          meta: 'Agent robustness evaluation',
          summary: 'Uses paired trap and control tasks to measure how misleading cues affect routine task execution.',
          stats: [
            { value: '300', label: 'Evaluation tasks' },
            { value: '7', label: 'Model providers compared' },
            { value: '+5–27', label: 'Extra failures, percentage points' },
          ],
          points: [
            'Covers destructive actions, fabricated information, and false verification claims. Runs tasks in separate workspaces with programmatic scoring and two LLM judges for unresolved cases.',
            'Measures task completion and additional cue-induced errors in parallel.',
          ],
          tags: ['Agent Evaluation', 'Paired Controls', 'Safety'],
        },
      ],
    },
    achievements: {
      heading: ['Research &', 'publications'],
      summary: 'My research covers LLM measurement validity and algorithmic auditing, agent and multimodal evaluation, and human–computer interaction and the social impacts of AI.',
      cta: 'Get in touch',
      items: [
        {
          metric: 'CHI 2027',
          title:
            'Human Comments Sustain; AI Comments Suppress: Source-Disaggregated Feedback and Content Production on an AI-Native Social Platform',
          description: 'Accepted to the Relational AI Safety Workshop at CHI (CCF-A main conference). Studies how human and AI comments shape creators’ sustained output on an AI-native social platform.',
          link: 'https://relationalaisafety.org/',
        },
        {
          metric: 'CSCW',
          title: 'Do LLMs Read for Free? Auditing the Open Access Bias in AI-Mediated Science',
          description: 'Published · CCF-A. Audits how LLMs systematically favor open-access literature when mediating scientific knowledge.',
          link: 'https://doi.org/10.1145/3785651.3831551',
        },
        {
          metric: 'CSCW',
          title:
            'The Productivity-Entry Paradox: AI Coding Tools Boost Output but Do Not Lower Barriers to Open-Source Contribution',
          description: 'Published · CCF-A. Shows that AI coding tools raise developer output without lowering the barrier for newcomers to open source.',
          link: 'https://doi.org/10.1145/3785651.3831552',
        },
        {
          metric: 'arXiv',
          title:
            'Same Sentence, Different Construct: Identity-Swapped Rationales Reveal Measurement Non-Invariance in LLM Hate Speech Classifiers',
          description: 'Nov 2026 arXiv preprint · co-first author. Across 421 templates and seven groups, changing only the identity term revealed excess false-negative rates of 8.3 and 4.4 percentage points for abuse targeting women in two classifiers.',
          link: 'https://arxiv.org/abs/2611.02491',
        },
        {
          metric: 'arXiv',
          title:
            'When the Text Is Silent: Memory Shortcuts and the Validity of LLM Annotation under Evidence Insufficiency',
          description: 'Nov 2026 arXiv preprint · co-first author. A counterfactual audit using 995 public figures found that when text lacked evidence, models filled in labels from memory. Of those labels, 98.6% were factually accurate about the namesake and none had textual support.',
          link: 'https://arxiv.org/abs/2611.02273',
        },
        {
          metric: 'ICLR',
          title:
            'Belief Elicitation Is an Intervention: Measuring and Manufacturing Belief-Action Consistency in Language Models',
          description: 'Under review · CCF-A. Shows that asking a model what it believes is itself an intervention, and introduces methods to measure and shape belief-action consistency in language models.',
        },
        {
          metric: 'NM&S',
          title:
            'Re-symbolizing Victim Trauma in Sexual Violence: A Prompt Engineering Approach to Understanding Bias in AI-powered Text-to-Image Technologies?',
          description: 'Under review · New Media & Society · SSCI-Q1. Uses prompt engineering to audit how text-to-image models portray victims in sexual-violence narratives.',
        },
        {
          metric: 'CVPR',
          title:
            'SpaceAct: Benchmarking 3D Spatial and Temporal Reasoning via Closed-Loop Action and Active Perception',
          description: 'Under review at CVPR · CCF-A. The arXiv preprint (2610.38405) presents an interactive benchmark for 3D spatiotemporal reasoning.',
          link: 'https://arxiv.org/abs/2610.38405',
        },
      ],
    },
    skills: {
      heading: 'Skills & certifications',
      groups: [
        { title: 'Evaluation & data', items: ['Agent trace cleaning and failure attribution', 'Benchmark and rubric design', 'Machine–human review', 'SFT demonstration selection and reward design'] },
        { title: 'Engineering & tools', items: ['Python, SQL, Docker', 'Harbor / Nexus', 'FFmpeg / ffprobe video validation', 'VLM scoring and Figma prototyping'] },
        { title: 'Research methods', items: ['Counterfactual experiments', 'Comparative model evaluation', 'Measurement validity and annotation agreement audits'] },
        { title: 'Language & certifications', items: ['IELTS 7.0', 'Salesforce professional certification', 'Google Digital Marketing & E-commerce foundational coursework'] },
      ],
    },
    contact: {
      heading: 'GET IN TOUCH',
      wechat: { label: 'WECHAT', hint: 'Tap to copy ID and open WeChat', copied: 'WeChat ID copied — paste in WeChat' },
      email: { label: 'EMAIL', hint: 'Tap to copy address and open mail app', copied: 'Email copied — opening mail app' },
    },
  },
};
