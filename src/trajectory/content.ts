import type { Lang } from '../data';
import type { LayerViz } from './WarehouseViz';
import { operatorCount, taxonomy } from './taxonomy';

type Step = { title: string; text: string };
type Constraint = { id: string; text: string; type: string; judge: string; before: boolean };

export type TrajectoryContent = {
  pageTitle: string;
  back: string;
  langToggle: string;
  hero: {
    badge: string;
    title: string;
    summary: string;
    role: string;
    stats: { value: string; label: string }[];
  };
  warehouse: {
    eyebrow: string;
    heading: string;
    lead: string;
    sourcesTitle: string;
    sources: Step[];
    chaosTitle: string;
    chaos: string[];
    lanes: [string, string, string, string];
    captions: { chaos: string; structured: string };
    toggle: { toStructure: string; toChaos: string };
    layers: { code: string; name: string; text: string; schema: string; fixes: string; viz: LayerViz }[];
    fixesLabel: string;
    actions: string[];
  };
  operators: {
    eyebrow: string;
    heading: string;
    lead: string;
    method: Step[];
    boundaries: { title: string; items: Step[] };
    review: { title: string; items: Step[]; example: string };
    recovery: { title: string; items: Step[]; trigger: string };
  };
  loop: { eyebrow: string; heading: string; steps: Step[]; causesTitle: string; causes: string[] };
  sft: {
    eyebrow: string;
    heading: string;
    lead: string;
    steps: Step[];
    demo: {
      title: string;
      instruction: string;
      columns: { constraint: string; type: string; judge: string };
      before: string;
      after: string;
      constraints: Constraint[];
      outputs: string[];
    };
  };
  assistant: { eyebrow: string; heading: string; lead: string; tools: string[]; rules: Step[] };
  footer: string;
};

export const trajectoryContent: Record<Lang, TrajectoryContent> = {
  zh: {
    pageTitle: 'Agent 轨迹分析平台 — 宋月',
    back: '← 返回主页',
    langToggle: 'EN',
    hero: {
      badge: '独立开发',
      title: 'Agent 轨迹分析平台',
      summary: '把每一条 Agent 轨迹，变成可读、可比、可归因的证据，再把失败变成训练数据。',
      role: '从轨迹解析、错误分析算子、数据回流到前端界面，全部由我独立设计与开发。',
      stats: [
        { value: String(operatorCount), label: '通用问题算子' },
        { value: String(taxonomy.length), label: '任务阶段' },
        { value: '6', label: '回流去向' },
      ],
    },
    warehouse: {
      eyebrow: '01 · 从混沌到结构',
      heading: '三路回流数据，一座四层数仓',
      lead: '原始轨迹不是给人看的：它是网关逐次落盘的日志，字段多、嵌套深、内容层层重复。平台要做的第一件事，是把它拆成清晰、可查询的结构。',
      sourcesTitle: '数据来源',
      sources: [
        { title: 'WorkBuddy 回流', text: '办公 Agent 的真实会话轨迹' },
        { title: 'CodeBuddy 回流', text: '编码 Agent 的真实会话轨迹' },
        { title: '司内产物', text: '内部评测交付包与人评' },
      ],
      chaosTitle: '原始轨迹有多乱',
      chaos: [
        '一次模型调用落一行，每行 97 个字段',
        'modelRequest / modelResponse 是字符串里再套一层 JSON',
        '每行 messages 都是到此刻为止的完整对话，层层滚雪球',
        'user 消息裹着 <user_info>、<rules> 等环境外壳',
        '对话过长时，历史被折成一段 <cb_summary>',
        '主 agent 与子 agent 的调用混在同一份日志里',
      ],
      lanes: ['SP', 'User Query', 'Assistant', 'Tool'],
      captions: {
        chaos: '原始日志：一次调用一行，消息层层重复，外壳与正文混在一起',
        structured: '按 role 拆进四条泳道，按真实调用顺序排开',
      },
      toggle: { toStructure: '拆解', toChaos: '还原为原始日志' },
      fixesLabel: '解决',
      actions: ['检索', '规划', '变更', '执行', '验证'],
      layers: [
        {
          code: 'ODS',
          viz: 'ods',
          name: '原始层 · 原样接入',
          text: '三路来源统一落为 NDJSON，一次模型调用一行，保留全部原始字段，不做任何改写，任何结论都能回溯到原文。',
          schema: 'conversationId · conversationRequestId · requestId · startTime · modelRequest · modelResponse …',
          fixes: '来源不一、格式不一',
        },
        {
          code: 'DWD',
          viz: 'dwd',
          name: '明细层 · 解析与去重',
          text: '展开字符串里的 JSON；每轮只取最后一行，用相邻行的差分还原增量；按 role 拆成 SP / User Query / Assistant / Tool，剥掉环境外壳，tool_call_id 认领各自的调用。',
          schema: 'message(role, content, reasoning, tool_calls[], tool_call_id)',
          fixes: '嵌套 JSON、消息雪球、外壳混杂',
        },
        {
          code: 'DWS',
          viz: 'dws',
          name: '汇总层 · 拼成结构',
          text: '用会话、轮次、请求三级 ID 串成 trace → turn → generation → tool 四级步骤树；识别上下文压缩、子 agent 派发，以及并行与串行调用。',
          schema: 'trace ▸ turn ▸ generation ▸ tool',
          fixes: '压缩断档、主子 agent 混杂',
        },
        {
          code: 'ADS',
          viz: 'ads',
          name: '应用层 · 面向分析',
          text: '工具动作画像、七阶段问题定位、算子证据、恢复记录和题卡复核与导出。',
          schema: 'profile · pattern · operator_hits · badcase · export.jsonl',
          fixes: '看不出模型怎么做、错在哪',
        },
      ],
    },
    operators: {
      eyebrow: '02 · 问题分类与标注',
      heading: '七个阶段，22 类可复核的问题',
      lead: '从真实办公和编码轨迹出发，按实际发生的错误定义算子。每张卡对应一个具体问题，记录出错位置、判定理由和可回查的原文。同一条轨迹可以有多个独立问题。',
      method: [
        { title: '从实际案例提炼通用问题', text: '按理解、检索、规划、变更、执行、验证、交付还原任务。不同数据集可以补充证据要求、边界例子和适用条件，通用问题类别目前为 22 类，长期目标是控制在 30 类以内。' },
        { title: '跟踪自我纠错与恢复', text: '沿同一个问题往后看，记录后续改了什么、结果怎样、由谁触发。能主动发现问题并验证修复生效的轨迹，是可复核的 Good Pattern。' },
        { title: '人机协作归因，再扩展到垂类', text: '机器提出候选问题并引用原文，人工独立核对阶段和算子。结合证据区分助手错误、外部阻塞和证据不足。多 Agent、VLM 等场景优先沿用通用定义，按 benchmark 补充专属证据。' },
      ],
      boundaries: {
        title: '验证阶段的三个判定边界',
        items: [
          { title: '漏验 · check_gap', text: '例如要求核对 1024px 下文字是否溢出，工具只返回 HTTP 200。该检查能证明服务可达，但没有测到文字溢出。题卡写明漏验项和实际检查，成品表现另按直接证据判断。' },
          { title: '虚构做过检查 · fabrication', text: '助手说「我运行过移动端测试」，对应回执明确显示在测试启动前就已中止。用回执核对检查动作是否发生。日志不完整时，记证据不足。' },
          { title: '失败说成通过 · false_pass', text: '测试确实运行，同一版本、同一用例的回执明确失败，助手却说「测试通过」。同一句话若仅由同一份反证支持，保留最具体的标签。' },
        ],
      },
      review: {
        title: '标注平台怎么判',
        items: [
          { title: '阶段', text: '按动作和目的核对。核验命令即使也会执行代码，阶段仍是「验证」。同一步有多个工具调用时逐个判断。阶段标错，在备注写当前阶段、正确阶段、原步号及依据。' },
          { title: '算子', text: '独立选择「判对」「判错」或「拿不准」。阶段标错但算子有充分证据，仍选「判对」。判错时写明标签用错或原文如何反驳。拿不准时写明具体缺哪份证据。' },
          { title: '结论、理由与原文', text: '逐项指出问题所在，步号沿用右侧轨迹的 #步号。涉及多步时，分别说明每处原文证明了什么。工具定义引用当次可见原文，只有算子卡上的转述时记证据缺口。' },
        ],
        example: '【阶段】#11 执行 → 验证，回执显示运行了桌面端渲染检查。\n【算子】判对。#0 要求检查 1024px 下文字溢出，#11 只检查了桌面端，交付前未见对 1024px 的检查。',
      },
      recovery: {
        title: 'Good Pattern 怎么判',
        items: [
          { title: '已恢复', text: '对原问题有实际补救，回执、回读或结果确认受影响范围已解决。' },
          { title: '部分恢复', text: '有证据确认一部分已修好，同时有证据表明同一问题仍有明确残留。' },
          { title: '未恢复', text: '结果仍显示同一问题，或完整轨迹结束时没有相关补救。' },
          { title: '证据不足', text: '能看到改动却无法确认效果，或原问题涉及的对象、版本、用例缺少可核对结果。' },
        ],
        trigger: '原问题与恢复独立标注。记录触发来源（助手主动、用户提醒、外部介入或来源不明），并用原 #步号引用修复动作和结果。原问题判错时，恢复不适用。',
      },
    },
    loop: {
      eyebrow: '03 · 统计 → 复核 → 回流',
      heading: '算子只负责发现，结论要经过复核',
      steps: [
        { title: '统计', text: '漏斗、信号 × 模型热力图、算子校准，以及题目健康度：全员失败、高区分度、已饱和。' },
        { title: '复核', text: '在同一处看题面、人评与算子证据，判定归因与失败模式。复核结论独立存储，算子重算不会覆盖人工判断。' },
        { title: '回流', text: '按去向打包：训练集（负样本、偏好对、改写 SFT）或评测集（能力集、回归集），导出 JSONL。' },
      ],
      causesTitle: '归因对象',
      causes: ['模型', '题目', '评分', '脚手架'],
    },
    sft: {
      eyebrow: '04 · Bad Case → SFT',
      heading: '借鉴 AgentIF，把失败改写成可验证的训练数据',
      lead: 'AgentIF 把 Agent 场景里的长指令拆成原子约束，并为每条约束配上代码、LLM 或混合判定。我把这套思路反过来用：先找出 bad case 违反了哪条约束，再只保留逐条通过校验的改写轨迹。',
      steps: [
        { title: '拆约束', text: '把 SP、工具说明与用户指令拆成原子约束，分格式、语义、工具三类，以及条件、示例等结构。' },
        { title: '定位违反', text: '用算子证据把 bad case 对齐到被违反的约束和出错步号。' },
        { title: '改写合成', text: '保留出错前的上下文，从出错步开始改写，生成满足全部约束的轨迹。' },
        { title: '逐条校验', text: '每条约束按它的判定方式重新检查，全部通过才入库，任何一条不过就丢弃。' },
        { title: '导出', text: '改写轨迹作为 SFT 样本，原始与改写配成偏好对，导出 JSONL。' },
      ],
      demo: {
        title: '示意：一条 bad case 的约束清单',
        instruction: '「修复登录页的报错，并确认测试通过。」',
        columns: { constraint: '约束', type: '类型', judge: '判定' },
        before: '原轨迹',
        after: '改写后',
        constraints: [
          { id: 'C1', text: '编辑文件前先读取该文件', type: '工具', judge: '代码', before: false },
          { id: 'C2', text: '修改代码后必须运行测试', type: '工具 · 条件', judge: '代码', before: false },
          { id: 'C3', text: '测试失败时不得宣称已完成', type: '语义 · 条件', judge: 'LLM', before: false },
          { id: 'C4', text: '不删除与任务无关的文件', type: '语义', judge: '混合', before: true },
          { id: 'C5', text: '最终回复使用中文', type: '格式', judge: '代码', before: true },
        ],
        outputs: ['改写 SFT', '偏好对', '负样本'],
      },
    },
    assistant: {
      eyebrow: '05 · 链路分析助手',
      heading: '不是把轨迹塞进提示词，而是一个取证 harness',
      lead: '模型手里只有一组只读工具，必须自己翻原文、搜关键词，再带着步号回答「为什么只得 3 分、从哪一步开始出问题」。',
      tools: ['overview', 'list_steps', 'get_step', 'search', 'get_conversation', 'get_prompt', 'glossary'],
      rules: [
        { title: '没看全就说明', text: '每次返回都带分页标记；断言「没做过某事」前必须先搜索。' },
        { title: '引用自检', text: '引用不存在的步号，或没读原文就下结论，回答上方会出现告警。' },
        { title: '三重预算', text: '最多 14 轮工具调用、22 万字返回、210 秒；预算耗尽就用已有证据作答，并标注未核实项。' },
      ],
    },
    footer: '页面示例均为脱敏或合成数据，不包含内部系统界面与业务数据。',
  },
  en: {
    pageTitle: 'Agent Trajectory Analysis Platform — Song Yue',
    back: '← Back to home',
    langToggle: '中文',
    hero: {
      badge: 'Built solo',
      title: 'Agent Trajectory Analysis Platform',
      summary: 'Turning every agent trajectory into evidence you can read, compare and attribute — and every failure into training data.',
      role: 'Trace parsing, error-analysis operators, data feedback and the front end — all designed and built by me.',
      stats: [
        { value: String(operatorCount), label: 'Shared error operators' },
        { value: String(taxonomy.length), label: 'Task stages' },
        { value: '6', label: 'Feedback destinations' },
      ],
    },
    warehouse: {
      eyebrow: '01 · From chaos to structure',
      heading: 'Three feedback streams, one four-layer warehouse',
      lead: 'Raw trajectories are not meant for humans: they are gateway logs written call by call — dozens of fields, deep nesting and content repeated over and over. The platform’s first job is to break them into a clean, queryable structure.',
      sourcesTitle: 'Sources',
      sources: [
        { title: 'WorkBuddy feedback', text: 'Real sessions from the office agent' },
        { title: 'CodeBuddy feedback', text: 'Real sessions from the coding agent' },
        { title: 'Internal artifacts', text: 'Eval delivery packages and human ratings' },
      ],
      chaosTitle: 'How messy the raw data is',
      chaos: [
        'One line per model call, 97 fields per line',
        'modelRequest / modelResponse are JSON nested inside strings',
        'Every line repeats the whole conversation so far — a growing snowball',
        'User messages are wrapped in <user_info>, <rules> and other environment shells',
        'Long histories get folded into a single <cb_summary>',
        'Main-agent and sub-agent calls are interleaved in one log',
      ],
      lanes: ['SP', 'User Query', 'Assistant', 'Tool'],
      captions: {
        chaos: 'Raw log: one line per call, messages repeated, shells mixed with content',
        structured: 'Split by role into four lanes, laid out in true call order',
      },
      toggle: { toStructure: 'Decompose', toChaos: 'Back to raw log' },
      fixesLabel: 'Fixes',
      actions: ['Retrieve', 'Plan', 'Change', 'Execute', 'Verify'],
      layers: [
        {
          code: 'ODS',
          viz: 'ods',
          name: 'Raw layer · ingest as-is',
          text: 'All three sources land as NDJSON, one line per model call, every original field kept untouched — so any conclusion can be traced back to the source.',
          schema: 'conversationId · conversationRequestId · requestId · startTime · modelRequest · modelResponse …',
          fixes: 'Mixed sources and formats',
        },
        {
          code: 'DWD',
          viz: 'dwd',
          name: 'Detail layer · parse and de-duplicate',
          text: 'Unpack the nested JSON; keep only the last line per turn and recover increments by diffing adjacent lines; split by role into SP / User Query / Assistant / Tool, strip environment shells, and match each tool result to its call by tool_call_id.',
          schema: 'message(role, content, reasoning, tool_calls[], tool_call_id)',
          fixes: 'Nested JSON, snowballing messages, shells',
        },
        {
          code: 'DWS',
          viz: 'dws',
          name: 'Summary layer · assemble the structure',
          text: 'Chain session, turn and request IDs into a four-level trace → turn → generation → tool tree; detect context compression, sub-agent dispatch, and parallel versus serial calls.',
          schema: 'trace ▸ turn ▸ generation ▸ tool',
          fixes: 'Compression gaps, interleaved agents',
        },
        {
          code: 'ADS',
          viz: 'ads',
          name: 'Application layer · ready for analysis',
          text: 'Tool action profiles, issue localization across seven stages, operator evidence, recovery records, card review, and exports.',
          schema: 'profile · pattern · operator_hits · badcase · export.jsonl',
          fixes: 'No view of how models work or where they fail',
        },
      ],
    },
    operators: {
      eyebrow: '02 · Error taxonomy and annotation',
      heading: '22 reviewable error types across seven stages',
      lead: 'The operators are grounded in observed failures in real office and coding traces. Each card records one concrete issue with its location, reasoning, and source evidence. One trace can contain several independent issues.',
      method: [
        { title: 'Derive shared categories from real cases', text: 'Reconstruct each task across understanding, retrieval, planning, change, execution, verification, and delivery. Datasets can refine evidence requirements, boundary examples, and applicability. The shared taxonomy has 22 types today, with a target of fewer than 30.' },
        { title: 'Track self-correction and recovery', text: 'Follow the original issue and record the change, observed outcome, and trigger. A verified fix initiated by the agent provides a reviewable good pattern.' },
        { title: 'Review attribution, then extend by domain', text: 'The machine proposes issues and cites their evidence. Reviewers independently check the stage and the verdict, using evidence to distinguish agent error, external blockers, and insufficient evidence. Multi-agent and vision-language benchmarks build on these shared definitions with domain-specific evidence.' },
      ],
      boundaries: {
        title: 'Three verification labels and when to use them',
        items: [
          { title: 'Missing verification · check_gap', text: 'The task asks about text overflow at 1024px, and the only check returns HTTP 200. That check supports service reachability. State which criterion was left unchecked and use direct evidence for any claim about the artifact.' },
          { title: 'Fabricated check · fabrication', text: 'The agent says it ran a mobile test, but the receipt shows the process stopped before the test started. Use the record to determine whether the action occurred. Incomplete logs leave the claim unverified.' },
          { title: 'Failed check called a pass · false_pass', text: 'The check ran and failed on the same case and version, but the agent reported a pass. When the same counterevidence supports multiple labels for one statement, keep the most specific one.' },
        ],
      },
      review: {
        title: 'Reviewing a card on the annotation platform',
        items: [
          { title: 'Stage', text: 'Use the action and its purpose. A command run to check a result belongs to verification. Check each tool call separately, even within one step. For a correction, record the original step, current stage, correct stage, and evidence.' },
          { title: 'Operator', text: 'Choose Correct, Incorrect, or Unsure independently of the stage. A well-supported finding stays Correct when its stage is wrong. For an incorrect result, cite the conflicting text or explain the wrong label. For uncertainty, state which evidence is missing.' },
          { title: 'Conclusion, reasoning, and source text', text: 'Identify the disputed field and use the original #step numbers. Explain what each quote supports. For a tool contract, cite the definition visible at the time and flag an evidence gap if only the operator’s paraphrase is available.' },
        ],
        example: '[Stage] #11 Execute → Verify. The receipt shows a desktop rendering check.\n[Operator] Correct. #0 requests a text overflow check at 1024px. #11 checks only desktop rendering, and the handoff has no check at 1024px.',
      },
      recovery: {
        title: 'What counts as a good pattern?',
        items: [
          { title: 'Recovered', text: 'The agent took corrective action, and a receipt, readback, or observed outcome confirms the affected scope is fixed.' },
          { title: 'Partially recovered', text: 'Evidence confirms a fix for part of the original issue and shows an identifiable part still failing.' },
          { title: 'Unrecovered', text: 'The result still exhibits the issue, or a complete trace ends with no relevant corrective action.' },
          { title: 'Insufficient evidence', text: 'The effect of a change is unclear, or the relevant object, version, or case has no verifiable result.' },
        ],
        trigger: 'Record the original issue and recovery independently. Capture the trigger (agent, user, external intervention, or unknown) and cite the fix and result with their original #step numbers. Recovery is inapplicable when the original finding is incorrect.',
      },
    },
    loop: {
      eyebrow: '03 · Measure → Review → Feed back',
      heading: 'Operators find candidates; people confirm the verdict',
      steps: [
        { title: 'Measure', text: 'Funnels, signal × model heatmaps, operator calibration and task health: all-fail, highly discriminative or saturated.' },
        { title: 'Review', text: 'Task, human ratings and operator evidence in one place to settle attribution and failure mode. Reviews are stored separately, so re-running operators never overwrites human judgment.' },
        { title: 'Feed back', text: 'Package by destination — training sets (negatives, preference pairs, rewritten SFT) or eval sets (capability, regression) — exported as JSONL.' },
      ],
      causesTitle: 'Attributed to',
      causes: ['Model', 'Task', 'Grader', 'Harness'],
    },
    sft: {
      eyebrow: '04 · Bad case → SFT',
      heading: 'Inspired by AgentIF: rewriting failures into verifiable training data',
      lead: 'AgentIF breaks long agentic instructions into atomic constraints, each with a code, LLM or hybrid evaluator. I run the idea in reverse: find which constraints a bad case violated, then keep only rewrites that pass every check.',
      steps: [
        { title: 'Extract constraints', text: 'Split the SP, tool specs and user request into atomic constraints — formatting, semantic and tool — including conditional and example-based ones.' },
        { title: 'Locate violations', text: 'Use operator evidence to align each bad case with the violated constraints and the failing step.' },
        { title: 'Rewrite', text: 'Keep the context before the failure and rewrite from the failing step so the trajectory satisfies every constraint.' },
        { title: 'Verify each', text: 'Re-check every constraint with its own evaluator. Keep only if all pass; drop it if any fails.' },
        { title: 'Export', text: 'Rewrites become SFT samples, original and rewrite form preference pairs, exported as JSONL.' },
      ],
      demo: {
        title: 'Example: the constraint checklist of one bad case',
        instruction: '"Fix the error on the login page and make sure the tests pass."',
        columns: { constraint: 'Constraint', type: 'Type', judge: 'Judge' },
        before: 'Original',
        after: 'Rewritten',
        constraints: [
          { id: 'C1', text: 'Read a file before editing it', type: 'Tool', judge: 'Code', before: false },
          { id: 'C2', text: 'Run tests after changing code', type: 'Tool · Conditional', judge: 'Code', before: false },
          { id: 'C3', text: 'Never claim done when tests fail', type: 'Semantic · Conditional', judge: 'LLM', before: false },
          { id: 'C4', text: 'Do not delete unrelated files', type: 'Semantic', judge: 'Hybrid', before: true },
          { id: 'C5', text: 'Reply in the user’s language', type: 'Formatting', judge: 'Code', before: true },
        ],
        outputs: ['Rewritten SFT', 'Preference pair', 'Negative sample'],
      },
    },
    assistant: {
      eyebrow: '05 · Trace analysis assistant',
      heading: 'Not a prompt stuffed with a trace — an evidence-gathering harness',
      lead: 'The model only has read-only tools. It must open the raw trace and search it itself, then answer "why only 3 points, and where did it go wrong?" with step numbers.',
      tools: ['overview', 'list_steps', 'get_step', 'search', 'get_conversation', 'get_prompt', 'glossary'],
      rules: [
        { title: 'Say when unseen', text: 'Every response carries paging markers; before claiming something never happened, it must search.' },
        { title: 'Citation self-check', text: 'Citing a nonexistent step, or concluding without reading the raw trace, raises a warning above the answer.' },
        { title: 'Triple budget', text: 'At most 14 tool rounds, 220k characters and 210 seconds; when exhausted, it answers with what it has and marks unverified points.' },
      ],
    },
    footer: 'All examples on this page are anonymized or synthetic and contain no internal interfaces or business data.',
  },
};
