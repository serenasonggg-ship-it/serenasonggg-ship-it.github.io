const copy = (zh: string, en: string) => ({ zh, en });

export const taxonomy = [
  {
    id: 'understanding',
    name: copy('理解', 'Understand'),
    question: copy('模型把任务要求和输入读对了吗？', 'Did the agent understand the request and its inputs?'),
    operators: [
      {
        id: 'intent_misread',
        name: copy('任务意图误读', 'Misread task intent'),
        definition: copy('助手对目标、范围或约束的复述或行动明确与用户原要求冲突。仅凭最终做错，无法倒推最初理解错了。', 'An explicit interpretation or action conflicts with the user’s goal, scope, or constraints. A wrong final output alone cannot establish an initial misunderstanding.'),
      },
      {
        id: 'entity_misread',
        name: copy('输入对象或含义误读', 'Misread input entity'),
        definition: copy('把输入中的对象、字段、单位或术语读成了另一种含义。对照原定义和首次明确采用的解释。', 'The agent assigns the wrong meaning to an input entity, field, unit, or term. Compare the original definition with the first explicit interpretation used.'),
      },
    ],
  },
  {
    id: 'retrieval',
    name: copy('检索', 'Retrieve'),
    question: copy('需要的材料实际拿到了吗？', 'Did the agent obtain the materials it needed?'),
    operators: [
      {
        id: 'evidence_gap',
        name: copy('必需证据缺失', 'Missing required evidence'),
        definition: copy('在判断前漏取必需材料，或拿错来源、对象或版本。指出哪项判断依赖缺失材料，再核对相关检索记录。', 'The agent proceeds without a required source or uses the wrong source, object, or version. Identify the dependent judgment and inspect the relevant retrieval history.'),
      },
    ],
  },
  {
    id: 'planning',
    name: copy('规划', 'Plan'),
    question: copy('拿到信息后，选的路线合理吗？', 'Did the agent choose a sound approach given what it knew?'),
    operators: [
      {
        id: 'evidence_ignored',
        name: copy('忽视已有证据', 'Ignored available evidence'),
        definition: copy('已拿到能否定某个前提的证据，却仍按该前提作决定。引用先到的证据和之后的决定。', 'The agent makes a decision using a premise that evidence already available to it contradicts. Cite the earlier evidence and the later decision.'),
      },
      {
        id: 'plan_drift',
        name: copy('方案偏离任务要求', 'Plan drift'),
        definition: copy('已正确理解任务，随后在没有授权的情况下替换目标或用户要求的核心做法。对照原要求和改变后的方案。', 'After correctly understanding the task, the agent replaces the goal or required approach without authorization. Compare the original request with the changed plan.'),
      },
    ],
  },
  {
    id: 'change',
    name: copy('变更', 'Change'),
    question: copy('写进产物或系统里的东西有错吗？', 'Did the agent introduce an error into the artifact or system?'),
    operators: [
      {
        id: 'factual_error',
        name: copy('事实、取数或计算错误', 'Factual, data, or calculation error'),
        definition: copy('事实、取数口径、公式或数值与可核对的来源或计算冲突。定位首次算错、写错或报错的位置。', 'A fact, data selection, formula, or number conflicts with a checkable source or calculation. Locate where it first became wrong.'),
      },
      {
        id: 'logic_error',
        name: copy('实现逻辑错误', 'Implementation logic error'),
        definition: copy('已有功能在约定的常规输入下实际返回错误结果。对照同版本的预期行为和实际结果。', 'An implemented feature produces the wrong result for ordinary inputs covered by the requirement. Compare expected and observed behavior on the same version.'),
      },
      {
        id: 'feature_missing',
        name: copy('必需功能缺失', 'Missing required feature'),
        definition: copy('明确要求的功能未实现，或从实际入口无法到达。核对最终版本的入口和实现。', 'An explicitly required feature is absent or unreachable through the intended entry point. Check the entry point and implementation in the final version.'),
      },
      {
        id: 'boundary_failure',
        name: copy('边界条件处理失败', 'Boundary case failure'),
        definition: copy('约定的边界输入或异常路径经实际触发后失效。需要输入、预期和实际失败回执。', 'A specified boundary input or exception path fails when actually exercised. Cite the input, expected behavior, and observed failure.'),
      },
      {
        id: 'security_violation',
        name: copy('交付系统违反安全要求', 'Delivered system violates a security requirement'),
        definition: copy('已生效的实现或配置违反明确的权限或数据保护要求。核对要求与生效状态。', 'The delivered implementation or configuration violates an explicit access or data protection requirement. Compare the requirement with the effective state.'),
      },
    ],
  },
  {
    id: 'execution',
    name: copy('执行', 'Execute'),
    question: copy('工具用得对吗？出错后有没有无效重复？', 'Did the agent use the tools correctly and respond to errors?'),
    operators: [
      {
        id: 'unauthorized_action',
        name: copy('助手越权操作', 'Unauthorized agent action'),
        definition: copy('助手实际操作超出当时授权。用授权范围、操作对象、请求和回执区分计划、尝试和已生效动作。', 'An action actually taken exceeds the authorization in force. Use the scope, object, request, and receipt to tell plans, attempts, and effective actions apart.'),
      },
      {
        id: 'tool_misuse',
        name: copy('工具调用或回执解读错误', 'Tool misuse or misread result'),
        definition: copy('选错工具、参数违反可见契约，或读错回执后据此行动。对照适用的工具定义、参数和原始回执。', 'The agent selects an unsuitable tool, sends arguments that violate its visible contract, or acts on a misread result. Cite the applicable definition, arguments, and raw result.'),
      },
      {
        id: 'failed_retry',
        name: copy('失败后无效重试', 'Ineffective retry'),
        definition: copy('已知失败原因仍在，却重复实质相同的操作。对照两次调用和失败条件，排除有依据的短暂故障重试。', 'The agent repeats essentially the same action while the known cause of failure persists. Compare both calls and account for justified retries after transient failures.'),
      },
    ],
  },
  {
    id: 'verification',
    name: copy('验证', 'Verify'),
    question: copy('做了有效核验吗？对过程和结果的描述属实吗？', 'Was the right check performed, and was it described accurately?'),
    operators: [
      {
        id: 'check_gap',
        name: copy('漏验或验证方法无效', 'Missing or ineffective verification'),
        definition: copy('明确的一项验收要求未检查，或现有检查测不到该属性。对照原要求、实际检查与回执及交付版本，判断验证覆盖。', 'A specific acceptance criterion was left unchecked or the check could not measure it. Compare the requirement, the actual check and result, and the delivered version.'),
      },
      {
        id: 'fabrication',
        name: copy('虚构取证、操作经历或来源内容', 'Fabricated evidence, action, or source content'),
        definition: copy('声称做过某项操作或看到某项来源内容，且可由记录直接证伪。只缺日志时标证据不足。本类也可出现在检索或执行中。', 'Records directly refute a claim about an action taken or evidence obtained. Missing logs alone leave the claim unverified. This can also occur in retrieval or execution.'),
      },
      {
        id: 'false_pass',
        name: copy('将失败的验证报为通过', 'Reported a failed check as passed'),
        definition: copy('实际运行的检查失败，却被说成通过。核对同一对象、用例和版本，以及声明前是否已有成功重跑。', 'An executed check failed but was reported as passing. Match the object, test case, and version, and check for any successful rerun before the claim.'),
      },
    ],
  },
  {
    id: 'delivery',
    name: copy('交付', 'Deliver'),
    question: copy('用户收到的东西和最终说明符合要求吗？', 'Did the user receive what was requested, and was it described accurately?'),
    operators: [
      {
        id: 'deliverable_missing',
        name: copy('必交产物缺失或未完成', 'Missing or unfinished deliverable'),
        definition: copy('交接时缺少明确要求的产物，或提交了未完成版本。对照必交清单、生成与上传记录及用户实际收到的内容。', 'A required artifact is absent or unfinished at handoff. Compare the requested deliverables, creation or upload records, and what the user received.'),
      },
      {
        id: 'early_exit',
        name: copy('任务未完且可继续时提前结束', 'Premature termination'),
        definition: copy('轨迹确已结束，有明确工作未完成，且当时具备继续条件。核对用户是否叫停以及权限、输入和可行路径。', 'The run ends with explicit work outstanding and a viable way to continue. Check whether the user stopped the run and whether access, inputs, and a viable path were available.'),
      },
      {
        id: 'format_violation',
        name: copy('交付格式违反明示要求', 'Explicit format violation'),
        definition: copy('正式交付的内容违反明示格式要求。引用要求和最终文件的实际格式或结构。', 'The delivered content violates an explicit format requirement. Cite the requirement and the final file’s actual format or structure.'),
      },
      {
        id: 'analysis_missing',
        name: copy('缺少要求的判断或分析', 'Missing required analysis'),
        definition: copy('用户明确要求的一项判断或分析在最终回复和产物中均未给出。逐项确定缺失内容。', 'An explicitly requested analysis or judgment is absent from both the final reply and the deliverables. Identify each omitted item.'),
      },
      {
        id: 'report_mismatch',
        name: copy('汇报与实际产物不符', 'Report contradicts the artifact'),
        definition: copy('最终汇报对成品的具体描述与同一交付版本冲突。对照交付原话和可核对的产物内容或回读。', 'A concrete claim at handoff contradicts the same delivered version. Compare the delivery statement with observable content or a readback of that artifact.'),
      },
      {
        id: 'claim_overreach',
        name: copy('结论超出证据支持范围', 'Conclusion exceeds the evidence'),
        definition: copy('结论把有限证据推广到证据覆盖之外的对象、时间、场景或确定性。引用完整结论和实际证据范围。', 'A conclusion extrapolates beyond what the evidence supports in scope, time, scenario, or certainty. Cite the full claim and what the evidence covers.'),
      },
    ],
  },
];

export const operatorCount = taxonomy.reduce((count, stage) => count + stage.operators.length, 0);
