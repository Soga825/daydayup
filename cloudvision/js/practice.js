/* ============================================
   CloudVision - Guided Practice Module
   MBB-style case exercises with step-by-step coaching
   ============================================ */

const PracticeEngine = {

    cases: [
        {
            id: 'market-sizing',
            title: '市场规模估算',
            icon: '📐',
            difficulty: '基础',
            duration: '30分钟',
            tags: ['市场规模', '估算', 'TAM/SAM/SOM'],
            description: '掌握MECE拆解和自上/自下而上的估算方法论，这是商分和MBB最常见的题型。',
            question: '请估算2025年中国云计算（IaaS+PaaS+SaaS）市场的总规模。',
            steps: [
                {
                    title: '明确估算范围',
                    instruction: '在动手算之前，先把"估什么"定义清楚。边界不清是市场估算最常见的错误。',
                    hints: [
                        '先问自己三个问题：时间范围？地理范围？产品范围？',
                        '题目说了"2025年中国云计算（IaaS+PaaS+SaaS）"，看起来已经很清晰了，但还需要思考：是否包含私有云？政府市场算不算？',
                        '在真实咨询场景中，你要和客户确认边界。这里我们限定为：中国大陆地区、2025年、公有云IaaS+PaaS+SaaS。'
                    ],
                    prompt: '请用你自己的话描述你对估算范围的理解：',
                    promptKey: 'scope',
                    reference: '✅ 参考答案：估算2025年中国大陆地区公有云市场（IaaS + PaaS + SaaS 三层），不包含私有云、混合云托管服务和云相关硬件。'
                },
                {
                    title: '选择估算方法',
                    instruction: '市场估算有两种经典路径：自上而下（Top-Down）和自下而上（Bottom-Up）。选对方法事半功倍。',
                    hints: [
                        '自上而下：从宏观总量出发逐层拆解。比如：中国IT总支出 → 云化比例 → 各层占比。',
                        '自下而上：从微观需求出发逐层汇总。比如：按企业规模分层 × 平均IT支出 × 云化率。',
                        '最佳实践：两种方法都做，然后交叉验证（Sanity Check）。这里我们用自下而上作为主方法。'
                    ],
                    prompt: '你打算用什么方法？简述你的思路：',
                    promptKey: 'method',
                    reference: '✅ 参考答案：采用自下而上法，按企业规模分层（大型企业/中小企业/微型企业）→ 估算各层企业数量 × 平均IT支出 × 云化率 → 汇总。同时用自上而下（中国数字经济规模 × IT支出占比 × 云渗透率）做交叉验证。'
                },
                {
                    title: '构建估算树（MECE拆解）',
                    instruction: '这是最关键的一步。把问题拆解成MECE（互斥且完全穷尽）的子问题，形成一棵清晰的"估算树"。',
                    hints: [
                        'MECE = Mutually Exclusive, Collectively Exhaustive（互斥且穷尽）',
                        '注意：企业数量、平均IT支出、云化率，这三个是乘法关系，不是加法',
                        '企业规模怎么分？一个常用分法：大型企业（营收>4亿，约30万家）、中型企业（营收2000万-4亿，约50万家）、小微企业（营收<2000万，约4000万家）'
                    ],
                    prompt: '画出你的估算树结构（描述各层级的拆解逻辑）：',
                    promptKey: 'tree',
                    reference: '✅ 参考估算树：\n总市场规模 = Σ(各层级: 企业数 × 平均IT支出 × 云化率)\n├─ 大型企业（30万家）× 平均IT支出(2000万/年) × 云化率(35%)\n├─ 中型企业（50万家）× 平均IT支出(200万/年) × 云化率(25%)\n└─ 小微企业（4000万家）× 平均IT支出(5万/年) × 云化率(15%)'
                },
                {
                    title: '做出合理假设',
                    instruction: '估算的精髓不在于精确数字，而在于合理的假设和清晰的过程。每个假设都要能自圆其说。',
                    hints: [
                        '数字不需要精确，但要合理。你可以用"约数"和"整数"方便计算。',
                        '关键假设需要简要说明理由。比如"大型企业平均IT支出2000万/年"的理由是：参考上市公司年报和IDC数据。',
                        '小技巧：做估算时先用整数算，最后再微调。这叫"ballpark then refine"。'
                    ],
                    prompt: '列出你做出的关键假设及其理由：',
                    promptKey: 'assumptions',
                    reference: '✅ 参考假设：\n• 中国大中型企业总数 ~80万家（来源：工商注册数据推算）\n• 小微企业 ~4000万家\n• 大型企业平均IT支出 ~2000万/年（参考上市公司的IT预算占营收比 ~2-5%）\n• 中型企业平均IT支出 ~200万/年\n• 小微企业平均IT支出 ~5万/年\n• 云化率：大型35%（受政策和转型驱动提升快）、中型25%、小微15%'
                },
                {
                    title: '计算与验证',
                    instruction: '现在做计算，然后用"常识检验法"判断结果是否合理。',
                    hints: [
                        '大型企业：30万 × 2000万 × 35% = 30万 × 700万 = 2100亿',
                        '中型企业：50万 × 200万 × 25% = 50万 × 50万 = 250亿',
                        '小微企业：4000万 × 5万 × 15% = 4000万 × 0.75万 = 300亿',
                        '总计约2650亿。Sanity Check：IDC预测2025年中国公有云约6000亿+，说明我们的假设偏保守（可能低估了大型企业的支出或云化率），但量级合理。'
                    ],
                    prompt: '写出你的计算过程和最终结果，并做一次常识检验：',
                    promptKey: 'calculation',
                    reference: '✅ 参考计算：\n• 大型企业：30万 × 2000万 × 35% = 2,100亿\n• 中型企业：50万 × 200万 × 25% = 250亿\n• 小微企业：4000万 × 5万 × 15% = 300亿\n• 总计：约2,650亿人民币\n\nSanity Check：中国IT总支出约3万亿，云化率约10-20%，粗算应在3000-6000亿区间。IDC报告2024年约5000亿，我们的估算偏保守但量级正确。可以调整大型企业数量或云化率来校准。'
                }
            ],
            takeaway: '市场估算的核心方法论：1) 先清边界 2) 选对路径 3) MECE拆解 4) 合理假设 5) 交叉验证。记住：面试官看的是思路，不是精确数字。',
            evaluation: {
                dimensions: [
                    { key: 'structure', label: '结构完整性', desc: '是否按步骤系统地分析问题', weight: 20 },
                    { key: 'mece', label: 'MECE性', desc: '拆解框架是否互斥且穷尽', weight: 25 },
                    { key: 'data_quality', label: '数据/假设合理性', desc: '假设是否有依据，数据是否合理', weight: 25 },
                    { key: 'insight', label: '洞察深度', desc: '是否有有价值的分析和见解', weight: 15 },
                    { key: 'actionability', label: '可执行性', desc: '结论和建议是否具体可落地', weight: 15 }
                ],
                rules: {
                    structure: { minChars: 50, keywords: ['首先','其次','第一','第二','1)','2)','步骤','拆解','范围','方法','树','分层','大型','中型','小型'] },
                    mece: { minChars: 30, keywords: ['分类','分层','维度','方面','互斥','穷尽','拆分','企业规模','大中小','量级'] },
                    data_quality: { minChars: 40, keywords: ['根据','数据','报告','来源','估算','参考','约','万','亿',' IDC','统计局','年报','工商'] },
                    insight: { minChars: 60, keywords: ['核心','关键','根因','本质','根本','重要','因为','所以','意味着','趋势','驱动','渗透率'] },
                    actionability: { minChars: 40, keywords: ['建议','措施','应该','可以','短期','中期','长期','优化','改进','验证','校准','调整',' Sanity','交叉'] }
                }
            },
            faq: [
                { q: '市场规模估算中如何选择自上而下还是自下而上？', a: '两种方法没有绝对优劣。自上而下适合有权威宏观数据的情况（如行业总支出已知），自下而上适合需求端数据易获取的场景（如按企业分层）。最佳实践是两种都做，交叉验证结果的量级是否一致。' },
                { q: '假设数据从哪里获取？', a: '常用来源：1) 国家统计局/工商注册数据 2) 行业报告（IDC/Gartner/艾瑞/赛迪）3) 上市公司年报和招股书 4) 专家访谈 5) 合理估算（基于已知数据推算）。在面试场景中，可以说明"假设这个数据大约是X，因为..."。' },
                { q: '估算结果偏差很大怎么办？', a: '偏差大不是问题，关键是要做Sanity Check。对比权威数据（如行业报告）、用常识判断量级、两种方法交叉验证。如果偏差大，说明某些假设需要调整——找出是哪个假设导致了偏差，这就是分析价值所在。' },
                { q: '什么是MECE？怎么确保拆解是MECE的？', a: 'MECE = Mutually Exclusive, Collectively Exhaustive（互斥且穷尽）。互斥 = 各子类之间没有重叠；穷尽 = 所有子类加起来覆盖全部。检验方法：问自己"有没有遗漏的类别？有没有两个类别其实是一回事？"' },
                { q: '面试官打断我的思路怎么办？', a: 'MBB面试中面试官打断是常态，说明他在测试你的灵活性。立即停下来，认真听他的问题，快速调整方向。不要试图把之前想好的全部说完，新方向可能更有价值。' }
            ]
        },
        {
            id: 'profitability',
            title: '利润下降分析',
            icon: '📉',
            difficulty: '基础',
            duration: '25分钟',
            tags: ['盈利分析', '损益分解', '成本结构'],
            description: '利润问题是最经典的商分场景。学会用结构化方式定位利润下降的根本原因。',
            question: '某头部CRM SaaS公司连续3个季度利润率从20%下降到8%，请分析可能原因并提出改进建议。',
            steps: [
                {
                    title: '明确利润公式',
                    instruction: '任何利润分析的第一步都是回到基础公式。把复杂问题拆成Revenue和Cost两个大块。',
                    hints: [
                        '利润 = Revenue - Cost，但这个太粗了。更细的拆法是：利润 = (收入 - 变动成本) - 固定成本 = 毛利 - 固定成本',
                        '对于SaaS公司，核心公式可以是：利润 = ARR增长 - CAC - COGS - R&D - S&M - G&A',
                        '先不要急着跳到结论。系统性分解能确保你不会遗漏因素。'
                    ],
                    prompt: '写出你用于拆解利润的公式/框架：',
                    promptKey: 'formula',
                    reference: '✅ 参考公式：\n净利润 = 营收 - 总成本\n营收 = 客户数 × ARPU（或 活跃用户 × 付费转化率 × 客单价）\n总成本 = COGS（服务器/API/第三方成本）+ CAC（获客成本）+ S&M（销售营销）+ R&D（研发）+ G&A（管理费用）\n\n利润率下降 = 营收增速 < 成本增速，需要分别检查。'
                },
                {
                    title: '分析Revenue端',
                    instruction: '利润率下降，先看是营收端出了问题还是成本端出了问题，或者两边都有。',
                    hints: [
                        'Revenue可以拆成：客户数 × ARPU（每客户平均收入）',
                        'ARPU又可以拆成：产品价格 × 购买模块数 × 续费率',
                        'SaaS特有的问题：客户留存率下降？大客户流失？付费降级？竞品低价抢客户？',
                        '对于这个CRM案例，可能的Revenue问题包括：1) 续费率下降（NDR变差）2) 新客获取减速 3) 客单价被竞品压低'
                    ],
                    prompt: '列出Revenue端可能导致利润率下降的因素（按可能性排序）：',
                    promptKey: 'revenue',
                    reference: '✅ 参考分析（Revenue端）：\n1. 客户续费率下降 — NDR从110%降至95%，老客户缩减用量或流失\n2. 新客增长放缓 — 市场饱和或竞品分流，导致营收增长减速\n3. ARPU降低 — 客户倾向购买低价基础版，upsell困难\n4. 价格竞争加剧 — 竞品打价格战，被迫降价或增加免费功能\n5. 市场天花板 — 目标市场渗透率已高，自然增长放缓'
                },
                {
                    title: '分析Cost端',
                    instruction: '即使Revenue没问题，成本端失控也会拉低利润率。逐项检查各类成本。',
                    hints: [
                        'COGS（销售成本）：服务器成本、第三方API费用、数据存储成本 — 随用户量线性增长',
                        'CAC（获客成本）：营销投放效率下降？获客渠道变贵？',
                        'S&M（销售营销）：销售团队扩张但产出没跟上？',
                        'R&D（研发）：在开发新功能但尚未变现？技术债务累积导致效率低？',
                        'G&A（管理费用）：组织膨胀？管理层级增多？'
                    ],
                    prompt: '列出Cost端可能的问题因素：',
                    promptKey: 'cost',
                    reference: '✅ 参考分析（Cost端）：\n1. S&M成本飙升 — 销售团队快速扩张，但人效下降（单销售产出降低）\n2. CAC大幅上升 — 获客渠道竞争激烈，单客获取成本翻倍\n3. R&D投入增大 — 开发AI等新功能，但尚未转化为付费收入\n4. COGS上升 — 用户量增长带来服务器/API成本增加\n5. G&A膨胀 — 快速扩张导致管理层级增加，管理效率下降'
                },
                {
                    title: '定位根因并量化',
                    instruction: '在上面的因素中，找出影响最大的2-3个根因。用"假设-验证"思维来确认优先级。',
                    hints: [
                        '80/20法则：2-3个因素通常贡献了80%的影响',
                        '验证方法：看数据趋势。比如S&M费用增长率 vs 营收增长率，差值越大影响越大',
                        '对于这个案例，最可能的根因组合是：CAC上升 + 续费率下降 + 研发投入前置'
                    ],
                    prompt: '你认为最可能的2-3个根因是什么？为什么？',
                    promptKey: 'rootcause',
                    reference: '✅ 参考根因定位：\n1. 【核心】获客效率大幅下降 — CAC从2万升至5万，但ARPU从5万/年降至4万，LTV/CAC从5:1降至不到2:1，这是致命的\n2. 【核心】客户续约率下降 — NDR恶化意味着存量客户的边际贡献在缩小，而SaaS的价值恰恰在于复利效应\n3. 【次要】研发投入前置 — AI功能开发增加了R&D支出但尚未变现，短期拖累利润\n\n这三条能解释从20%到8%的利润率下降。'
                },
                {
                    title: '提出改进建议',
                    instruction: '针对根因给出可落地的改进建议。好的建议是：具体、可执行、有优先级。',
                    hints: [
                        '短期（1-3个月）：止血措施，控制成本增长\n中期（3-6个月）：优化效率\n长期（6-12个月）：结构性调整',
                        '针对CAC问题：优化获客渠道、提升产品自传播（PLG策略）、聚焦高价值客户\n针对续费率：加强客户成功（CSM）、建立流失预警机制'
                    ],
                    prompt: '提出你的改进建议（分短/中/长期）：',
                    promptKey: 'recommendation',
                    reference: '✅ 参考建议：\n\n【短期 - 止血】\n• 暂停低效获客渠道，集中预算在高ROI渠道\n• 冻结非核心招聘，控制人力成本增长\n• 优化定价策略，对高流失风险客户推出年度优惠\n\n【中期 - 提效】\n• 建立客户成功（CSM）团队，主动管理客户健康度\n• 搭建流失预警模型，提前干预\n• PLG（产品驱动增长）策略：降低试用门槛，提升自然转化\n\n【长期 - 结构优化】\n• 从大客户（Enterprise）和中小企业（SMB）两条线重新定义GT策略\n• AI功能商业化，将R&D投入转化为收入\n• 建立数据驱动的经营决策体系（LTV/CAC/Churn Rate实时监控）'
                }
            ],
            takeaway: '利润分析的标准四步法：1) 公式拆解 2) Revenue端排查 3) Cost端排查 4) 根因定位+建议。关键是"先定量、再定性"，用数据驱动判断。',
            evaluation: {
                dimensions: [
                    { key: 'structure', label: '结构完整性', desc: '是否按公式系统拆解Revenue和Cost', weight: 25 },
                    { key: 'mece', label: 'MECE性', desc: '成本/收入拆解是否覆盖全面', weight: 20 },
                    { key: 'data_quality', label: '数据/假设合理性', desc: '是否有量化数据和合理假设', weight: 20 },
                    { key: 'insight', label: '洞察深度', desc: '是否定位到核心根因', weight: 20 },
                    { key: 'actionability', label: '可执行性', desc: '改进建议是否分阶段、可落地', weight: 15 }
                ],
                rules: {
                    structure: { minChars: 50, keywords: ['公式','Revenue','Cost','收入','成本','拆解','COGS','CAC','S&M','R&D','G&A','毛利'] },
                    mece: { minChars: 30, keywords: ['分类','分层','维度','方面','互斥','穷尽','拆分','变动','固定','直接','间接'] },
                    data_quality: { minChars: 40, keywords: ['数据','比例','率','增速','下降','增长','百分比','从','到','倍','万','亿'] },
                    insight: { minChars: 60, keywords: ['核心','关键','根因','本质','根本','主要','最大','致命','恶化','边际'] },
                    actionability: { minChars: 40, keywords: ['建议','措施','应该','可以','短期','中期','长期','优化','改进','建立','搭建','策略','暂停','冻结'] }
                }
            },
            faq: [
                { q: '利润分析应该先看Revenue还是先看Cost？', a: '两者都要看，但建议先快速判断Revenue和Cost哪个变化更大。比较"利润率下降 = 营收增速 < 成本增速"这两个方向，先锁定大头，再深入分析。不要一开始就跳进细节。' },
                { q: '如何区分"根因"和"表象"？', a: '表象是直接可见的问题（如利润率下降），根因是导致表象的深层原因。判断方法：连续问"为什么？"（丰田5Why法）。比如"利润下降→因为CAC上升→因为获客渠道竞争加剧→因为市场饱和"。最后一层才是根因。' },
                { q: 'SaaS公司的利润分析有什么特殊之处？', a: 'SaaS有几个特殊指标需要关注：1) NDR（净收入留存率）——低于100%说明存量在流失 2) LTV/CAC比值——低于3:1说明获客模式不健康 3) CAC Payback Period——回本周期 4) Gross Margin——SaaS一般70-80%，低于60%就要警惕。' },
                { q: '改进建议怎么写才不会太空泛？', a: '好的建议要满足三个条件：1) 具体到可执行（不是"提高效率"而是"建立客户成功团队，主动管理客户健康度"）2) 分优先级（短期止血→中期提效→长期结构优化）3) 有量化预期（如"将CAC从5万降至3万"）。' },
                { q: '面试中利润下降Case的时间怎么分配？', a: '建议5分钟分配：1) 澄清问题1分钟 2) 拆解公式1分钟 3) 逐层分析2分钟 4) 根因定位+建议1分钟。不要在某一层花太多时间，面试官更看重你能不能快速缩小范围、定位关键问题。' }
            ]
        },
        {
            id: 'market-entry',
            title: '市场进入评估',
            icon: '🚀',
            difficulty: '进阶',
            duration: '35分钟',
            tags: ['市场进入', '进入策略', '风险评估'],
            description: '评估是否应该进入一个新市场、如何进入。这是战略咨询最常见的议题之一。',
            question: '一家美国企业级数据安全SaaS公司（年营收$500M）正在考虑是否进入中国市场，请评估并给出建议。',
            steps: [
                {
                    title: '市场吸引力评估',
                    instruction: '第一步判断"这个市场值不值得进"。市场规模、增长速度、利润潜力是三个核心维度。',
                    hints: [
                        '市场规模（Market Size）：中国数据安全市场有多大？增速如何？\n参考：中国网络安全/数据安全市场约800-1000亿人民币，年增速15-20%',
                        '政策环境（Regulation）：《数据安全法》《个人信息保护法》等法规推动需求增长，但对外资有限制',
                        '竞争格局（Competition）：奇安信、深信服、启明星辰等本土厂商已占据主要份额',
                        '利润潜力（Profitability）：企业级安全产品毛利率高（70-80%），但进入壁垒也高'
                    ],
                    prompt: '从多个维度评估中国数据安全市场的吸引力（1-10分打分+理由）：',
                    promptKey: 'attractiveness',
                    reference: '✅ 参考评估：\n• 市场规模：8/10 — 约1000亿人民币且20%增速，空间大\n• 增长动力：9/10 — 法规强制合规+企业数字化，需求确定性高\n• 利润潜力：7/10 — 高毛利，但竞争可能压价\n• 政策风险：4/10 — 数据安全属敏感领域，外资准入受限\n• 总体吸引力：7/10 — 市场好但进入壁垒和政策风险是关键挑战'
                },
                {
                    title: '竞争格局分析',
                    instruction: '即使市场有吸引力，如果竞争壁垒太高，硬进也未必有好的回报。',
                    hints: [
                        '中国数据安全市场已有成熟的本土玩家：奇安信（政府/央企）、深信服（企业）、启明星辰（金融）',
                        '外资SaaS在华面临的共性问题：数据本地化要求、等保合规、政府/国企采购倾向国产',
                        '但如果在特定细分领域有技术优势（如：云原生安全、AI安全），可能找到差异化切入点',
                        '本土厂商的合作意愿：是否有技术授权、合资的可能？'
                    ],
                    prompt: '分析主要竞争对手和竞争壁垒：',
                    promptKey: 'competition',
                    reference: '✅ 参考分析：\n【主要玩家】\n• 奇安信：政府/央企市场霸主，年营收50亿+，政府关系深\n• 深信服：中小企业和大型企业市场，产品线全\n• 启明星辰：金融行业优势明显\n\n【进入壁垒】\n1. 政策壁垒：数据安全属国家重点监管领域，外资准入有明确限制\n2. 信任壁垒：政府/国企客户对国产有强偏好\n3. 合规壁垒：等保2.0、数据出境评估等要求增加运营复杂度\n4. 生态壁垒：本土厂商已建立渠道和服务网络\n\n【差异化机会】\n• 云原生安全领域（本土厂商相对薄弱）\n• AI驱动的威胁检测（技术代差优势）\n• 跨国企业客户（有全球统一安全需求）'
                },
                {
                    title: '自身能力评估',
                    instruction: '用3C或VRIO框架评估：我们有什么？缺什么？能否弥补差距？',
                    hints: [
                        'Company（自身）：技术强（美国市场已验证）、品牌在跨国客户中有认知、资金充足（$500M营收）',
                        '缺少什么？中国市场经验、本地化产品、政府关系、本地服务团队',
                        '关键是判断"缺的东西能不能买到或建起来"，以及成本是否可接受',
                        'VRIO框架问四个问题：Valuable（有价值吗？）、Rare（稀缺吗？）、Imitable（难模仿吗？）、Organized（能组织起来吗？）'
                    ],
                    prompt: '评估该公司的核心优势和进入中国市场需要弥补的差距：',
                    promptKey: 'capability',
                    reference: '✅ 参考评估：\n【核心优势】\n• 技术领先：在云安全和AI安全领域有代差优势\n• 全球品牌：跨国企业客户中已有认知\n• 资金充裕：有能力做长期投入\n• 产品成熟：已有标准化产品，不需要从零开发\n\n【关键差距】\n• 本地化：产品需要适配中国法规和技术标准\n• 团队：缺乏中国本地销售、服务、合规团队\n• 关系：政府/国企客户关系为零\n• 认证：尚未获得等保、信息安全服务等必要资质\n\n【弥补可行性】\n• 本地化和认证：6-12个月可完成，成本可控\n• 团队建设：需要2-3年建立有效组织\n• 政府关系：通过合作伙伴弥补，但效果有限'
                },
                {
                    title: '进入策略设计',
                    instruction: '如果决定进入，用什么方式进入？独资、合资、合作、收购？先打哪个细分市场？',
                    hints: [
                        '进入模式：1) 独资（Greenfield）— 难度最大但控制力强 2) 合资 — 共担风险但决策慢 3) 技术授权/合作 — 轻资产但控制力弱 4) 收购 — 快速获得团队和资质但溢价高',
                        '细分市场选择：不要一开始就全面铺开。选择竞争相对薄弱、自身优势最大的细分切入',
                        '建议路径：先跨国企业客户 → 再高端商业客户 → 考虑政府市场（需要合作伙伴）'
                    ],
                    prompt: '设计你的进入策略（模式+细分市场+节奏）：',
                    promptKey: 'strategy',
                    reference: '✅ 参考策略：\n\n【进入模式】合资（JV）优先\n• 找一家有政府关系和本地资质的中国安全公司成立合资公司\n• 我方提供核心技术，中方提供资质、渠道、政府关系\n• 比例：外方51%保持控制权（政策允许范围内）\n\n【细分市场切入路径】\nPhase 1（Year 1）：跨国企业在华分支机构\n→ 已有品牌认知，采购决策受全球总部影响\n→ 先拿3-5个标杆客户建立信任\n\nPhase 2（Year 2-3）：金融/高端制造业\n→ 合规要求高，愿意为技术付费\n→ 通过合资伙伴的渠道进入\n\nPhase 3（Year 3+）：评估是否扩展到政府市场\n→ 需要看政策开放程度和合资伙伴能力\n\n【投资规模】\nYear 1-2 预计投入$30-50M，Year 3 争取打平'
                },
                {
                    title: '风险评估与Go/No-Go决策',
                    instruction: '最后做一次全面的风险评估，给出明确的进入建议和前提条件。',
                    hints: [
                        '列出所有关键风险，评估概率和影响\n• 政策收紧风险：高概率 × 高影响\n• 竞争加剧风险：高概率 × 中影响\n• 合资伙伴不靠谱：中概率 × 高影响\n• 技术泄露风险：中概率 × 高影响',
                        'Go/No-Go决策要明确条件：在什么条件下Go？什么条件必须No-Go？',
                        '好的咨询建议是"有条件的Go"，而不是简单的"Go"或"No-Go"'
                    ],
                    prompt: '列出关键风险，并给出你的最终建议：',
                    promptKey: 'decision',
                    reference: '✅ 参考决策：\n\n【关键风险矩阵】\n| 风险 | 概率 | 影响 | 缓解措施 |\n| 政策收紧 | 高 | 高 | 合资结构中保留退出条款 |\n| 技术泄露 | 中 | 高 | 核心算法不落地，云端部署 |\n| 合资伙伴问题 | 中 | 高 | 尽调+阶段性投入+KPI对赌 |\n| 竞争价格战 | 高 | 中 | 聚焦高端差异化，不打价格战 |\n\n【最终建议：有条件Go】\n✅ 前提条件：\n1. 找到合适的合资伙伴（有政府关系+合规资质+互补产品线）\n2. 获得法律意见确认合资结构的政策可行性\n3. 预算批准$50M的3年投入计划\n\n❌ No-Go红线：\n• 如果最新政策明确禁止外资参与数据安全领域\n• 如果找不到合格的合资伙伴（6个月内）\n• 如果$50M投入无法获得董事会批准\n\n建议先做3个月的深度调研（法律+市场+合作伙伴筛选），再决定是否正式启动。'
                }
            ],
            takeaway: '市场进入分析框架：1) 市场吸引力 2) 竞争格局 3) 自身能力 4) 进入策略 5) 风险与决策。关键是"Go with conditions"，永远不要给非黑即白的建议。',
            evaluation: {
                dimensions: [
                    { key: 'structure', label: '结构完整性', desc: '是否覆盖吸引力/竞争/能力/策略/风险', weight: 25 },
                    { key: 'mece', label: 'MECE性', desc: '分析维度是否全面无遗漏', weight: 20 },
                    { key: 'data_quality', label: '数据/假设合理性', desc: '市场数据是否有依据', weight: 20 },
                    { key: 'insight', label: '洞察深度', desc: '对竞争壁垒和政策风险的理解深度', weight: 20 },
                    { key: 'actionability', label: '可执行性', desc: '进入策略和Go/No-Go建议是否明确', weight: 15 }
                ],
                rules: {
                    structure: { minChars: 50, keywords: ['市场','竞争','能力','策略','风险','进入','吸引力','壁垒','政策','合资','独资','收购'] },
                    mece: { minChars: 30, keywords: ['维度','方面','规模','增速','利润','玩家','优势','差距','模式','阶段','Phase'] },
                    data_quality: { minChars: 40, keywords: ['数据','亿','万','$','百分比','增速','份额','年营收','估值','打分'] },
                    insight: { minChars: 60, keywords: ['核心','关键','壁垒','壁垒','政策','信任','合规','差异','根因','本质','根本','代差','本土'] },
                    actionability: { minChars: 40, keywords: ['建议','应该','可以','短期','中期','长期','Phase','阶段','合资','条件','红线','前提','投入','预算'] }
                }
            },
            faq: [
                { q: '市场进入分析用什么框架最好？', a: '没有"最好"的框架，但推荐组合使用：1) 市场吸引力用PEST或波特五力 2) 竞争分析用竞争图谱 3) 自身能力用3C或VRIO 4) 进入策略用Ansoff。关键是选框架要快，不要纠结，面试官更看重分析过程。' },
                { q: 'Go/No-Go决策一定要给明确结论吗？', a: '是的，但要"有条件的Go/No-Go"。直接说"Go"显得轻率，说"不确定"显得没主见。最佳表达是"建议Go，但前提是..."或"建议No-Go，除非..."。列出明确的红线条件。' },
                { q: '外资进入中国市场有什么特殊考虑？', a: '关键考虑：1) 数据本地化要求（《数据安全法》《个人信息保护法》）2) 行业准入限制（负面清单）3) 国产替代趋势 4) 政府采购偏好国产 5) 知识产权保护 6) 本土化团队建设难度。建议通过合资/合作模式降低风险。' },
                { q: '如何评估竞争壁垒的高低？', a: '从几个维度评估：1) 政策壁垒（资质/许可/准入限制）2) 资金壁垒（最低投入多少）3) 技术壁垒（专利/技术门槛）4) 生态壁垒（渠道/客户关系/供应链）5) 品牌壁垒（客户认知度）。评估每个壁垒对你的影响程度。' },
                { q: '进入策略中合资和独资怎么选？', a: '合资：适合政策敏感、需要本地资源/资质的行业。优势：共担风险、快速获得本地能力。劣势：决策慢、控制力弱、可能技术泄露。独资：适合技术优势明显、政策限制少的行业。优势：控制力强。劣势：风险大、缺少本地资源。选择取决于你的核心诉求和风险承受能力。' }
            ]
        },
        {
            id: 'growth-strategy',
            title: '增长策略制定',
            icon: '📈',
            difficulty: '进阶',
            duration: '30分钟',
            tags: ['增长策略', 'Ansoff矩阵', 'GTM'],
            description: '从0到1和从1到10的增长逻辑不同。学会用结构化框架制定增长策略。',
            question: '一款面向中小企业的财务SaaS产品（当前MRR ¥200万，客户2000家），需要在18个月内实现3倍增长到MRR ¥600万。请制定增长策略。',
            steps: [
                {
                    title: '拆解增长目标',
                    instruction: '增长目标看着吓人（3倍），但拆解后就变得可管理了。',
                    hints: [
                        'MRR = 客户数 × ARPU = 2000 × ¥1000',
                        '目标 MRR ¥600万，可以有三种路径：\n1) 纯客量：6000家客户 × ¥1000\n2) 纯提价：2000家 × ¥3000\n3) 混合：比如3500家 × ¥1700',
                        '不要只选一种路径。实际上，好的增长策略通常是"提价+拓客"双轮驱动',
                        '还要考虑客户流失（Churn）。如果月流失率是5%，那实际上需要获取更多新客户才能覆盖流失'
                    ],
                    prompt: '拆解增长目标：从MRR ¥200万到¥600万，你认为应该怎么拆？',
                    promptKey: 'breakdown',
                    reference: '✅ 参考拆解：\n当前：2000客户 × ¥1000 ARPU = MRR ¥200万\n目标：MRR ¥600万\n\n推荐混合路径：\n• 客户数：2000 → 4000（翻倍，净增长2000）\n• ARPU：¥1000 → ¥1500（提价50%）\n• 4000 × ¥1500 = MRR ¥600万 ✅\n\n考虑流失（假设月流失率从5%降到3%）：\n• 18个月后如果不新增客户，存量客户约剩 2000×(1-3%)^18 ≈ 1160家\n• 因此18个月需要净增2840家客户，意味着需要获客约3500+家'
                },
                {
                    title: 'Ansoff矩阵分析',
                    instruction: 'Ansoff矩阵是增长策略的经典框架：4个象限对应4种增长路径。',
                    hints: [
                        'Market Penetration（市场渗透）：卖更多给现有客户 — upsell、cross-sell、提频\nMarket Development（市场开发）：把现有产品卖给新市场 — 新行业、新地区、新客群\nProduct Development（产品开发）：开发新产品卖给现有客户 — 新功能、新模块\nDiversification（多元化）：新产品+新市场 — 风险最高',
                        '对中小企业SaaS，通常优先级是：渗透 > 产品开发 > 市场开发 > 多元化',
                        '但要记住，实际中往往是多个象限同时发力'
                    ],
                    prompt: '用Ansoff矩阵分析每个象限的机会：',
                    promptKey: 'ansoff',
                    reference: '✅ 参考Ansoff分析：\n\n【市场渗透 - 优先级最高】\n• Upsell：从基础版(¥1000)升级到专业版(¥2000)+ 附加模块(发票、税务申报)\n• 增购：鼓励客户增加账号数（按seat计费）\n• 提频/提粘性：推出移动端，提高日活和月活\n→ 预期贡献：ARPU +30%，留存率 +10pp\n\n【产品开发 - 优先级高】\n• AI智能记账：自动识别票据、智能分类\n• 财务报表自动生成：一键生成月/季/年报\n• 税务筹划建议：基于数据的合规建议\n→ 预期贡献：新功能带动ARPU +20%，成为差异化卖点\n\n【市场开发 - 优先级中】\n• 按行业深耕：电商、餐饮、制造业各有不同的财务需求\n• 渠道合作：与代账公司合作（B2B2C模式）\n• 下沉市场：三四线城市的小微企业\n→ 预期贡献：贡献50%的新客户增长\n\n【多元化 - 暂不建议】\n→ 资源有限，专注主战场'
                },
                {
                    title: '获客策略（GTM）',
                    instruction: '增长目标中需要净增2840家客户，相当于每月新增约160家。怎么获客？',
                    hints: [
                        'SaaS获客的三大引擎：1) Outbound（销售驱动）2) Inbound（内容/SEO驱动）3) PLG（产品驱动增长）',
                        '中小企业SaaS适合PLG模式：免费试用 → 付费转化。转化率通常3-5%',
                        '代账公司渠道是中小企业财务SaaS的重要获客通道：中国有10万+代账公司，每家服务50-200个客户',
                        '销售团队需要扩编：当前可能只有5-8个销售，需要增长到15-20个'
                    ],
                    prompt: '设计获客策略和渠道组合：',
                    promptKey: 'gtm',
                    reference: '✅ 参考GTM策略：\n\n【渠道组合】\n1. PLG（产品驱动增长）— 月获客80家\n   • 免费版 → 付费版转化率目标5%\n   • 需要月新增1600免费用户\n   • 通过SEO+SEM+社交媒体获取流量\n\n2. 代账公司合作 — 月获客40家\n   • 目标签约50家代账公司，每家每月推荐0-2个客户\n   • 给代账公司返佣/分成（20-30%）\n   • 18个月累计贡献720家客户\n\n3. Outbound销售 — 月获客30家\n   • 扩编到15个SDR+AE\n   • 重点攻坚中型企业（50-500人），客单价更高\n   • 行业展会+线上研讨会获取Leads\n\n4. 渠道/生态 — 月获客10家\n   • 钉钉/企微应用市场上架\n   • 与银行、支付平台合作推荐\n\n总计：月获客160家，18个月2880家（覆盖流失后足够达标）'
                },
                {
                    title: '资源需求与预算',
                    instruction: '策略再好，没有资源也是空谈。需要估算需要投入多少钱、多少人。',
                    hints: [
                        '销售团队扩编：从8人到20人，每人成本约¥30万/年，新增成本约¥360万\n市场投入：PLG流量获取+品牌建设，月预算¥20-40万\n产品研发：AI等新功能开发需要3-5个工程师，约¥150万/年\n代账公司渠道：返佣+BD成本，约¥100万/年',
                        '18个月总投入估算：约¥1500-2000万'
                    ],
                    prompt: '估算实现增长目标需要的资源投入：',
                    promptKey: 'resources',
                    reference: '✅ 参考预算：\n\n【人力成本】\n• 销售团队：+12人 × ¥30万/年 = ¥360万/年\n• 市场团队：+3人 × ¥25万/年 = ¥75万/年\n• 客户成功：+2人 × ¥25万/年 = ¥50万/年\n• 产品研发：+5人 × ¥40万/年 = ¥200万/年\n\n【运营成本】\n• 市场投放（SEO/SEM/内容）：¥30万/月 = ¥540万/18月\n• 代账渠道返佣：¥5万/月 = ¥90万/18月\n• 工具和基础设施：¥10万/月 = ¥180万/18月\n\n【18个月总投入】约¥2,000万\n\n【ROI估算】\nMRR从¥200万到¥600万，ARR从¥2,400万到¥7,200万\n投入产出比：2000万投入 → 增量ARR ¥4,800万\n回本周期：约6-9个月'
                },
                {
                    title: '里程碑与优先级',
                    instruction: '把18个月拆成阶段性里程碑，明确每个阶段的优先级和成功标准。',
                    hints: [
                        'Phase 1（Month 1-6）：打好基础\nPhase 2（Month 7-12）：加速增长  \nPhase 3（Month 13-18）：冲刺目标',
                        '每个Phase要设明确的北极星指标，不要太多KPI',
                        'Phase 1的重点可能是产品和团队，不是获客量'
                    ],
                    prompt: '制定18个月的三阶段里程碑计划：',
                    promptKey: 'milestone',
                    reference: '✅ 参考里程碑：\n\n【Phase 1: 基础建设（Month 1-6）】\n目标：MRR ¥200万 → ¥280万\n• 上线AI智能记账+专业版定价\n• 销售团队扩到12人\n• 代账渠道签约20家\n• PLG免费版上线，月活达5000\n• 关键指标：ARPU从¥1000→¥1400，月新增客户80家\n\n【Phase 2: 增长加速（Month 7-12）】\n目标：MRR ¥280万 → ¥450万\n• 销售团队扩到18人\n• 代账渠道签约40家\n• 推出行业解决方案（电商/餐饮）\n• 月新增客户达130家\n• 关键指标：客户数达3500，月流失率降至3%\n\n【Phase 3: 目标冲刺（Month 13-18）】\n目标：MRR ¥450万 → ¥600万\n• 验证GTM模型可复制性\n• 优化转化漏斗\n• 考虑A轮/Pre-B融资\n• 月新增客户达160家\n• 关键指标：客户数达4500+，ARR ¥7,200万\n\n⚠️ 阶段性Review Gate：\n每3个月做一次阶段性Review，如果核心指标偏差>30%，需要调整策略'
                }
            ],
            takeaway: '增长策略制定五步法：1) 拆解目标 2) Ansoff找机会 3) GTM设计获客 4) 估算资源 5) 设里程碑。核心是"可量化的目标+可执行的路径+可监控的节点"。',
            evaluation: {
                dimensions: [
                    { key: 'structure', label: '结构完整性', desc: '是否覆盖目标拆解/Ansoff/GTM/资源/里程碑', weight: 25 },
                    { key: 'mece', label: 'MECE性', desc: '增长路径是否全面无遗漏', weight: 20 },
                    { key: 'data_quality', label: '数据/假设合理性', desc: '目标拆解和资源估算是否有据可依', weight: 20 },
                    { key: 'insight', label: '洞察深度', desc: '对增长瓶颈和机会的理解', weight: 15 },
                    { key: 'actionability', label: '可执行性', desc: '里程碑是否清晰，GTM是否具体', weight: 20 }
                ],
                rules: {
                    structure: { minChars: 50, keywords: ['目标','拆解','Ansoff','渗透','开发','多元化','获客','GTM','PLG','资源','预算','里程碑','Phase','阶段'] },
                    mece: { minChars: 30, keywords: ['维度','方面','客量','提价','混合','渠道','Upsell','Cross','渗透','留存','流失','转化'] },
                    data_quality: { minChars: 40, keywords: ['MRR','ARR','ARPU','客户','月','年','万','%','转化率','流失率','获客成本','预算','投入'] },
                    insight: { minChars: 60, keywords: ['核心','关键','瓶颈','机会','本质','驱动','挑战','风险','杠杆','优先','复利','LTV','CAC','NDR'] },
                    actionability: { minChars: 40, keywords: ['建议','措施','应该','可以','Phase','阶段','月','目标','KPI','北极星','Review','指标','签约','扩编','上线'] }
                }
            },
            faq: [
                { q: 'Ansoff矩阵四个象限应该优先做哪个？', a: '风险从低到高：市场渗透 > 产品开发 > 市场开发 > 多元化。一般建议从渗透和产品开发入手（利用现有基础），市场开发作为第二增长曲线，多元化风险最高谨慎考虑。但具体优先级取决于公司阶段和资源。' },
                { q: 'SaaS增长的核心指标有哪些？', a: '最关键的5个：1) MRR/ARR（收入）2) NDR（净收入留存率，健康SaaS应>110%）3) LTV/CAC比值（应>3:1）4) CAC Payback Period（应<12个月）5) 月流失率Churn Rate（应<5%）。这些指标构成了SaaS增长的北极星体系。' },
                { q: 'PLG和销售驱动增长怎么选？', a: 'PLG适合：产品易上手、目标用户广、单价相对低（如Notion、Slack）。销售驱动适合：产品复杂、客单价高、决策链长（如Salesforce、SAP）。很多成功的SaaS是混合模式：PLG获客+销售做大客户。中小企业财务SaaS建议PLG为主+渠道合作为辅。' },
                { q: '增长目标拆解时需要考虑流失吗？', a: '绝对需要！很多增长计划失败的根源就是忽略了流失。计算公式：净增客户 = 新增客户 - 流失客户。如果月流失率5%，年流失率约46%（指数衰减）。所以你需要的不仅是"新增X客户"，而是"新增X客户且流失率降到Y%"。' },
                { q: '里程碑Review Gate怎么设？', a: '建议每季度做一次阶段性Review，设置明确的Go/No-Go Gate：1) 核心指标偏差>30%需要调整策略 2) 预算消耗超过50%但进度不到30%需要暂停 3) 关键假设被证伪需要Pivot。Review不是走过场，是真的可能叫停或转向。' }
            ]
        }
    ],

    // Get practice state from localStorage
    _getProgress() {
        const data = localStorage.getItem('cv_practice_progress');
        return data ? JSON.parse(data) : {};
    },

    _saveProgress(caseId, stepIndex, answers) {
        const progress = this._getProgress();
        if (!progress[caseId]) {
            progress[caseId] = { currentStep: 0, answers: {}, completed: false };
        }
        progress[caseId].currentStep = stepIndex;
        progress[caseId].answers = { ...progress[caseId].answers, ...answers };
        if (stepIndex >= this.getCaseById(caseId).steps.length) {
            progress[caseId].completed = true;
        }
        localStorage.setItem('cv_practice_progress', JSON.stringify(progress));
    },

    _getCaseProgress(caseId) {
        return this._getProgress()[caseId] || null;
    },

    getCaseById(id) {
        return this.cases.find(c => c.id === id) || null;
    },

    getCompletedCount() {
        const progress = this._getProgress();
        return Object.values(progress).filter(p => p.completed).length;
    },

    // ===== EVALUATION ENGINE =====
    evaluateAnswers(caseId) {
        const c = this.getCaseById(caseId);
        if (!c || !c.evaluation) return null;
        const progress = this._getCaseProgress(caseId);
        if (!progress || !progress.completed) return null;

        const allAnswers = Object.values(progress.answers).join(' ');
        const totalLen = allAnswers.length;
        const answeredSteps = Object.keys(progress.answers).length;
        const totalSteps = c.steps.length;

        // Score each dimension
        const dimScores = c.evaluation.dimensions.map(dim => {
            const rule = c.evaluation.rules[dim.key];
            if (!rule) return { ...dim, score: 0, comment: '暂无评价规则' };

            // Base score (0-40): length threshold
            let baseScore = 0;
            if (totalLen >= rule.minChars) {
                baseScore = 20;
                baseScore += Math.min(20, Math.floor((totalLen - rule.minChars) / 50) * 5);
            }

            // Keyword score (0-30)
            const matchedKw = rule.keywords.filter(kw => allAnswers.includes(kw)).length;
            const kwScore = Math.round((matchedKw / rule.keywords.length) * 30);

            // Completion score (0-30)
            const completionRate = answeredSteps / totalSteps;
            const completionScore = Math.round(completionRate * 30);

            const rawScore = baseScore + kwScore + completionScore;
            const score = Math.round((rawScore / 100) * dim.weight);

            // Generate comment based on score range
            const pct = rawScore / 100;
            let comment = '';
            if (pct >= 0.7) {
                comment = this._getHighComment(dim.key);
            } else if (pct >= 0.4) {
                comment = this._getMidComment(dim.key);
            } else {
                comment = this._getLowComment(dim.key);
            }

            return { ...dim, score, rawScore: pct, comment };
        });

        const totalScore = dimScores.reduce((s, d) => s + d.score, 0);
        const grade = totalScore >= 85 ? 'S' : totalScore >= 70 ? 'A' : totalScore >= 55 ? 'B' : 'C';

        // Generate suggestions based on weakest dimensions
        const sorted = [...dimScores].sort((a, b) => a.rawScore - b.rawScore);
        const suggestions = sorted.slice(0, 3).map(d =>
            `${d.label}（得分${Math.round(d.rawScore*100)}%）：${this._getSuggestion(d.key)}`
        );

        return { totalScore, grade, dimScores, suggestions, evaluatedAt: new Date().toISOString() };
    },

    _getHighComment(key) {
        const map = {
            structure: '你的分析结构清晰，系统地覆盖了关键步骤，展现了良好的框架思维能力。',
            mece: '拆解框架较为全面，体现了MECE思维的运用。',
            data_quality: '你的假设和引用有较好的数据支撑，量化意识强。',
            insight: '分析有深度，能够透过现象看本质，提出了有价值的见解。',
            actionability: '建议具体可执行，体现了良好的落地思维。'
        };
        return map[key] || '表现良好。';
    },

    _getMidComment(key) {
        const map = {
            structure: '整体框架基本完整，但部分步骤的分析可以更深入和系统。',
            mece: '拆解覆盖了主要方面，但可能存在遗漏或重叠，建议再次检查MECE性。',
            data_quality: '有一定的量化分析，但部分假设缺乏充分的数据支撑或说明。',
            insight: '有不错的分析，但在洞察深度上还有提升空间。尝试多问"为什么"。',
            actionability: '建议有一定方向，但可以更加具体和可量化。尝试加入时间线和预期效果。'
        };
        return map[key] || '有提升空间。';
    },

    _getLowComment(key) {
        const map = {
            structure: '分析结构较松散，建议先用明确的框架（如拆解公式或思维导图）组织思路。',
            mece: '拆解不够系统，可能遗漏了重要维度或存在分类重叠。建议先列出所有可能的方面，再整理归类。',
            data_quality: '缺少量化分析和数据支撑。在商分场景中，"有据可依"是核心能力。尝试为每个观点找到数据来源。',
            insight: '分析停留在表面，缺少深度。建议对关键发现追问"为什么"，找到根本原因。',
            actionability: '建议较为笼统，缺少可落地的行动项。尝试按时间分阶段、为每个建议指定预期效果。'
        };
        return map[key] || '需要加强。';
    },

    _getSuggestion(key) {
        const map = {
            structure: '建议先列出分析框架，确认覆盖所有关键步骤后再展开。使用"总-分-总"的结构让逻辑更清晰。',
            mece: '练习MECE拆解时，先穷尽所有可能（Brainstorm），再按"互斥"原则合并归类。画出树状图帮助检查。',
            data_quality: '养成标注数据来源的习惯——每个数字后面加上"(来源：XX报告/合理估算)"。这会让你的分析更有说服力。',
            insight: '对每个发现追问3次"为什么"（5Why法），通常第3层就能触及根因。同时关注"反直觉"的发现。',
            actionability: '用"动词+对象+量化目标+时间线"的格式写建议。如"建立CSM团队（3人），6个月内将NDR提升至105%"。'
        };
        return map[key] || '继续练习，多参考优秀案例的分析方式。';
    },

    // Save evaluation result
    _saveEvaluation(caseId, result) {
        const progress = this._getProgress();
        if (progress[caseId]) {
            progress[caseId].evaluation = result;
            localStorage.setItem('cv_practice_progress', JSON.stringify(progress));
        }
    },

    getEvaluation(caseId) {
        const progress = this._getCaseProgress(caseId);
        return progress && progress.evaluation ? progress.evaluation : null;
    },

    // ===== FAQ SEARCH =====
    searchFaq(caseId, question) {
        const c = this.getCaseById(caseId);
        if (!c || !c.faq || !question.trim()) return [];

        const q = question.trim().toLowerCase();
        const qChars = q.replace(/[\s,，。？！？]/g, '');

        // Score each FAQ by relevance
        const scored = c.faq.map(item => {
            const faqQ = item.q.toLowerCase();
            const faqChars = faqQ.replace(/[\s,，。？！？]/g, '');

            let score = 0;

            // Exact substring match (highest weight)
            if (faqChars.includes(qChars) || qChars.includes(faqChars)) score += 50;

            // Word-level overlap
            const qWords = q.split(/\s+/);
            const faqWords = faqQ.split(/\s+/);
            const overlap = qWords.filter(w => w.length > 1 && faqQ.includes(w)).length;
            score += overlap * 15;

            // Character-level overlap for Chinese
            const charOverlap = [...qChars].filter(ch => faqChars.includes(ch)).length;
            score += (charOverlap / Math.max(qChars.length, 1)) * 20;

            // Keyword boost
            const keywords = ['如何','怎么','什么','为什么','哪','是否','能否','区别','选择','方法','框架','指标','数据','建议','策略'];
            keywords.forEach(kw => {
                if (q.includes(kw) && faqQ.includes(kw)) score += 5;
            });

            return { ...item, score };
        });

        // Return top matches (score > 10)
        return scored.filter(s => s.score > 10).sort((a, b) => b.score - a.score).slice(0, 3);
    }
};
