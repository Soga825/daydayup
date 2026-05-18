/* ============================================
   CloudVision v0.1 - Application Logic
   ============================================ */

const App = {
    currentPage: 'dashboard',

    init() {
        CVDB.init();
        CVDB.seedDemoData();
        this.bindNav();
        this.renderDashboard();
    },

    // Navigation
    bindNav() {
        document.querySelectorAll('.cv-nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                this.navigateTo(page);
            });
        });
    },

    navigateTo(page) {
        // Update nav
        document.querySelectorAll('.cv-nav-item').forEach(n => n.classList.remove('active'));
        const activeNav = document.querySelector(`.cv-nav-item[data-page="${page}"]`);
        if (activeNav) activeNav.classList.add('active');

        // Update header
        const titles = {
            dashboard: '仪表盘',
            frameworks: '分析框架',
            practice: '辅导练习',
            industries: '行业数据',
            companies: '公司档案',
            ainews: 'AI情报站',
            metrics: '指标追踪',
            learn: '学习文档'
        };
        document.getElementById('cv-page-title').textContent = titles[page] || '仪表盘';

        // Show page
        document.querySelectorAll('.cv-page').forEach(p => p.classList.remove('active'));
        const pageEl = document.getElementById('page-' + page);
        if (pageEl) pageEl.classList.add('active');

        this.currentPage = page;

        // Render page content
        switch(page) {
            case 'dashboard': this.renderDashboard(); break;
            case 'frameworks': this.renderFrameworks(); break;
            case 'practice': this.renderPractice(); break;
            case 'industries': this.renderIndustries(); break;
            case 'companies': this.renderCompanies(); break;
            case 'ainews': this.renderAINews(); break;
            case 'metrics': this.renderMetrics(); break;
            case 'learn': this.renderLearn(); break;
        }
    },

    // ===== DASHBOARD =====
    renderDashboard() {
        const container = document.getElementById('page-dashboard');
        const industryCount = CVDB.count(CVDB.COLLECTIONS.INDUSTRIES);
        const companyCount = CVDB.count(CVDB.COLLECTIONS.COMPANIES);
        const frameworkCount = CVDB.count(CVDB.COLLECTIONS.FRAMEWORKS);
        const metrics = CVDB.getAll(CVDB.COLLECTIONS.METRICS);
        const recentFrameworks = CVDB.getAll(CVDB.COLLECTIONS.FRAMEWORKS).slice(-3).reverse();
        const recentCompanies = CVDB.getAll(CVDB.COLLECTIONS.COMPANIES).slice(-3).reverse();

        container.innerHTML = `
            <!-- Welcome -->
            <div class="cv-welcome">
                <h2>CloudVision v0.1</h2>
                <p>第1周：商业分析基础 | 构建你的个人商业智能系统。本周目标：掌握核心分析框架，搭建数据模型，完成第一份行业分析。</p>
            </div>

            <!-- Metrics Overview -->
            <div class="cv-metrics-grid">
                <div class="cv-metric-card">
                    <div class="cv-metric-label">行业覆盖</div>
                    <div class="cv-metric-value">${industryCount}</div>
                    <div class="cv-metric-change up">目标 10 个行业</div>
                </div>
                <div class="cv-metric-card">
                    <div class="cv-metric-label">公司档案</div>
                    <div class="cv-metric-value">${companyCount}</div>
                    <div class="cv-metric-change up">目标 15 家公司</div>
                </div>
                <div class="cv-metric-card">
                    <div class="cv-metric-label">分析框架</div>
                    <div class="cv-metric-value">${frameworkCount}</div>
                    <div class="cv-metric-change up">本周已完成 1 个</div>
                </div>
                <div class="cv-metric-card">
                    <div class="cv-metric-label">本周进度</div>
                    <div class="cv-metric-value">25%</div>
                    <div class="cv-metric-change neutral">Day 1 of 7</div>
                </div>
            </div>

            <!-- Two Column Layout -->
            <div class="cv-grid-2">
                <!-- Recent Frameworks -->
                <div class="cv-card">
                    <div class="cv-card-header">
                        <div class="cv-card-title">
                            <div class="icon" style="background: var(--cv-primary-bg); color: var(--cv-primary);">📊</div>
                            最近分析
                        </div>
                        <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="App.navigateTo('frameworks')">查看全部</button>
                    </div>
                    ${recentFrameworks.length === 0 ? `
                        <div class="cv-empty-state" style="padding: 30px;">
                            <p>暂无分析记录</p>
                        </div>
                    ` : recentFrameworks.map(fw => `
                        <div class="cv-list-item">
                            <div class="cv-list-item-left">
                                <div class="cv-list-item-icon" style="background: var(--cv-primary-bg); color: var(--cv-primary);">${this._frameworkIcon(fw.type)}</div>
                                <div>
                                    <div class="cv-list-item-title">${fw.title}</div>
                                    <div class="cv-list-item-sub">${fw.target} &middot; ${this._formatDate(fw.createdAt)}</div>
                                </div>
                            </div>
                            <span class="cv-tag cv-tag-blue">${this._frameworkLabel(fw.type)}</span>
                        </div>
                    `).join('')}
                </div>

                <!-- Recent Companies -->
                <div class="cv-card">
                    <div class="cv-card-header">
                        <div class="cv-card-title">
                            <div class="icon" style="background: var(--cv-success-bg); color: var(--cv-success);">🏢</div>
                            最近添加公司
                        </div>
                        <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="App.navigateTo('companies')">查看全部</button>
                    </div>
                    ${recentCompanies.length === 0 ? `
                        <div class="cv-empty-state" style="padding: 30px;">
                            <p>暂无公司档案</p>
                        </div>
                    ` : recentCompanies.map(comp => `
                        <div class="cv-list-item">
                            <div class="cv-list-item-left">
                                <div class="cv-list-item-icon" style="background: var(--cv-success-bg); color: var(--cv-success);">🏢</div>
                                <div>
                                    <div class="cv-list-item-title">${comp.name}</div>
                                    <div class="cv-list-item-sub">${comp.industry} &middot; ${comp.type}</div>
                                </div>
                            </div>
                            <span class="cv-tag cv-tag-green">${comp.industry}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- AI Native Score -->
            ${this._renderAIScoreCard()}

            <!-- Week 1 Goals -->
            <div class="cv-card">
                <div class="cv-card-header">
                    <div class="cv-card-title">
                        <div class="icon" style="background: var(--cv-warning-bg); color: var(--cv-warning);">🎯</div>
                        第1周目标清单
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                    <div style="padding: 16px; background: var(--cv-bg); border-radius: 8px; border-left: 3px solid var(--cv-success);">
                        <div style="font-size: 0.82rem; font-weight: 600; color: var(--cv-success); margin-bottom: 4px;">已完成</div>
                        <div style="font-size: 0.88rem;">CloudVision v0.1 基础框架搭建</div>
                    </div>
                    <div style="padding: 16px; background: var(--cv-bg); border-radius: 8px; border-left: 3px solid var(--cv-warning);">
                        <div style="font-size: 0.82rem; font-weight: 600; color: var(--cv-warning); margin-bottom: 4px;">进行中</div>
                        <div style="font-size: 0.88rem;">掌握 SWOT / 波特五力 / PEST 分析框架</div>
                    </div>
                    <div style="padding: 16px; background: var(--cv-bg); border-radius: 8px; border-left: 3px solid var(--cv-text-muted);">
                        <div style="font-size: 0.82rem; font-weight: 600; color: var(--cv-text-muted); margin-bottom: 4px;">待开始</div>
                        <div style="font-size: 0.88rem;">完成第一个行业深度 SWOT 分析</div>
                    </div>
                    <div style="padding: 16px; background: var(--cv-bg); border-radius: 8px; border-left: 3px solid var(--cv-text-muted);">
                        <div style="font-size: 0.82rem; font-weight: 600; color: var(--cv-text-muted); margin-bottom: 4px;">待开始</div>
                        <div style="font-size: 0.88rem;">整理商业分析框架学习文档</div>
                    </div>
                </div>
            </div>
        `;
    },

    // ===== FRAMEWORKS PAGE =====
    renderFrameworks() {
        const container = document.getElementById('page-frameworks');
        const frameworks = CVDB.getAll(CVDB.COLLECTIONS.FRAMEWORKS);

        const frameworkTypes = [
            { type: 'swot', icon: '🎯', label: 'SWOT分析', desc: '评估优势、劣势、机会和威胁，适用于企业战略分析和竞争环境评估', color: 'var(--cv-primary)', bg: 'var(--cv-primary-bg)' },
            { type: 'porter5', icon: '⚡', label: '波特五力模型', desc: '分析行业竞争结构的五种力量，评估行业吸引力和竞争态势', color: 'var(--cv-secondary)', bg: 'var(--cv-secondary-bg)' },
            { type: 'pest', icon: '🌍', label: 'PEST分析', desc: '分析政治、经济、社会、技术四大宏观环境因素对企业的影响', color: 'var(--cv-success)', bg: 'var(--cv-success-bg)' },
            { type: 'bmc', icon: '🧩', label: '商业模式画布', desc: '系统描述企业如何创造、传递和获取价值的九大要素', color: 'var(--cv-warning)', bg: 'var(--cv-warning-bg)' },
            { type: 'mkt-sizing', icon: '📐', label: '市场规模估算', desc: '用TAM/SAM/SOM和MECE拆解方法，量化目标市场的规模和机会', color: '#0891B2', bg: '#ECFEFF', isNew: true },
            { type: 'profitability', icon: '📉', label: '盈利分析', desc: 'Revenue-Cost分解，定位利润变化根因，是MBB最常见的面试题型之一', color: '#DC2626', bg: '#FEF2F2', isNew: true },
            { type: 'mkt-entry', icon: '🚀', label: '市场进入评估', desc: '评估是否应该进入新市场、如何进入，涵盖吸引力/竞争/能力/策略', color: '#7C3AED', bg: '#F5F3FF', isNew: true },
            { type: 'value-chain', icon: '🔗', label: '价值链分析', desc: 'Porter价值链模型，分析企业价值创造活动的各个环节和竞争优势来源', color: '#059669', bg: '#ECFDF5', isNew: true },
            { type: 'three-c', icon: '🔍', label: '3C分析', desc: '从Customer客户、Company自身、Competitor竞争对手三维度制定竞争策略', color: '#D97706', bg: '#FFFBEB', isNew: true }
        ];

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">创建新分析</h3>
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">选择一个分析框架开始你的商业分析</p>
                </div>
                <button class="cv-btn cv-btn-primary" onclick="App.showFrameworkList()">+ 新建分析</button>
            </div>

            <!-- Framework Type Cards -->
            <div class="cv-grid-3" style="margin-bottom: 32px;">
                ${frameworkTypes.map(ft => `
                    <div class="framework-card" onclick="App.openFrameworkEditor('${ft.type}')">
                        <div class="framework-icon" style="background: ${ft.bg}; color: ${ft.color};">${ft.icon}</div>
                        <h3>${ft.label}${ft.isNew ? ' <span style="font-size:0.65rem;background:var(--cv-danger);color:white;padding:1px 6px;border-radius:10px;vertical-align:middle;">NEW</span>' : ''}</h3>
                        <p>${ft.desc}</p>
                    </div>
                `).join('')}
            </div>

            <!-- Saved Frameworks -->
            <div class="cv-card">
                <div class="cv-card-header">
                    <div class="cv-card-title">
                        <div class="icon" style="background: var(--cv-primary-bg); color: var(--cv-primary);">📁</div>
                        已保存的分析 (${frameworks.length})
                    </div>
                </div>
                ${frameworks.length === 0 ? `
                    <div class="cv-empty-state">
                        <div class="empty-icon">📊</div>
                        <h3>暂无分析记录</h3>
                        <p>选择上方的分析框架，开始你的第一份商业分析</p>
                    </div>
                ` : `
                    <div class="cv-table-container">
                        <table class="cv-table">
                            <thead>
                                <tr>
                                    <th>分析标题</th>
                                    <th>框架类型</th>
                                    <th>分析对象</th>
                                    <th>创建时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${frameworks.reverse().map(fw => `
                                    <tr>
                                        <td><strong>${fw.title}</strong></td>
                                        <td><span class="cv-tag ${this._frameworkTagClass(fw.type)}">${this._frameworkIcon(fw.type)} ${this._frameworkLabel(fw.type)}</span></td>
                                        <td>${fw.target}</td>
                                        <td>${this._formatDate(fw.createdAt)}</td>
                                        <td>
                                            <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="App.viewFramework('${fw.id}')">查看</button>
                                            <button class="cv-btn cv-btn-danger cv-btn-sm" onclick="App.deleteFramework('${fw.id}')">删除</button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `}
            </div>
        `;
    },

    openFrameworkEditor(type) {
        let formHTML = '';
        let formTitle = '';

        switch(type) {
            case 'swot':
                formTitle = 'SWOT 分析';
                formHTML = `
                    <div class="swot-grid">
                        <div class="swot-cell swot-strengths">
                            <h4 style="color: var(--cv-success);">💪 Strengths 优势</h4>
                            <textarea id="fw-strengths" placeholder="内部优势因素..."></textarea>
                        </div>
                        <div class="swot-cell swot-weaknesses">
                            <h4 style="color: var(--cv-danger);">⚠️ Weaknesses 劣势</h4>
                            <textarea id="fw-weaknesses" placeholder="内部劣势因素..."></textarea>
                        </div>
                        <div class="swot-cell swot-opportunities">
                            <h4 style="color: var(--cv-primary);">🚀 Opportunities 机会</h4>
                            <textarea id="fw-opportunities" placeholder="外部机会因素..."></textarea>
                        </div>
                        <div class="swot-cell swot-threats">
                            <h4 style="color: var(--cv-warning);">🌪️ Threats 威胁</h4>
                            <textarea id="fw-threats" placeholder="外部威胁因素..."></textarea>
                        </div>
                    </div>
                `;
                break;
            case 'porter5':
                formTitle = "Porter's Five Forces";
                formHTML = `
                    <div class="porter-container">
                        <div class="porter-side">
                            <div class="porter-force">
                                <h5>🔍 新进入者威胁</h5>
                                <textarea id="fw-newentrants" placeholder="分析新竞争者进入壁垒..."></textarea>
                            </div>
                        </div>
                        <div class="porter-side">
                            <div class="porter-force">
                                <h5>🔄 替代品威胁</h5>
                                <textarea id="fw-substitutes" placeholder="分析替代产品/服务..."></textarea>
                            </div>
                        </div>
                        <div class="porter-center">
                            <h4>行业竞争激烈程度</h4>
                            <textarea id="fw-rivalry" placeholder="分析现有竞争者之间的竞争强度..."></textarea>
                        </div>
                        <div class="porter-side">
                            <div class="porter-force">
                                <h5>🛒 买方议价能力</h5>
                                <textarea id="fw-buyers" placeholder="分析客户/买方的议价能力..."></textarea>
                            </div>
                        </div>
                        <div class="porter-side">
                            <div class="porter-force">
                                <h5>🏭 供应商议价能力</h5>
                                <textarea id="fw-suppliers" placeholder="分析供应商的议价能力..."></textarea>
                            </div>
                        </div>
                    </div>
                `;
                break;
            case 'pest':
                formTitle = 'PEST Analysis';
                formHTML = `
                    <div class="pest-grid">
                        <div class="pest-cell pest-political">
                            <h4 style="color: var(--cv-danger);">🏛️ Political 政治因素</h4>
                            <textarea id="fw-political" placeholder="政策法规、政府稳定性、贸易政策..."></textarea>
                        </div>
                        <div class="pest-cell pest-economic">
                            <h4 style="color: var(--cv-primary);">💰 Economic 经济因素</h4>
                            <textarea id="fw-economic" placeholder="GDP、通胀、利率、汇率、经济周期..."></textarea>
                        </div>
                        <div class="pest-cell pest-social">
                            <h4 style="color: var(--cv-secondary);">👥 Social 社会因素</h4>
                            <textarea id="fw-social" placeholder="人口结构、消费习惯、文化趋势、教育水平..."></textarea>
                        </div>
                        <div class="pest-cell pest-technological">
                            <h4 style="color: var(--cv-success);">🔬 Technological 技术因素</h4>
                            <textarea id="fw-technological" placeholder="技术创新、自动化、R&D投入、数字化转型..."></textarea>
                        </div>
                    </div>
                `;
                break;
            case 'bmc':
                formTitle = 'Business Model Canvas';
                formHTML = `
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                        <div style="padding: 16px; background: #EFF6FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">🔑 核心伙伴</h5>
                            <textarea id="fw-partners" placeholder="关键合作伙伴和供应商..." style="width:100%;min-height:60px;border:1px solid #BFDBFE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #F5F3FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">🎯 核心活动</h5>
                            <textarea id="fw-activities" placeholder="关键业务活动..." style="width:100%;min-height:60px;border:1px solid #DDD6FE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #ECFDF5; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">💎 价值主张</h5>
                            <textarea id="fw-valueprop" placeholder="为顾客创造的核心价值..." style="width:100%;min-height:80px;border:1px solid #A7F3D0;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #FEF3C7; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">👥 客户关系</h5>
                            <textarea id="fw-relationships" placeholder="如何维护客户关系..." style="width:100%;min-height:60px;border:1px solid #FDE68A;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #FEE2E2; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">📦 客户细分</h5>
                            <textarea id="fw-segments" placeholder="目标客户群体..." style="width:100%;min-height:60px;border:1px solid #FECACA;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #E0E7FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">🛤️ 渠道通路</h5>
                            <textarea id="fw-channels" placeholder="如何触达客户..." style="width:100%;min-height:60px;border:1px solid #C7D2FE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #DBEAFE; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">💰 收入来源</h5>
                            <textarea id="fw-revenue" placeholder="如何赚钱..." style="width:100%;min-height:60px;border:1px solid #BFDBFE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #F3F4F6; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">💵 成本结构</h5>
                            <textarea id="fw-costs" placeholder="主要成本构成..." style="width:100%;min-height:60px;border:1px solid #D1D5DB;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                    </div>
                `;
                break;
            // ===== NEW: Market Sizing =====
            case 'mkt-sizing':
                formTitle = '市场规模估算';
                formHTML = `
                    <div style="background: var(--cv-info-bg); padding: 16px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem;">
                        <strong>TAM/SAM/SOM</strong> — Total Addressable Market（总可寻址市场）> Serviceable Available Market（可服务市场）> Serviceable Obtainable Market（可获得市场）
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">📐 估算方法</label>
                        <select class="cv-form-select" id="fw-method">
                            <option value="bottom-up">自下而上（需求端汇总）</option>
                            <option value="top-down">自上而下（供给端拆解）</option>
                            <option value="both">两种方法交叉验证</option>
                        </select>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                        <div style="padding: 14px; background: #DBEAFE; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">TAM - 总市场</h5>
                            <textarea id="fw-tam" placeholder="总可寻址市场规模..." style="width:100%;min-height:60px;border:1px solid #93C5FD;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 14px; background: #EFF6FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">SAM - 可服务市场</h5>
                            <textarea id="fw-sam" placeholder="可服务市场规模..." style="width:100%;min-height:60px;border:1px solid #BFDBFE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 14px; background: #F0F9FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">SOM - 可获得市场</h5>
                            <textarea id="fw-som" placeholder="可获得市场规模..." style="width:100%;min-height:60px;border:1px solid #BAE6FD;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">🔑 关键假设</label>
                        <textarea class="cv-form-textarea" id="fw-assumptions" placeholder="列出你的关键假设及其依据..."></textarea>
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">📊 估算过程</label>
                        <textarea class="cv-form-textarea" id="fw-calculation" placeholder="详细写出计算步骤..." style="min-height: 120px;"></textarea>
                    </div>
                    <div style="margin-top: 8px;">
                        <label class="cv-form-label">📌 数据来源标注</label>
                        <p style="font-size: 0.78rem; color: var(--cv-text-muted); margin-bottom: 8px;">为你的关键指标标注数据来源，提升分析的可靠性和说服力</p>
                        <div class="cv-datasource-list" id="fw-ds-list-mkt">
                            <div class="cv-datasource-row cv-datasource-header">
                                <div>指标名称</div>
                                <div>来源类型</div>
                                <div>来源说明</div>
                                <div>可靠性</div>
                                <div></div>
                            </div>
                        </div>
                        <button class="cv-datasource-add" onclick="App.addDataSourceRow('fw-ds-list-mkt')">+ 添加来源</button>
                    </div>
                `;
                break;
            // ===== NEW: Profitability =====
            case 'profitability':
                formTitle = '盈利分析';
                formHTML = `
                    <div style="background: var(--cv-danger-bg); padding: 16px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem;">
                        <strong>核心公式：</strong>利润 = Revenue - Cost = (客户数 × ARPU) - (COGS + S&M + R&D + G&A)
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                        <div style="padding: 16px; background: #ECFDF5; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">📈 Revenue 分析</h5>
                            <textarea id="fw-revenue" placeholder="客户数趋势、ARPU变化、NDR..." style="width:100%;min-height:80px;border:1px solid #A7F3D0;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #FEF2F2; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">📉 Cost 分析</h5>
                            <textarea id="fw-cost" placeholder="COGS、S&M、R&D、G&A各项变化..." style="width:100%;min-height:80px;border:1px solid #FECACA;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                    </div>
                    <div style="padding: 16px; background: #FEF3C7; border-radius: 8px; margin-bottom: 16px;">
                        <h5 style="font-size: 0.85rem; margin-bottom: 8px;">🎯 根因定位（Top 2-3）</h5>
                        <textarea id="fw-rootcause" placeholder="最重要的2-3个根因及其影响程度..." style="width:100%;min-height:60px;border:1px solid #FDE68A;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">💡 改进建议</label>
                        <textarea class="cv-form-textarea" id="fw-recommendation" placeholder="短期/中期/长期改进建议..."></textarea>
                    </div>
                    <div style="margin-top: 8px;">
                        <label class="cv-form-label">📌 数据来源标注</label>
                        <p style="font-size: 0.78rem; color: var(--cv-text-muted); margin-bottom: 8px;">标注各项财务数据/指标的来源，增强分析可信度</p>
                        <div class="cv-datasource-list" id="fw-ds-list-pft">
                            <div class="cv-datasource-row cv-datasource-header">
                                <div>指标名称</div>
                                <div>来源类型</div>
                                <div>来源说明</div>
                                <div>可靠性</div>
                                <div></div>
                            </div>
                        </div>
                        <button class="cv-datasource-add" onclick="App.addDataSourceRow('fw-ds-list-pft')">+ 添加来源</button>
                    </div>
                `;
                break;
            // ===== NEW: Market Entry =====
            case 'mkt-entry':
                formTitle = '市场进入评估';
                formHTML = `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <div style="padding: 16px; background: #EFF6FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">🌐 市场吸引力</h5>
                            <textarea id="fw-attractiveness" placeholder="市场规模、增速、利润潜力..." style="width:100%;min-height:70px;border:1px solid #BFDBFE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #F5F3FF; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">⚔️ 竞争格局</h5>
                            <textarea id="fw-competition" placeholder="主要玩家、竞争壁垒..." style="width:100%;min-height:70px;border:1px solid #DDD6FE;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #ECFDF5; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">💪 自身能力</h5>
                            <textarea id="fw-capability" placeholder="核心优势、需要弥补的差距..." style="width:100%;min-height:70px;border:1px solid #A7F3D0;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 16px; background: #FEF3C7; border-radius: 8px;">
                            <h5 style="font-size: 0.85rem; margin-bottom: 8px;">🚀 进入策略</h5>
                            <textarea id="fw-strategy" placeholder="进入模式、细分市场、节奏..." style="width:100%;min-height:70px;border:1px solid #FDE68A;border-radius:6px;padding:8px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                    </div>
                    <div class="cv-form-group" style="margin-top: 16px;">
                        <label class="cv-form-label">⚠️ 风险评估 & Go/No-Go</label>
                        <textarea class="cv-form-textarea" id="fw-decision" placeholder="关键风险、决策建议及前提条件..."></textarea>
                    </div>
                `;
                break;
            // ===== NEW: Value Chain =====
            case 'value-chain':
                formTitle = '价值链分析';
                formHTML = `
                    <div style="background: var(--cv-success-bg); padding: 16px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem;">
                        <strong>Porter价值链：</strong>企业活动分为主活动（ inbound → operations → outbound → marketing → service）和支持活动（infrastructure, HR, tech dev, procurement），每个环节都可以成为竞争优势来源。
                    </div>
                    <h5 style="font-size: 0.9rem; margin-bottom: 12px;">🔧 主活动 (Primary Activities)</h5>
                    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 20px;">
                        ${['入站物流|inbound','运营|operations','出站物流|outbound','营销销售|marketing','服务|service'].map(s => {
                            const [label, key] = s.split('|');
                            return `<div style="padding:12px;background:#ECFDF5;border-radius:8px;text-align:center;">
                                <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">${label}</div>
                                <textarea id="fw-vc-${key}" placeholder="..." style="width:100%;min-height:50px;border:1px solid #A7F3D0;border-radius:4px;padding:6px;font-size:0.78rem;resize:vertical;font-family:inherit;"></textarea>
                            </div>`;
                        }).join('')}
                    </div>
                    <h5 style="font-size: 0.9rem; margin-bottom: 12px;">🏗️ 支持活动 (Support Activities)</h5>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                        ${['企业基础设施|infra','人力资源管理|hr','技术开发|techdev','采购|procurement'].map(s => {
                            const [label, key] = s.split('|');
                            return `<div style="padding:12px;background:#F5F3FF;border-radius:8px;text-align:center;">
                                <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">${label}</div>
                                <textarea id="fw-vc-${key}" placeholder="..." style="width:100%;min-height:50px;border:1px solid #DDD6FE;border-radius:4px;padding:6px;font-size:0.78rem;resize:vertical;font-family:inherit;"></textarea>
                            </div>`;
                        }).join('')}
                    </div>
                `;
                break;
            // ===== NEW: 3C =====
            case 'three-c':
                formTitle = '3C分析';
                formHTML = `
                    <div style="background: var(--cv-warning-bg); padding: 16px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem;">
                        <strong>3C = Customer + Company + Competitor</strong>，由大前研一提出，通过三个维度的交叉分析找到战略定位。
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
                        <div style="padding: 20px; background: #EFF6FF; border-radius: 8px;">
                            <h5 style="font-size: 0.95rem; margin-bottom: 10px;">👥 Customer 客户</h5>
                            <textarea id="fw-customer" placeholder="客户是谁？\n未被满足的需求？\n购买决策因素？\n客户痛点？\n客户细分？" style="width:100%;min-height:150px;border:1px solid #BFDBFE;border-radius:6px;padding:10px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 20px; background: #ECFDF5; border-radius: 8px;">
                            <h5 style="font-size: 0.95rem; margin-bottom: 10px;">🏢 Company 自身</h5>
                            <textarea id="fw-company3c" placeholder="核心能力？\n差异化优势？\n资源与壁垒？\n短板和差距？\n战略目标？" style="width:100%;min-height:150px;border:1px solid #A7F3D0;border-radius:6px;padding:10px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                        <div style="padding: 20px; background: #FEF2F2; border-radius: 8px;">
                            <h5 style="font-size: 0.95rem; margin-bottom: 10px;">⚔️ Competitor 竞争对手</h5>
                            <textarea id="fw-competitor" placeholder="主要竞品是谁？\n他们的优势和策略？\n市场份额？\n我们的相对位置？\n竞争趋势？" style="width:100%;min-height:150px;border:1px solid #FECACA;border-radius:6px;padding:10px;font-size:0.85rem;resize:vertical;font-family:inherit;"></textarea>
                        </div>
                    </div>
                    <div class="cv-form-group" style="margin-top: 16px;">
                        <label class="cv-form-label">🎯 战略结论</label>
                        <textarea class="cv-form-textarea" id="fw-conclusion" placeholder="基于3C分析的交叉发现，得出什么战略建议？"></textarea>
                    </div>
                `;
                break;
        }

        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal">
                <div class="cv-modal-header">
                    <h3>${this._frameworkIcon(type)} ${formTitle}</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <div class="cv-form-group">
                        <label class="cv-form-label">分析标题</label>
                        <input type="text" class="cv-form-input" id="fw-title" placeholder="例：腾讯云SWOT分析">
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">分析对象</label>
                        <input type="text" class="cv-form-input" id="fw-target" placeholder="例：腾讯云 / 云计算行业 / Salesforce">
                    </div>
                    ${formHTML}
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">取消</button>
                    <button class="cv-btn cv-btn-primary" onclick="App.saveFramework('${type}')">保存分析</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    saveFramework(type) {
        const title = document.getElementById('fw-title').value.trim();
        const target = document.getElementById('fw-target').value.trim();

        if (!title || !target) {
            alert('请填写分析标题和分析对象');
            return;
        }

        let data = {};

        switch(type) {
            case 'swot':
                data = {
                    strengths: document.getElementById('fw-strengths').value,
                    weaknesses: document.getElementById('fw-weaknesses').value,
                    opportunities: document.getElementById('fw-opportunities').value,
                    threats: document.getElementById('fw-threats').value
                };
                break;
            case 'porter5':
                data = {
                    newentrants: document.getElementById('fw-newentrants').value,
                    substitutes: document.getElementById('fw-substitutes').value,
                    rivalry: document.getElementById('fw-rivalry').value,
                    buyers: document.getElementById('fw-buyers').value,
                    suppliers: document.getElementById('fw-suppliers').value
                };
                break;
            case 'pest':
                data = {
                    political: document.getElementById('fw-political').value,
                    economic: document.getElementById('fw-economic').value,
                    social: document.getElementById('fw-social').value,
                    technological: document.getElementById('fw-technological').value
                };
                break;
            case 'bmc':
                data = {
                    partners: document.getElementById('fw-partners').value,
                    activities: document.getElementById('fw-activities').value,
                    valueprop: document.getElementById('fw-valueprop').value,
                    relationships: document.getElementById('fw-relationships').value,
                    segments: document.getElementById('fw-segments').value,
                    channels: document.getElementById('fw-channels').value,
                    revenue: document.getElementById('fw-revenue').value,
                    costs: document.getElementById('fw-costs').value
                };
                break;
            case 'mkt-sizing':
                data = {
                    method: document.getElementById('fw-method').value,
                    tam: document.getElementById('fw-tam').value,
                    sam: document.getElementById('fw-sam').value,
                    som: document.getElementById('fw-som').value,
                    assumptions: document.getElementById('fw-assumptions').value,
                    calculation: document.getElementById('fw-calculation').value,
                    dataSources: this._collectDataSources('fw-ds-list-mkt')
                };
                break;
            case 'profitability':
                data = {
                    revenue: document.getElementById('fw-revenue').value,
                    cost: document.getElementById('fw-cost').value,
                    rootcause: document.getElementById('fw-rootcause').value,
                    recommendation: document.getElementById('fw-recommendation').value,
                    dataSources: this._collectDataSources('fw-ds-list-pft')
                };
                break;
            case 'mkt-entry':
                data = {
                    attractiveness: document.getElementById('fw-attractiveness').value,
                    competition: document.getElementById('fw-competition').value,
                    capability: document.getElementById('fw-capability').value,
                    strategy: document.getElementById('fw-strategy').value,
                    decision: document.getElementById('fw-decision').value
                };
                break;
            case 'value-chain':
                data = {
                    inbound: document.getElementById('fw-vc-inbound').value,
                    operations: document.getElementById('fw-vc-operations').value,
                    outbound: document.getElementById('fw-vc-outbound').value,
                    marketing: document.getElementById('fw-vc-marketing').value,
                    service: document.getElementById('fw-vc-service').value,
                    infra: document.getElementById('fw-vc-infra').value,
                    hr: document.getElementById('fw-vc-hr').value,
                    techdev: document.getElementById('fw-vc-techdev').value,
                    procurement: document.getElementById('fw-vc-procurement').value
                };
                break;
            case 'three-c':
                data = {
                    customer: document.getElementById('fw-customer').value,
                    company: document.getElementById('fw-company3c').value,
                    competitor: document.getElementById('fw-competitor').value,
                    conclusion: document.getElementById('fw-conclusion').value
                };
                break;
        }

        CVDB.create(CVDB.COLLECTIONS.FRAMEWORKS, { type, title, target, data });
        this.closeModal('modal-framework');
        this.renderFrameworks();
    },

    viewFramework(id) {
        const fw = CVDB.getById(CVDB.COLLECTIONS.FRAMEWORKS, id);
        if (!fw) return;

        let contentHTML = '';

        switch(fw.type) {
            case 'swot':
                contentHTML = `
                    <div class="swot-grid">
                        <div class="swot-cell swot-strengths">
                            <h4 style="color: var(--cv-success);">💪 Strengths 优势</h4>
                            <div style="font-size: 0.88rem; white-space: pre-wrap;">${fw.data.strengths || '未填写'}</div>
                        </div>
                        <div class="swot-cell swot-weaknesses">
                            <h4 style="color: var(--cv-danger);">⚠️ Weaknesses 劣势</h4>
                            <div style="font-size: 0.88rem; white-space: pre-wrap;">${fw.data.weaknesses || '未填写'}</div>
                        </div>
                        <div class="swot-cell swot-opportunities">
                            <h4 style="color: var(--cv-primary);">🚀 Opportunities 机会</h4>
                            <div style="font-size: 0.88rem; white-space: pre-wrap;">${fw.data.opportunities || '未填写'}</div>
                        </div>
                        <div class="swot-cell swot-threats">
                            <h4 style="color: var(--cv-warning);">🌪️ Threats 威胁</h4>
                            <div style="font-size: 0.88rem; white-space: pre-wrap;">${fw.data.threats || '未填写'}</div>
                        </div>
                    </div>
                `;
                break;
            case 'porter5':
                contentHTML = `
                    <div class="porter-container">
                        <div class="porter-side"><div class="porter-force"><h5>🔍 新进入者威胁</h5><div style="font-size:0.85rem;white-space:pre-wrap;">${fw.data.newentrants||'未填写'}</div></div></div>
                        <div class="porter-side"><div class="porter-force"><h5>🔄 替代品威胁</h5><div style="font-size:0.85rem;white-space:pre-wrap;">${fw.data.substitutes||'未填写'}</div></div></div>
                        <div class="porter-center"><h4>行业竞争激烈程度</h4><div style="font-size:0.88rem;white-space:pre-wrap;">${fw.data.rivalry||'未填写'}</div></div>
                        <div class="porter-side"><div class="porter-force"><h5>🛒 买方议价能力</h5><div style="font-size:0.85rem;white-space:pre-wrap;">${fw.data.buyers||'未填写'}</div></div></div>
                        <div class="porter-side"><div class="porter-force"><h5>🏭 供应商议价能力</h5><div style="font-size:0.85rem;white-space:pre-wrap;">${fw.data.suppliers||'未填写'}</div></div></div>
                    </div>
                `;
                break;
            case 'pest':
                contentHTML = `
                    <div class="pest-grid">
                        <div class="pest-cell pest-political"><h4>🏛️ Political</h4><div style="font-size:0.88rem;white-space:pre-wrap;">${fw.data.political||'未填写'}</div></div>
                        <div class="pest-cell pest-economic"><h4>💰 Economic</h4><div style="font-size:0.88rem;white-space:pre-wrap;">${fw.data.economic||'未填写'}</div></div>
                        <div class="pest-cell pest-social"><h4>👥 Social</h4><div style="font-size:0.88rem;white-space:pre-wrap;">${fw.data.social||'未填写'}</div></div>
                        <div class="pest-cell pest-technological"><h4>🔬 Technological</h4><div style="font-size:0.88rem;white-space:pre-wrap;">${fw.data.technological||'未填写'}</div></div>
                    </div>
                `;
                break;
            case 'bmc':
                contentHTML = `
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                        <div style="padding:14px;background:#EFF6FF;border-radius:8px;"><strong>🔑 核心伙伴：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.partners||'未填写'}</div></div>
                        <div style="padding:14px;background:#F5F3FF;border-radius:8px;"><strong>🎯 核心活动：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.activities||'未填写'}</div></div>
                        <div style="padding:14px;background:#ECFDF5;border-radius:8px;"><strong>💎 价值主张：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.valueprop||'未填写'}</div></div>
                        <div style="padding:14px;background:#FEF3C7;border-radius:8px;"><strong>👥 客户关系：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.relationships||'未填写'}</div></div>
                        <div style="padding:14px;background:#FEE2E2;border-radius:8px;"><strong>📦 客户细分：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.segments||'未填写'}</div></div>
                        <div style="padding:14px;background:#E0E7FF;border-radius:8px;"><strong>🛤️ 渠道通路：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.channels||'未填写'}</div></div>
                        <div style="padding:14px;background:#DBEAFE;border-radius:8px;"><strong>💰 收入来源：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.revenue||'未填写'}</div></div>
                        <div style="padding:14px;background:#F3F4F6;border-radius:8px;"><strong>💵 成本结构：</strong><div style="white-space:pre-wrap;margin-top:6px;">${fw.data.costs||'未填写'}</div></div>
                    </div>
                `;
                break;
        }

        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 760px;">
                <div class="cv-modal-header">
                    <h3>${this._frameworkIcon(fw.type)} ${fw.title}</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary); margin-bottom: 20px;">
                        分析对象：${fw.target} &middot; 创建于 ${this._formatDate(fw.createdAt)}
                    </p>
                    ${contentHTML}
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">关闭</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    deleteFramework(id) {
        if (confirm('确定删除这条分析记录吗？')) {
            CVDB.delete(CVDB.COLLECTIONS.FRAMEWORKS, id);
            this.renderFrameworks();
        }
    },

    // ===== INDUSTRIES PAGE =====
    renderIndustries() {
        const container = document.getElementById('page-industries');
        const industries = CVDB.getAll(CVDB.COLLECTIONS.INDUSTRIES);

        const categoryColors = {
            '科技': 'blue', '金融': 'purple', '消费': 'green'
        };

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">行业数据管理</h3>
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">跟踪和分析目标行业的核心信息</p>
                </div>
                <button class="cv-btn cv-btn-primary" onclick="App.showIndustryForm()">+ 添加行业</button>
            </div>

            <div class="cv-grid-3">
                ${industries.length === 0 ? `
                    <div class="cv-card" style="grid-column: 1/-1;">
                        <div class="cv-empty-state">
                            <div class="empty-icon">🏢</div>
                            <h3>暂无行业数据</h3>
                            <p>点击"添加行业"开始录入你的目标行业</p>
                        </div>
                    </div>
                ` : industries.map(ind => {
                    const color = categoryColors[ind.category] || 'gray';
                    const priorityMap = { high: '高优先', medium: '中优先', low: '低优先' };
                    const priorityClass = { high: 'red', medium: 'yellow', low: 'gray' };
                    return `
                        <div class="cv-card" style="cursor: default;">
                            <div style="display: flex; align-items: start; justify-content: space-between; margin-bottom: 12px;">
                                <span class="cv-tag cv-tag-${color}">${ind.category}</span>
                                <span class="cv-tag cv-tag-${priorityClass[ind.priority] || 'gray'}">${priorityMap[ind.priority] || ind.priority}</span>
                            </div>
                            <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 8px;">${ind.name}</h4>
                            <p style="font-size: 0.82rem; color: var(--cv-text-secondary); margin-bottom: 16px; line-height: 1.5;">${ind.description || ''}</p>
                            <div style="display: flex; gap: 8px; justify-content: flex-end;">
                                <button class="cv-btn cv-btn-danger cv-btn-sm" onclick="App.deleteIndustry('${ind.id}')">删除</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    showIndustryForm() {
        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal">
                <div class="cv-modal-header">
                    <h3>🏢 添加行业</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <div class="cv-form-group">
                        <label class="cv-form-label">行业名称</label>
                        <input type="text" class="cv-form-input" id="ind-name" placeholder="例：云计算/SaaS">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="cv-form-group">
                            <label class="cv-form-label">行业分类</label>
                            <select class="cv-form-select" id="ind-category">
                                <option value="科技">科技</option>
                                <option value="金融">金融</option>
                                <option value="消费">消费</option>
                                <option value="医疗">医疗</option>
                                <option value="教育">教育</option>
                                <option value="制造">制造</option>
                                <option value="其他">其他</option>
                            </select>
                        </div>
                        <div class="cv-form-group">
                            <label class="cv-form-label">优先级</label>
                            <select class="cv-form-select" id="ind-priority">
                                <option value="high">高优先</option>
                                <option value="medium">中优先</option>
                                <option value="low">低优先</option>
                            </select>
                        </div>
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">行业描述</label>
                        <textarea class="cv-form-textarea" id="ind-desc" placeholder="简要描述这个行业的主要领域和关注点..."></textarea>
                    </div>
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">取消</button>
                    <button class="cv-btn cv-btn-primary" onclick="App.saveIndustry()">保存</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    saveIndustry() {
        const name = document.getElementById('ind-name').value.trim();
        if (!name) { alert('请填写行业名称'); return; }
        CVDB.create(CVDB.COLLECTIONS.INDUSTRIES, {
            name,
            category: document.getElementById('ind-category').value,
            description: document.getElementById('ind-desc').value,
            status: 'active',
            priority: document.getElementById('ind-priority').value
        });
        this.closeModal('modal-framework');
        this.renderIndustries();
    },

    deleteIndustry(id) {
        if (confirm('确定删除这个行业吗？')) {
            CVDB.delete(CVDB.COLLECTIONS.INDUSTRIES, id);
            this.renderIndustries();
        }
    },

    // ===== COMPANIES PAGE =====
    renderCompanies() {
        const container = document.getElementById('page-companies');
        const companies = CVDB.getAll(CVDB.COLLECTIONS.COMPANIES);

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">公司档案管理</h3>
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">维护目标公司的核心信息和分析</p>
                </div>
                <button class="cv-btn cv-btn-primary" onclick="App.showCompanyForm()">+ 添加公司</button>
            </div>

            ${companies.length === 0 ? `
                <div class="cv-card">
                    <div class="cv-empty-state">
                        <div class="empty-icon">🏢</div>
                        <h3>暂无公司档案</h3>
                        <p>点击"添加公司"开始录入你的目标公司</p>
                    </div>
                </div>
            ` : `
                <div class="cv-table-container">
                    <table class="cv-table">
                        <thead>
                            <tr>
                                <th>公司名称</th>
                                <th>行业</th>
                                <th>类型</th>
                                <th>规模</th>
                                <th>地区</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${companies.reverse().map(comp => `
                                <tr>
                                    <td><strong>${comp.name}</strong><br><span style="font-size:0.78rem;color:var(--cv-text-muted);">${comp.description ? comp.description.substring(0, 40) + '...' : ''}</span></td>
                                    <td><span class="cv-tag cv-tag-blue">${comp.industry}</span></td>
                                    <td>${comp.type}</td>
                                    <td>${comp.employees || '-'}</td>
                                    <td>${comp.region || '-'}</td>
                                    <td>
                                        <button class="cv-btn cv-btn-danger cv-btn-sm" onclick="App.deleteCompany('${comp.id}')">删除</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `}
        `;
    },

    showCompanyForm() {
        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 600px;">
                <div class="cv-modal-header">
                    <h3>🏢 添加公司</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <div class="cv-form-group">
                        <label class="cv-form-label">公司名称</label>
                        <input type="text" class="cv-form-input" id="comp-name" placeholder="例：腾讯云">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="cv-form-group">
                            <label class="cv-form-label">所属行业</label>
                            <input type="text" class="cv-form-input" id="comp-industry" placeholder="例：云计算/SaaS">
                        </div>
                        <div class="cv-form-group">
                            <label class="cv-form-label">公司类型</label>
                            <select class="cv-form-select" id="comp-type">
                                <option value="上市公司">上市公司</option>
                                <option value="独角兽">独角兽</option>
                                <option value="创业公司">创业公司</option>
                                <option value="国企">国企</option>
                                <option value="外企">外企</option>
                            </select>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
                        <div class="cv-form-group">
                            <label class="cv-form-label">营收规模</label>
                            <input type="text" class="cv-form-input" id="comp-revenue" placeholder="例：500亿+">
                        </div>
                        <div class="cv-form-group">
                            <label class="cv-form-label">员工数</label>
                            <input type="text" class="cv-form-input" id="comp-employees" placeholder="例：10000+">
                        </div>
                        <div class="cv-form-group">
                            <label class="cv-form-label">地区</label>
                            <input type="text" class="cv-form-input" id="comp-region" placeholder="例：中国">
                        </div>
                    </div>
                    <div class="cv-form-group">
                        <label class="cv-form-label">公司简介</label>
                        <textarea class="cv-form-textarea" id="comp-desc" placeholder="简要描述这家公司的业务和特点..."></textarea>
                    </div>
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">取消</button>
                    <button class="cv-btn cv-btn-primary" onclick="App.saveCompany()">保存</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    saveCompany() {
        const name = document.getElementById('comp-name').value.trim();
        if (!name) { alert('请填写公司名称'); return; }
        CVDB.create(CVDB.COLLECTIONS.COMPANIES, {
            name,
            industry: document.getElementById('comp-industry').value,
            type: document.getElementById('comp-type').value,
            revenue: document.getElementById('comp-revenue').value,
            employees: document.getElementById('comp-employees').value,
            founded: '',
            region: document.getElementById('comp-region').value,
            description: document.getElementById('comp-desc').value
        });
        this.closeModal('modal-framework');
        this.renderCompanies();
    },

    deleteCompany(id) {
        if (confirm('确定删除这家公司吗？')) {
            CVDB.delete(CVDB.COLLECTIONS.COMPANIES, id);
            this.renderCompanies();
        }
    },

    // ===== PRACTICE PAGE =====
    renderPractice() {
        const container = document.getElementById('page-practice');
        const completedCount = PracticeEngine.getCompletedCount();
        const totalCases = PracticeEngine.cases.length;

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">辅导式Case练习</h3>
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">模拟MBB面试Case，step-by-step引导你的分析思路。每步都有提示和参考答案。</p>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.5rem; font-weight: 800; color: var(--cv-primary);">${completedCount}/${totalCases}</div>
                    <div style="font-size: 0.78rem; color: var(--cv-text-muted);">已完成</div>
                </div>
            </div>

            <!-- Progress bar -->
            <div style="background: var(--cv-border-light); border-radius: 8px; height: 10px; margin-bottom: 32px; overflow: hidden;">
                <div style="background: linear-gradient(90deg, var(--cv-primary), var(--cv-secondary)); height: 100%; width: ${totalCases > 0 ? (completedCount / totalCases * 100) : 0}%; border-radius: 8px; transition: width 0.5s ease;"></div>
            </div>

            <!-- Case Cards -->
            <div class="cv-grid-2">
                ${PracticeEngine.cases.map(c => {
                    const progress = PracticeEngine._getCaseProgress(c.id);
                    const isCompleted = progress && progress.completed;
                    const currentStep = progress ? progress.currentStep : 0;
                    const stepPct = Math.round((currentStep / c.steps.length) * 100);
                    const diffColor = c.difficulty === '进阶' ? 'red' : 'blue';
                    return `
                        <div class="cv-card" style="position: relative; overflow: hidden;">
                            ${isCompleted ? '<div style="position:absolute;top:12px;right:12px;"><span class="cv-tag cv-tag-green">已完成</span></div>' : ''}
                            <div style="display: flex; align-items: start; gap: 16px; margin-bottom: 16px;">
                                <div style="width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, var(--cv-primary-bg), var(--cv-secondary-bg)); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0;">${c.icon}</div>
                                <div>
                                    <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 4px;">${c.title}</h4>
                                    <div style="display: flex; gap: 6px; align-items: center;">
                                        <span class="cv-tag cv-tag-${diffColor}">${c.difficulty}</span>
                                        <span class="cv-tag cv-tag-gray">${c.duration}</span>
                                    </div>
                                </div>
                            </div>
                            <p style="font-size: 0.82rem; color: var(--cv-text-secondary); line-height: 1.5; margin-bottom: 12px;">${c.description}</p>
                            <div style="background: var(--cv-bg); border-radius: 8px; padding: 14px; margin-bottom: 16px;">
                                <div style="font-size: 0.78rem; color: var(--cv-text-muted); margin-bottom: 6px;">Case Question</div>
                                <div style="font-size: 0.88rem; font-weight: 600; line-height: 1.5;">${c.question}</div>
                            </div>
                            ${!isCompleted ? `
                                <div style="margin-bottom: 16px;">
                                    <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--cv-text-muted); margin-bottom: 4px;">
                                        <span>进度</span>
                                        <span>${currentStep}/${c.steps.length} 步 (${stepPct}%)</span>
                                    </div>
                                    <div style="background: var(--cv-border-light); border-radius: 4px; height: 6px; overflow: hidden;">
                                        <div style="background: var(--cv-primary); height: 100%; width: ${stepPct}%; border-radius: 4px; transition: width 0.3s ease;"></div>
                                    </div>
                                </div>
                            ` : ''}
                            <div style="display: flex; gap: 8px; justify-content: flex-end;">
                                ${isCompleted ? `
                                    <button class="cv-btn cv-btn-secondary cv-btn-sm" onclick="App.openPracticeCase('${c.id}')">查看记录</button>
                                    <button class="cv-btn cv-btn-secondary cv-btn-sm" onclick="App._showEvaluation('${c.id}')">📊 查看评价</button>
                                    <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="App.resetPracticeCase('${c.id}')">重新练习</button>
                                ` : `
                                    <button class="cv-btn cv-btn-primary" onclick="App.openPracticeCase('${c.id}')">${currentStep > 0 ? '继续练习' : '开始练习'}</button>
                                `}
                            </div>
                            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-top: 12px;">
                                ${c.tags.map(t => `<span style="font-size:0.72rem;color:var(--cv-text-muted);background:var(--cv-border-light);padding:2px 8px;border-radius:10px;">${t}</span>`).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    openPracticeCase(caseId) {
        const c = PracticeEngine.getCaseById(caseId);
        if (!c) return;
        const progress = PracticeEngine._getCaseProgress(caseId);
        const startStep = progress ? Math.min(progress.currentStep, c.steps.length - 1) : 0;
        this._renderPracticeStep(c, startStep);
    },

    _renderPracticeStep(caseData, stepIdx) {
        const step = caseData.steps[stepIdx];
        const isLast = stepIdx >= caseData.steps.length - 1;
        const progress = PracticeEngine._getCaseProgress(caseData.id);
        const savedAnswer = progress && progress.answers[step.promptKey] ? progress.answers[step.promptKey] : '';

        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 860px;">
                <div class="cv-modal-header">
                    <div>
                        <h3>${caseData.icon} ${caseData.title}</h3>
                        <div style="font-size: 0.78rem; color: var(--cv-text-muted); margin-top: 4px;">Step ${stepIdx + 1} of ${caseData.steps.length} &middot; ${step.title}</div>
                    </div>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <!-- Step progress bar -->
                    <div style="display: flex; gap: 4px; margin-bottom: 24px;">
                        ${caseData.steps.map((s, i) => `
                            <div style="flex:1;height:4px;border-radius:2px;background:${i <= stepIdx ? 'var(--cv-primary)' : 'var(--cv-border-light)'};transition:background 0.3s;"></div>
                        `).join('')}
                    </div>

                    <!-- Case Question (collapsible) -->
                    <div style="background: linear-gradient(135deg, var(--cv-primary-bg), var(--cv-secondary-bg)); border-radius: 8px; padding: 14px; margin-bottom: 20px; cursor: pointer;" onclick="this.querySelector('.pq-body').style.display = this.querySelector('.pq-body').style.display === 'none' ? 'block' : 'none'">
                        <div style="font-size: 0.78rem; color: var(--cv-text-muted); margin-bottom: 4px;">Case Question (点击展开/收起)</div>
                        <div class="pq-body" style="font-size: 0.88rem; font-weight: 600;">${caseData.question}</div>
                    </div>

                    <!-- Instruction -->
                    <div style="margin-bottom: 20px;">
                        <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 8px;">Step ${stepIdx + 1}: ${step.title}</h4>
                        <p style="font-size: 0.88rem; color: var(--cv-text-secondary); line-height: 1.7;">${step.instruction}</p>
                    </div>

                    <!-- Hints -->
                    <div style="margin-bottom: 20px;">
                        <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="document.getElementById('hints-panel').style.display = document.getElementById('hints-panel').style.display === 'none' ? 'block' : 'none'" style="margin-bottom: 8px;">
                            💡 查看提示 (${step.hints.length}条)
                        </button>
                        <div id="hints-panel" style="display: none;">
                            ${step.hints.map((h, i) => `
                                <div style="padding: 12px 16px; background: var(--cv-warning-bg); border-radius: 8px; margin-bottom: 8px; font-size: 0.85rem; color: var(--cv-text); line-height: 1.6; border-left: 3px solid var(--cv-warning);">
                                    <strong>提示 ${i + 1}:</strong> ${h}
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- User Input -->
                    <div class="cv-form-group">
                        <label class="cv-form-label">${step.prompt}</label>
                        <textarea class="cv-form-textarea" id="practice-answer" placeholder="写下你的分析和思路..." style="min-height: 140px; font-size: 0.88rem;">${savedAnswer}</textarea>
                    </div>

                    <!-- Reference Answer (collapsible) -->
                    <div style="border: 1px solid var(--cv-border); border-radius: 8px; overflow: hidden;">
                        <button onclick="document.getElementById('ref-answer').style.display = document.getElementById('ref-answer').style.display === 'none' ? 'block' : 'none'; this.querySelector('span').textContent = document.getElementById('ref-answer').style.display === 'none' ? '▶ 展开参考答案' : '▼ 收起参考答案'" style="width: 100%; padding: 12px 16px; background: var(--cv-bg); border: none; text-align: left; cursor: pointer; font-size: 0.85rem; font-weight: 600; color: var(--cv-text-secondary); display: flex; justify-content: space-between;">
                            <span>▶ 展开参考答案</span>
                            <span style="font-size:0.72rem;color:var(--cv-text-muted);">建议先自己写完再看</span>
                        </button>
                        <div id="ref-answer" style="display: none; padding: 16px; font-size: 0.85rem; line-height: 1.7; color: var(--cv-text); white-space: pre-wrap; background: var(--cv-white);">${step.reference}</div>
                    </div>
                </div>
                <div class="cv-modal-footer" style="justify-content: space-between;">
                    <div>
                        ${stepIdx > 0 ? `<button class="cv-btn cv-btn-secondary" onclick="App._renderPracticeStep(PracticeEngine.getCaseById('${caseData.id}'), ${stepIdx - 1})">← 上一步</button>` : ''}
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">关闭</button>
                        <button class="cv-btn cv-btn-primary" onclick="App._savePracticeStep('${caseData.id}', ${stepIdx}, ${isLast})">${isLast ? '完成练习' : '保存并下一步 →'}</button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    _savePracticeStep(caseId, stepIdx, isLast) {
        const answer = document.getElementById('practice-answer').value;
        const c = PracticeEngine.getCaseById(caseId);
        const promptKey = c.steps[stepIdx].promptKey;

        PracticeEngine._saveProgress(caseId, stepIdx + 1, { [promptKey]: answer });

        if (isLast) {
            PracticeEngine._saveProgress(caseId, c.steps.length + 1, {});
            this.closeModal('modal-framework');

            // Run evaluation
            const evalResult = PracticeEngine.evaluateAnswers(caseId);
            if (evalResult) {
                PracticeEngine._saveEvaluation(caseId, evalResult);
            }

            // Show completion modal with evaluation
            const evalHtml = evalResult ? this._renderEvaluationPanel(evalResult, c) : '';
            document.getElementById('modal-framework').innerHTML = `
                <div class="cv-modal" style="max-width: 720px;">
                    <div class="cv-modal-header">
                        <h3>🎉 练习完成！</h3>
                        <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                    </div>
                    <div class="cv-modal-body">
                        <div style="text-align: center; margin-bottom: 20px;">
                            <div style="font-size: 3rem; margin-bottom: 8px;">${c.icon}</div>
                            <h4>${c.title}</h4>
                            <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">你已完成所有 ${c.steps.length} 个步骤！</p>
                        </div>

                        <div style="background: var(--cv-success-bg); padding: 14px; border-radius: 8px; font-size: 0.85rem; line-height: 1.7; margin-bottom: 20px;">
                            <strong style="color: var(--cv-success);">💡 方法论总结</strong><br>
                            ${c.takeaway}
                        </div>

                        ${evalHtml}
                    </div>
                    <div class="cv-modal-footer" style="justify-content: center;">
                        <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">返回列表</button>
                        <button class="cv-btn cv-btn-primary" onclick="App.closeModal('modal-framework'); App.navigateTo('practice');">继续其他练习</button>
                    </div>
                </div>
            `;
            document.getElementById('modal-framework').classList.add('show');
        } else {
            this._renderPracticeStep(c, stepIdx + 1);
        }
    },

    resetPracticeCase(caseId) {
        if (confirm('确定重置这个练习吗？所有已保存的回答将被清除。')) {
            localStorage.removeItem('cv_practice_progress');
            // More targeted: just remove this case
            const progress = PracticeEngine._getProgress();
            if (progress[caseId]) {
                delete progress[caseId];
                localStorage.setItem('cv_practice_progress', JSON.stringify(progress));
            }
            this.renderPractice();
        }
    },

    // ===== DATA SOURCE TRACKER =====
    _dsRowCounter: 0,

    addDataSourceRow(listId) {
        const list = document.getElementById(listId);
        if (!list) return;
        const rowId = 'ds-row-' + (++this._dsRowCounter);
        const row = document.createElement('div');
        row.className = 'cv-datasource-row';
        row.id = rowId;
        row.innerHTML = `
            <input type="text" placeholder="如：企业数量" class="ds-name">
            <select class="ds-type">
                <option value="public">公开统计数据</option>
                <option value="report">行业报告</option>
                <option value="internal">公司内部数据</option>
                <option value="estimate">合理估算</option>
                <option value="expert">专家访谈</option>
            </select>
            <input type="text" placeholder="如：国家统计局2024年鉴" class="ds-desc">
            <select class="ds-reliability">
                <option value="5">★★★★★</option>
                <option value="4">★★★★☆</option>
                <option value="3" selected>★★★☆☆</option>
                <option value="2">★★☆☆☆</option>
                <option value="1">★☆☆☆☆</option>
            </select>
            <button class="cv-datasource-remove" onclick="this.parentElement.remove()">&times;</button>
        `;
        list.appendChild(row);
    },

    removeDataSourceRow(rowId) {
        const row = document.getElementById(rowId);
        if (row) row.remove();
    },

    _collectDataSources(listId) {
        const list = document.getElementById(listId);
        if (!list) return [];
        const rows = list.querySelectorAll('.cv-datasource-row:not(.cv-datasource-header)');
        const sources = [];
        rows.forEach(row => {
            const name = row.querySelector('.ds-name').value.trim();
            const type = row.querySelector('.ds-type').value;
            const desc = row.querySelector('.ds-desc').value.trim();
            const reliability = parseInt(row.querySelector('.ds-reliability').value);
            if (name) {
                sources.push({ name, type, desc, reliability });
            }
        });
        return sources;
    },

    // ===== EVALUATION & FAQ =====
    _renderEvaluationPanel(result, caseData) {
        if (!result) return '';

        const gradeClass = { S: 'cv-eval-grade-s', A: 'cv-eval-grade-a', B: 'cv-eval-grade-b', C: 'cv-eval-grade-c' };
        const gradeLabel = { S: '卓越', A: '优秀', B: '良好', C: '待提升' };

        // Build radar chart SVG
        const radarSvg = this._buildRadarSvg(result.dimScores);

        // Build dimension cards
        const dimCards = result.dimScores.map(d => {
            const pct = Math.round(d.rawScore * 100);
            const color = pct >= 70 ? 'var(--cv-success)' : pct >= 40 ? 'var(--cv-warning)' : 'var(--cv-danger)';
            return `
                <div class="cv-eval-dim-card">
                    <div class="cv-eval-dim-label">${d.label} <span style="font-weight:400;color:var(--cv-text-muted);font-size:0.75rem;">（权重${d.weight}%）</span></div>
                    <div class="cv-eval-dim-bar"><div class="cv-eval-dim-bar-fill" style="width:${pct}%;background:${color};"></div></div>
                    <div class="cv-eval-dim-score">${pct}分</div>
                    <div class="cv-eval-dim-comment">${d.comment}</div>
                </div>
            `;
        }).join('');

        // Build suggestions
        const suggestionsHtml = result.suggestions.map(s =>
            `<div class="cv-eval-suggestion-item"><span style="color:var(--cv-warning);flex-shrink:0;">💡</span><span>${s}</span></div>`
        ).join('');

        // Build FAQ section
        const faqHtml = this._buildFaqSection(caseData);

        return `
            <div style="max-height: 70vh; overflow-y: auto; padding: 8px;">
                <div class="cv-eval-header">
                    <div style="font-size: 0.85rem; color: var(--cv-text-muted); margin-bottom: 4px;">综合评分</div>
                    <div class="cv-eval-score">${result.totalScore}</div>
                    <span class="cv-eval-grade ${gradeClass[result.grade]}">${result.grade} - ${gradeLabel[result.grade]}</span>
                </div>

                <div class="cv-eval-radar">${radarSvg}</div>

                <div class="cv-eval-dimensions">${dimCards}</div>

                <div class="cv-eval-suggestions">
                    <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 8px; color: var(--cv-warning);">📝 改进建议</div>
                    ${suggestionsHtml}
                </div>

                ${faqHtml}
            </div>
        `;
    },

    _buildRadarSvg(dimScores) {
        const size = 200;
        const cx = size / 2, cy = size / 2, r = 75;
        const n = dimScores.length;
        const points = [];

        for (let i = 0; i < n; i++) {
            const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
            points.push({
                x: cx + r * Math.cos(angle),
                y: cy + r * Math.sin(angle),
                label: dimScores[i].label,
                value: dimScores[i].rawScore
            });
        }

        // Background rings
        let rings = '';
        for (let level = 0.25; level <= 1; level += 0.25) {
            let ringPts = points.map(p => `${cx + (p.x - cx) * level},${cy + (p.y - cy) * level}`).join(' ');
            rings += `<polygon points="${ringPts}" fill="none" stroke="var(--cv-border-light)" stroke-width="0.5"/>`;
        }

        // Axis lines
        let axes = points.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="var(--cv-border-light)" stroke-width="0.5"/>`).join('');

        // Data polygon
        let dataPts = points.map(p => `${cx + (p.x - cx) * p.value},${cy + (p.y - cy) * p.value}`).join(' ');

        // Labels
        let labels = points.map(p => {
            const lx = p.x + (p.x - cx) * 0.28;
            const ly = p.y + (p.y - cy) * 0.28;
            return `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="10" fill="var(--cv-text-secondary)">${p.label}</text>`;
        }).join('');

        return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
            ${rings}${axes}
            <polygon points="${dataPts}" fill="rgba(99,102,241,0.15)" stroke="var(--cv-primary)" stroke-width="2"/>
            ${points.map(p => {
                const px = cx + (p.x - cx) * p.value;
                const py = cy + (p.y - cy) * p.value;
                return `<circle cx="${px}" cy="${py}" r="3.5" fill="var(--cv-primary)"/>`;
            }).join('')}
            ${labels}
        </svg>`;
    },

    _buildFaqSection(caseData) {
        if (!caseData.faq || caseData.faq.length === 0) return '';

        const faqItems = caseData.faq.map((item, i) => `
            <div class="cv-faq-item">
                <div class="cv-faq-q" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">❓ ${item.q}</div>
                <div class="cv-faq-a" style="display:none;">${item.a}</div>
            </div>
        `).join('');

        return `
            <div class="cv-faq-section" style="margin-top: 16px;">
                <button class="cv-faq-toggle" onclick="document.getElementById('faq-body-${caseData.id}').classList.toggle('show'); this.querySelector('span').textContent = document.getElementById('faq-body-${caseData.id}').classList.contains('show') ? '▼ 收起常见疑问' : '▶ 展开常见疑问 (${caseData.faq.length}条)'">
                    <span>▶ 展开常见疑问 (${caseData.faq.length}条)</span>
                    <span style="font-size:0.72rem;color:var(--cv-text-muted);">点击查看该Case的常见问题</span>
                </button>
                <div class="cv-faq-body" id="faq-body-${caseData.id}">${faqItems}</div>
                <div style="padding: 12px 16px;">
                    <div style="font-size: 0.83rem; font-weight: 600; margin-bottom: 8px;">🤔 还有疑问？输入你的问题：</div>
                    <div class="cv-faq-qa-box">
                        <input type="text" id="faq-input-${caseData.id}" placeholder="输入你的问题，如：如何选择估算方法？" onkeypress="if(event.key==='Enter')App._handleFaqSearch('${caseData.id}')">
                        <button onclick="App._handleFaqSearch('${caseData.id}')">搜索</button>
                    </div>
                    <div class="cv-faq-result" id="faq-result-${caseData.id}"></div>
                </div>
            </div>
        `;
    },

    _handleFaqSearch(caseId) {
        const input = document.getElementById('faq-input-' + caseId);
        const resultDiv = document.getElementById('faq-result-' + caseId);
        if (!input || !resultDiv) return;

        const question = input.value.trim();
        if (!question) return;

        const matches = PracticeEngine.searchFaq(caseId, question);

        if (matches.length === 0) {
            resultDiv.innerHTML = '<div style="color:var(--cv-text-muted);">😕 暂未找到匹配的答案。建议查阅相关行业报告或请教导师。你也可以尝试换一种方式描述你的问题。</div>';
        } else {
            resultDiv.innerHTML = matches.map(m => `
                <div style="margin-bottom: 10px;">
                    <div class="cv-faq-result-q">❓ ${m.q}</div>
                    <div style="margin-top: 4px;">${m.a}</div>
                </div>
            `).join('');
        }
        resultDiv.classList.add('show');
    },

    _showEvaluation(caseId) {
        const c = PracticeEngine.getCaseById(caseId);
        if (!c) return;
        let result = PracticeEngine.getEvaluation(caseId);
        // If no saved evaluation, compute it now
        if (!result) {
            result = PracticeEngine.evaluateAnswers(caseId);
            if (result) {
                PracticeEngine._saveEvaluation(caseId, result);
            }
        }
        if (!result) {
            alert('暂无评价数据，请先完成练习。');
            return;
        }
        const evalHtml = this._renderEvaluationPanel(result, c);
        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 720px;">
                <div class="cv-modal-header">
                    <h3>📊 答案评价 — ${c.title}</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">${evalHtml}</div>
                <div class="cv-modal-footer" style="justify-content: center;">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">关闭</button>
                    <button class="cv-btn cv-btn-primary" onclick="App.closeModal('modal-framework'); App.openPracticeCase('${c.id}')">查看练习记录</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    // ===== AI NEWS PAGE =====
    renderAINews(tab) {
        const container = document.getElementById('page-ainews');
        const activeTab = tab || 'sources';
        const bookmarked = AINewsEngine.getBookmarkedItems();

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">AI情报站</h3>
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">精选AI信息源和博主，帮你高效获取AI领域动态</p>
                </div>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <input type="text" id="ainews-search" placeholder="搜索信息源/博主..." style="padding: 8px 14px; border: 1px solid var(--cv-border); border-radius: 8px; font-size: 0.85rem; width: 220px; font-family: inherit;" oninput="App._filterAINews()">
                </div>
            </div>

            <!-- Tabs -->
            <div style="display: flex; gap: 4px; margin-bottom: 24px; background: var(--cv-border-light); border-radius: 10px; padding: 4px; width: fit-content;">
                <button class="cv-btn ${activeTab==='sources'?'cv-btn-primary':'cv-btn-secondary'} cv-btn-sm" onclick="App.renderAINews('sources')" style="border-radius:7px;">📰 AI信息源</button>
                <button class="cv-btn ${activeTab==='bloggers'?'cv-btn-primary':'cv-btn-secondary'} cv-btn-sm" onclick="App.renderAINews('bloggers')" style="border-radius:7px;">👤 AI博主</button>
                <button class="cv-btn ${activeTab==='bookmarks'?'cv-btn-primary':'cv-btn-secondary'} cv-btn-sm" onclick="App.renderAINews('bookmarks')" style="border-radius:7px;">⭐ 收藏夹 (${bookmarked.length})</button>
            </div>

            <div id="ainews-content"></div>
        `;

        if (activeTab === 'sources') {
            this._renderAINewsSources();
        } else if (activeTab === 'bloggers') {
            this._renderAINewsBloggers();
        } else {
            this._renderAINewsBookmarks();
        }
    },

    _filterAINews() {
        const q = document.getElementById('ainews-search').value.trim();
        if (!q) { this.renderAINews('sources'); return; }
        const results = AINewsEngine.searchSources(q);
        const content = document.getElementById('ainews-content');

        let html = '';
        if (results.sources.length > 0) {
            html += `<h4 style="font-size:0.95rem;font-weight:700;margin-bottom:12px;">📰 信息源 (${results.sources.length})</h4>`;
            html += results.sources.map(s => this._renderSourceCard(s)).join('');
        }
        if (results.bloggers.length > 0) {
            html += `<h4 style="font-size:0.95rem;font-weight:700;margin:20px 0 12px;">👤 博主 (${results.bloggers.length})</h4>`;
            html += '<div class="cv-grid-2">' + results.bloggers.map(b => this._renderBloggerCard(b)).join('') + '</div>';
        }
        if (!html) {
            html = '<div class="cv-empty-state"><div style="font-size:2rem;margin-bottom:8px;">🔍</div><p>未找到匹配的结果</p></div>';
        }
        content.innerHTML = html;
    },

    _renderAINewsSources() {
        const content = document.getElementById('ainews-content');
        let html = '';
        AINewsEngine.newsSources.forEach(cat => {
            html += `
                <div style="margin-bottom: 24px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; cursor: pointer;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'grid' : 'none'">
                        <span style="font-size:1.2rem;">${cat.icon}</span>
                        <h4 style="font-size: 0.95rem; font-weight: 700;">${cat.category}</h4>
                        <span style="font-size: 0.78rem; color: var(--cv-text-muted);">${cat.desc}</span>
                        <span style="font-size: 0.72rem; color: var(--cv-text-muted); margin-left: auto;">▼</span>
                    </div>
                    <div class="cv-grid-2">${cat.sources.map(s => this._renderSourceCard(s)).join('')}</div>
                </div>
            `;
        });
        content.innerHTML = html;
    },

    _renderSourceCard(s) {
        const bmId = 'src_' + s.name;
        const isBm = AINewsEngine.isBookmarked(bmId);
        const langTag = s.lang === 'zh' ? '<span class="cv-tag cv-tag-red" style="font-size:0.68rem;">中文</span>' : '<span class="cv-tag cv-tag-blue" style="font-size:0.68rem;">EN</span>';
        return `
            <div class="cv-card" style="padding: 16px;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <div style="font-weight: 700; font-size: 0.9rem;">${s.name} ${langTag}</div>
                    <button onclick="event.stopPropagation(); App._toggleAIBookmark('${bmId}')" style="background:none;border:none;cursor:pointer;font-size:1.1rem;" title="${isBm?'取消收藏':'收藏'}">${isBm?'⭐':'☆'}</button>
                </div>
                <p style="font-size: 0.8rem; color: var(--cv-text-secondary); line-height: 1.5; margin-bottom: 10px;">${s.desc}</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">${s.tags.map(t=>`<span style="font-size:0.68rem;color:var(--cv-text-muted);background:var(--cv-border-light);padding:2px 6px;border-radius:8px;">${t}</span>`).join('')}</div>
                    <a href="${s.url}" target="_blank" rel="noopener" style="font-size:0.78rem;color:var(--cv-primary);text-decoration:none;font-weight:600;">访问 →</a>
                </div>
            </div>
        `;
    },

    _renderAINewsBloggers() {
        const content = document.getElementById('ainews-content');
        let html = '';
        AINewsEngine.bloggers.forEach(cat => {
            html += `
                <div style="margin-bottom: 28px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px; cursor: pointer;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'grid' : 'none'">
                        <span style="font-size:1.2rem;">${cat.icon}</span>
                        <h4 style="font-size: 0.95rem; font-weight: 700;">${cat.category}</h4>
                        <span style="font-size: 0.78rem; color: var(--cv-text-muted);">${cat.desc || ''}</span>
                        <span style="font-size: 0.72rem; color: var(--cv-text-muted); margin-left: auto;">▼</span>
                    </div>
                    <div class="cv-grid-2">${cat.list.map(b => this._renderBloggerCard(b)).join('')}</div>
                </div>
            `;
        });
        content.innerHTML = html;
    },

    _renderBloggerCard(b) {
        const bmId = 'blg_' + b.name;
        const isBm = AINewsEngine.isBookmarked(bmId);
        const recColor = b.rec === '强烈推荐' ? 'var(--cv-danger)' : b.rec === '推荐' ? 'var(--cv-warning)' : 'var(--cv-text-muted)';
        return `
            <div class="cv-card" style="padding: 18px;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                    <div style="display: flex; gap: 12px; align-items: start;">
                        <div style="width:44px;height:44px;border-radius:12px;background:var(--cv-gradient-brand-soft);display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">${b.avatar}</div>
                        <div>
                            <div style="font-weight:700;font-size:0.92rem;">${b.name}</div>
                            <div style="font-size:0.75rem;color:var(--cv-text-muted);margin-top:2px;">${b.platform}</div>
                        </div>
                    </div>
                    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                        <button onclick="event.stopPropagation(); App._toggleAIBookmark('${bmId}')" style="background:none;border:none;cursor:pointer;font-size:1.1rem;" title="${isBm?'取消收藏':'收藏'}">${isBm?'⭐':'☆'}</button>
                        <span style="font-size:0.68rem;color:${recColor};font-weight:600;">${b.rec}</span>
                    </div>
                </div>
                <p style="font-size: 0.8rem; color: var(--cv-text-secondary); line-height: 1.6; margin-bottom: 10px;">${b.reason}</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">${b.focus.map(f=>`<span style="font-size:0.68rem;color:var(--cv-primary);background:var(--cv-primary-bg);padding:2px 8px;border-radius:8px;">${f}</span>`).join('')}</div>
                    ${b.url ? `<a href="${b.url}" target="_blank" rel="noopener" style="font-size:0.78rem;color:var(--cv-primary);text-decoration:none;font-weight:600;">关注 →</a>` : ''}
                </div>
            </div>
        `;
    },

    _renderAINewsBookmarks() {
        const content = document.getElementById('ainews-content');
        const items = AINewsEngine.getBookmarkedItems();
        if (items.length === 0) {
            content.innerHTML = '<div class="cv-empty-state"><div style="font-size:2.5rem;margin-bottom:12px;">⭐</div><p style="font-size:0.92rem;color:var(--cv-text-secondary);">还没有收藏任何信息源或博主</p><p style="font-size:0.82rem;color:var(--cv-text-muted);margin-top:4px;">在信息源和博主页面点击 ☆ 即可收藏</p></div>';
            return;
        }
        let html = '';
        const sources = items.filter(i => i.type === 'source');
        const bloggers = items.filter(i => i.type === 'blogger');
        if (sources.length > 0) {
            html += `<h4 style="font-size:0.9rem;font-weight:700;margin-bottom:12px;">📰 信息源 (${sources.length})</h4><div class="cv-grid-2" style="margin-bottom:24px;">${sources.map(s => this._renderSourceCard(s)).join('')}</div>`;
        }
        if (bloggers.length > 0) {
            html += `<h4 style="font-size:0.9rem;font-weight:700;margin-bottom:12px;">👤 博主 (${bloggers.length})</h4><div class="cv-grid-2">${bloggers.map(b => this._renderBloggerCard(b)).join('')}</div>`;
        }
        content.innerHTML = html;
    },

    _toggleAIBookmark(id) {
        const added = AINewsEngine.toggleBookmark(id);
        // Re-render current tab
        const searchInput = document.getElementById('ainews-search');
        if (searchInput && searchInput.value.trim()) {
            this._filterAINews();
        } else {
            // Determine active tab from buttons
            const btns = document.querySelectorAll('#page-ainews .cv-btn');
            let activeTab = 'sources';
            btns.forEach(b => { if (b.classList.contains('cv-btn-primary')) { if (b.textContent.includes('信息源')) activeTab = 'sources'; else if (b.textContent.includes('博主')) activeTab = 'bloggers'; else if (b.textContent.includes('收藏')) activeTab = 'bookmarks'; }});
            this.renderAINews(activeTab);
        }
    },

    // ===== AI NATIVE SCORE =====
    _calculateAIScore() {
        const saved = localStorage.getItem('cv_ai_score');
        let selfEval = saved ? JSON.parse(saved) : { tools: 5, prompt: 4, pm: 3 };

        // Auto dimensions
        const frameworks = CVDB.getAll(CVDB.COLLECTIONS.FRAMEWORKS);
        const frameworkTypes = new Set(frameworks.map(f => f.type));
        const fwScore = Math.min(20, Math.round(frameworks.length * 2 + frameworkTypes.size * 2));

        const practiceCompleted = PracticeEngine.getCompletedCount();
        const totalCases = PracticeEngine.cases.length;
        let evalAvg = 0;
        if (practiceCompleted > 0) {
            let total = 0;
            PracticeEngine.cases.forEach(c => {
                const ev = PracticeEngine.getEvaluation(c.id);
                if (ev) total += ev.totalScore;
            });
            evalAvg = total / totalCases;
        }
        const practiceScore = Math.round((practiceCompleted / Math.max(totalCases, 1)) * 15 + (evalAvg / 100) * 10);

        const industryCount = CVDB.count(CVDB.COLLECTIONS.INDUSTRIES);
        const companyCount = CVDB.count(CVDB.COLLECTIONS.COMPANIES);
        const industryScore = Math.min(15, Math.round(industryCount * 1.5 + companyCount));

        const metrics = CVDB.getAll(CVDB.COLLECTIONS.METRICS);
        const metricsActive = metrics.filter(m => m.value > 0).length;
        const persistScore = Math.min(15, Math.round((metricsActive / Math.max(metrics.length, 1)) * 15));

        const autoTotal = fwScore + practiceScore + industryScore + persistScore;
        const selfTotal = selfEval.tools + selfEval.prompt + selfEval.pm;
        const totalScore = autoTotal + selfTotal;

        const grade = totalScore >= 85 ? 'S' : totalScore >= 70 ? 'A' : totalScore >= 50 ? 'B' : 'C';
        const gradeLabel = { S: 'AI Native Leader', A: 'AI Proficient', B: 'AI Explorer', C: 'AI Beginner' };

        return {
            dimensions: [
                { key: 'framework', label: '框架运用', score: fwScore, max: 20, type: 'auto', desc: '分析框架使用量和多样性' },
                { key: 'practice', label: 'Case练习', score: practiceScore, max: 25, type: 'auto', desc: '练习完成度和评价得分' },
                { key: 'industry', label: '行业认知', score: industryScore, max: 15, type: 'auto', desc: '行业和公司数据积累' },
                { key: 'persist', label: '学习持续', score: persistScore, max: 15, type: 'auto', desc: '指标追踪和目标管理' },
                { key: 'tools', label: 'AI工具', score: selfEval.tools, max: 10, type: 'self', desc: 'AI工具使用种类和深度' },
                { key: 'prompt', label: 'Prompt工程', score: selfEval.prompt, max: 8, type: 'self', desc: '提示词编写能力' },
                { key: 'pm', label: 'AI项目管理', score: selfEval.pm, max: 7, type: 'self', desc: '用AI辅助项目交付' }
            ],
            autoTotal,
            selfTotal,
            totalScore,
            grade,
            gradeLabel: gradeLabel[grade],
            selfEval
        };
    },

    _renderAIScoreCard() {
        const s = this._calculateAIScore();
        const gradeClass = { S: 'cv-eval-grade-s', A: 'cv-eval-grade-a', B: 'cv-eval-grade-b', C: 'cv-eval-grade-c' };
        const radarSvg = this._buildAIRadarSvg(s.dimensions);

        const dimBars = s.dimensions.map(d => {
            const pct = Math.round((d.score / d.max) * 100);
            const color = pct >= 70 ? 'var(--cv-success)' : pct >= 40 ? 'var(--cv-warning)' : 'var(--cv-primary)';
            const typeTag = d.type === 'self' ? '<span class="cv-tag cv-tag-purple" style="font-size:0.6rem;">自评</span>' : '<span class="cv-tag cv-tag-gray" style="font-size:0.6rem;">自动</span>';
            return `
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                    <div style="width:80px;font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:4px;">${d.label} ${typeTag}</div>
                    <div style="flex:1;height:8px;border-radius:4px;background:var(--cv-border-light);overflow:hidden;">
                        <div style="height:100%;width:${pct}%;background:${color};border-radius:4px;transition:width 0.5s ease;"></div>
                    </div>
                    <div style="width:40px;text-align:right;font-size:0.78rem;color:var(--cv-text-muted);">${d.score}/${d.max}</div>
                </div>
            `;
        }).join('');

        return `
            <div class="cv-card" style="background: var(--cv-gradient-brand-soft); border: 1px solid rgba(37,99,235,0.1);">
                <div class="cv-card-header">
                    <div class="cv-card-title">
                        <div class="icon" style="background: var(--cv-gradient-brand); color: white;">🤖</div>
                        AI Native 水平
                        <span class="cv-gradient-text" style="font-size: 0.78rem; font-weight: 400; margin-left: 4px;">自动评估</span>
                    </div>
                    <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="App._openAISelfEval()">✏️ 更新自评</button>
                </div>
                <div style="display: flex; gap: 24px; align-items: start;">
                    <div style="text-align: center; min-width: 120px;">
                        <div style="font-size: 2.2rem; font-weight: 800;" class="cv-gradient-text">${s.totalScore}</div>
                        <span class="cv-eval-grade ${gradeClass[s.grade]}" style="font-size: 0.78rem;">${s.grade} - ${s.gradeLabel}</span>
                        <div style="margin-top: 8px;">
                            <div style="font-size: 0.7rem; color: var(--cv-text-muted);">自动 ${s.autoTotal} + 自评 ${s.selfTotal}</div>
                        </div>
                    </div>
                    <div style="flex-shrink: 0;">${radarSvg}</div>
                    <div style="flex: 1; min-width: 0;">${dimBars}</div>
                </div>
            </div>
        `;
    },

    _buildAIRadarSvg(dimensions) {
        const size = 160;
        const cx = size / 2, cy = size / 2, r = 60;
        const n = dimensions.length;
        const points = [];
        for (let i = 0; i < n; i++) {
            const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
            const normScore = dimensions[i].score / dimensions[i].max;
            points.push({
                x: cx + r * Math.cos(angle),
                y: cy + r * Math.sin(angle),
                label: dimensions[i].label,
                value: normScore
            });
        }
        let rings = '';
        for (let level = 0.25; level <= 1; level += 0.25) {
            let ringPts = points.map(p => `${cx + (p.x - cx) * level},${cy + (p.y - cy) * level}`).join(' ');
            rings += `<polygon points="${ringPts}" fill="none" stroke="var(--cv-border-light)" stroke-width="0.5"/>`;
        }
        let axes = points.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="var(--cv-border-light)" stroke-width="0.5"/>`).join('');
        let dataPts = points.map(p => `${cx + (p.x - cx) * p.value},${cy + (p.y - cy) * p.value}`).join(' ');
        let labels = points.map(p => {
            const lx = p.x + (p.x - cx) * 0.3;
            const ly = p.y + (p.y - cy) * 0.3;
            return `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="8" fill="var(--cv-text-secondary)">${p.label}</text>`;
        }).join('');

        return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
            ${rings}${axes}
            <polygon points="${dataPts}" fill="rgba(37,99,235,0.12)" stroke="var(--cv-primary)" stroke-width="1.5"/>
            ${points.map(p => {
                const px = cx + (p.x - cx) * p.value;
                const py = cy + (p.y - cy) * p.value;
                return `<circle cx="${px}" cy="${py}" r="2.5" fill="var(--cv-primary)"/>`;
            }).join('')}
            ${labels}
        </svg>`;
    },

    _openAISelfEval() {
        const saved = localStorage.getItem('cv_ai_score');
        const selfEval = saved ? JSON.parse(saved) : { tools: 5, prompt: 4, pm: 3 };

        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 520px;">
                <div class="cv-modal-header">
                    <h3>✏️ AI Native 自评</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary); margin-bottom: 20px;">根据你日常使用AI工具的情况，为以下三个维度打分（1-10分）：</p>

                    <div class="cv-form-group">
                        <label class="cv-form-label">🛠️ AI工具熟练度（满分10分）</label>
                        <div style="display:flex;gap:6px;align-items:center;">
                            <input type="range" id="ai-self-tools" min="1" max="10" value="${selfEval.tools}" style="flex:1;accent-color:var(--cv-primary);" oninput="document.getElementById('ai-self-tools-val').textContent=this.value">
                            <span id="ai-self-tools-val" style="font-weight:700;min-width:24px;text-align:center;">${selfEval.tools}</span>
                        </div>
                        <div style="font-size:0.75rem;color:var(--cv-text-muted);margin-top:4px;">你日常使用多少种AI工具？ChatGPT/Claude/CodeBuddy/Copilot/Midjourney等</div>
                    </div>

                    <div class="cv-form-group">
                        <label class="cv-form-label">💬 Prompt工程能力（满分8分）</label>
                        <div style="display:flex;gap:6px;align-items:center;">
                            <input type="range" id="ai-self-prompt" min="1" max="8" value="${selfEval.prompt}" style="flex:1;accent-color:var(--cv-secondary);" oninput="document.getElementById('ai-self-prompt-val').textContent=this.value">
                            <span id="ai-self-prompt-val" style="font-weight:700;min-width:24px;text-align:center;">${selfEval.prompt}</span>
                        </div>
                        <div style="font-size:0.75rem;color:var(--cv-text-muted);margin-top:4px;">你能否编写结构化的prompt获得高质量输出？如few-shot/chain-of-thought</div>
                    </div>

                    <div class="cv-form-group">
                        <label class="cv-form-label">📊 AI辅助项目管理（满分7分）</label>
                        <div style="display:flex;gap:6px;align-items:center;">
                            <input type="range" id="ai-self-pm" min="1" max="7" value="${selfEval.pm}" style="flex:1;accent-color:var(--cv-success);" oninput="document.getElementById('ai-self-pm-val').textContent=this.value">
                            <span id="ai-self-pm-val" style="font-weight:700;min-width:24px;text-align:center;">${selfEval.pm}</span>
                        </div>
                        <div style="font-size:0.75rem;color:var(--cv-text-muted);margin-top:4px;">你是否用AI辅助项目管理、文档生成、代码开发等实际工作交付？</div>
                    </div>
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">取消</button>
                    <button class="cv-btn cv-btn-primary" onclick="App._saveAISelfEval()">保存评分</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    _saveAISelfEval() {
        const tools = parseInt(document.getElementById('ai-self-tools').value);
        const prompt = parseInt(document.getElementById('ai-self-prompt').value);
        const pm = parseInt(document.getElementById('ai-self-pm').value);
        localStorage.setItem('cv_ai_score', JSON.stringify({ tools, prompt, pm }));
        this.closeModal('modal-framework');
        this.renderDashboard();
    },

    // ===== METRICS PAGE =====
    renderMetrics() {
        const container = document.getElementById('page-metrics');
        const metrics = CVDB.getAll(CVDB.COLLECTIONS.METRICS);

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">学习指标追踪</h3>
                    <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">量化你的学习进度和能力提升</p>
                </div>
                <button class="cv-btn cv-btn-primary" onclick="App.showMetricForm()">+ 添加指标</button>
            </div>

            <div class="cv-grid-3">
                ${metrics.map(m => {
                    const pct = m.target > 0 ? Math.min(100, Math.round((m.value / m.target) * 100)) : 0;
                    const barColor = pct >= 80 ? 'var(--cv-success)' : pct >= 50 ? 'var(--cv-warning)' : 'var(--cv-primary)';
                    return `
                        <div class="cv-card">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 16px;">
                                <div>
                                    <div class="cv-metric-label">${m.name}</div>
                                    <div class="cv-metric-value" style="font-size: 1.5rem;">${m.value} <span style="font-size: 0.8rem; color: var(--cv-text-muted); font-weight: 400;">/ ${m.target} ${m.unit}</span></div>
                                </div>
                                <div style="display: flex; gap: 6px;">
                                    <button class="cv-btn cv-btn-ghost cv-btn-sm" onclick="App.updateMetric('${m.id}', ${m.value + 1})">+1</button>
                                    <button class="cv-btn cv-btn-danger cv-btn-sm" onclick="App.deleteMetric('${m.id}')">&times;</button>
                                </div>
                            </div>
                            <div style="background: var(--cv-border-light); border-radius: 4px; height: 8px; overflow: hidden;">
                                <div style="background: ${barColor}; height: 100%; width: ${pct}%; border-radius: 4px; transition: width 0.5s ease;"></div>
                            </div>
                            <div style="text-align: right; font-size: 0.78rem; color: var(--cv-text-muted); margin-top: 6px;">${pct}%</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    showMetricForm() {
        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 480px;">
                <div class="cv-modal-header">
                    <h3>📈 添加指标</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body">
                    <div class="cv-form-group">
                        <label class="cv-form-label">指标名称</label>
                        <input type="text" class="cv-form-input" id="m-name" placeholder="例：行业研究报告数量">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="cv-form-group">
                            <label class="cv-form-label">类别</label>
                            <input type="text" class="cv-form-input" id="m-category" placeholder="例：学习进度">
                        </div>
                        <div class="cv-form-group">
                            <label class="cv-form-label">单位</label>
                            <input type="text" class="cv-form-input" id="m-unit" placeholder="例：个、小时">
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="cv-form-group">
                            <label class="cv-form-label">当前值</label>
                            <input type="number" class="cv-form-input" id="m-value" value="0">
                        </div>
                        <div class="cv-form-group">
                            <label class="cv-form-label">目标值</label>
                            <input type="number" class="cv-form-input" id="m-target" value="10">
                        </div>
                    </div>
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">取消</button>
                    <button class="cv-btn cv-btn-primary" onclick="App.saveMetric()">保存</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    saveMetric() {
        const name = document.getElementById('m-name').value.trim();
        if (!name) { alert('请填写指标名称'); return; }
        CVDB.create(CVDB.COLLECTIONS.METRICS, {
            name,
            category: document.getElementById('m-category').value,
            value: parseInt(document.getElementById('m-value').value) || 0,
            target: parseInt(document.getElementById('m-target').value) || 10,
            unit: document.getElementById('m-unit').value
        });
        this.closeModal('modal-framework');
        this.renderMetrics();
    },

    updateMetric(id, newValue) {
        CVDB.update(CVDB.COLLECTIONS.METRICS, id, { value: newValue });
        this.renderMetrics();
    },

    deleteMetric(id) {
        CVDB.delete(CVDB.COLLECTIONS.METRICS, id);
        this.renderMetrics();
    },

    // ===== LEARN PAGE =====
    renderLearn() {
        const container = document.getElementById('page-learn');
        container.innerHTML = `
            <div style="margin-bottom: 24px;">
                <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">商业分析框架学习文档</h3>
                <p style="font-size: 0.85rem; color: var(--cv-text-secondary);">第1周核心知识：掌握四大经典商业分析框架</p>
            </div>

            <div class="cv-grid-2">
                ${this._learnCards().map(card => `
                    <div class="cv-card" style="cursor: pointer;" onclick="App.showLearnDetail('${card.id}')">
                        <div class="cv-card-header">
                            <div class="cv-card-title">
                                <div class="icon" style="background: ${card.bg}; color: ${card.color};">${card.icon}</div>
                                ${card.title}
                            </div>
                            <span class="cv-tag cv-tag-${card.tagClass}">第1周</span>
                        </div>
                        <p style="font-size: 0.85rem; color: var(--cv-text-secondary); line-height: 1.6; margin-bottom: 16px;">${card.summary}</p>
                        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                            ${card.keywords.map(kw => `<span class="cv-tag cv-tag-gray">${kw}</span>`).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    _learnCards() {
        return [
            {
                id: 'swot',
                icon: '🎯',
                title: 'SWOT分析',
                summary: '最经典也是最实用的战略分析工具，通过系统评估内部优势与劣势、外部机会与威胁，帮助制定针对性策略。',
                keywords: ['战略规划', '竞争分析', '优势劣势', '机会威胁'],
                color: 'var(--cv-primary)', bg: 'var(--cv-primary-bg)', tagClass: 'blue'
            },
            {
                id: 'porter5',
                icon: '⚡',
                title: '波特五力模型',
                summary: 'Michael Porter提出的行业竞争结构分析框架，从五个维度评估行业竞争激烈程度和吸引力。',
                keywords: ['竞争分析', '行业结构', '进入壁垒', '议价能力'],
                color: 'var(--cv-secondary)', bg: 'var(--cv-secondary-bg)', tagClass: 'purple'
            },
            {
                id: 'pest',
                icon: '🌍',
                title: 'PEST分析',
                summary: '宏观环境分析工具，从政治、经济、社会、技术四大维度评估外部环境对企业战略的影响。',
                keywords: ['宏观环境', '政策分析', '经济趋势', '社会变化'],
                color: 'var(--cv-success)', bg: 'var(--cv-success-bg)', tagClass: 'green'
            },
            {
                id: 'bmc',
                icon: '🧩',
                title: '商业模式画布',
                summary: 'Alexander Osterwalder提出的商业模式可视化工具，通过9个模块系统描述企业如何创造和获取价值。',
                keywords: ['商业模式', '价值主张', '收入模式', '客户细分'],
                color: 'var(--cv-warning)', bg: 'var(--cv-warning-bg)', tagClass: 'yellow'
            }
        ];
    },

    showLearnDetail(id) {
        const contents = {
            swot: `
                <h3 style="font-size: 1.2rem; margin-bottom: 16px;">SWOT分析 - 详细指南</h3>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-primary); margin-bottom: 8px;">什么是SWOT分析？</h4>
                    <p style="font-size: 0.88rem; color: var(--cv-text-secondary); line-height: 1.8;">SWOT分析是一种经典的战略规划工具，由Albert Humphrey在1960年代提出。它通过系统性地评估<strong>内部因素</strong>（Strengths优势、Weaknesses劣势）和<strong>外部因素</strong>（Opportunities机会、Threats威胁），帮助组织制定更有效的战略决策。</p>
                </div>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-primary); margin-bottom: 12px;">四个维度详解</h4>
                    <div style="padding: 16px; background: var(--cv-success-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong style="color: var(--cv-success);">Strengths（优势）</strong><br>
                        <span style="font-size: 0.85rem;">内部积极因素。思考：我们比竞争对手做得好的地方？我们拥有哪些独特资源？客户为什么选择我们？<br><em>关键角度：品牌、技术、人才、成本、渠道、数据</em></span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-danger-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong style="color: var(--cv-danger);">Weaknesses（劣势）</strong><br>
                        <span style="font-size: 0.85rem;">内部消极因素。思考：我们在哪些方面不如竞争对手？我们缺少什么关键能力或资源？什么阻碍了我们的发展？<br><em>关键角度：人才缺口、技术短板、品牌认知、资金约束、流程效率</em></span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-primary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong style="color: var(--cv-primary);">Opportunities（机会）</strong><br>
                        <span style="font-size: 0.85rem;">外部积极因素。思考：哪些市场趋势对我们有利？有什么新技术可以利用？政策变化带来什么利好？<br><em>关键角度：市场增长、技术变革、政策红利、合作伙伴、客户需求变化</em></span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-warning-bg); border-radius: 8px;">
                        <strong style="color: var(--cv-warning);">Threats（威胁）</strong><br>
                        <span style="font-size: 0.85rem;">外部消极因素。思考：竞争对手在做什么？市场在萎缩吗？有什么新的替代方案出现？<br><em>关键角度：新进入者、替代品、法规变化、经济衰退、客户流失</em></span>
                    </div>
                </div>
                <div>
                    <h4 style="color: var(--cv-primary); margin-bottom: 8px;">实践建议</h4>
                    <ul style="font-size: 0.85rem; color: var(--cv-text-secondary); line-height: 1.8; padding-left: 20px;">
                        <li>保持客观 - 不要过于乐观或悲观，用数据和事实支撑每个判断</li>
                        <li>聚焦关键 - 每个维度列出3-5个最重要的因素，不要贪多</li>
                        <li>交叉分析 - 将S/O组合制定增长策略，W/O组合制定改进策略</li>
                        <li>定期更新 - SWOT不是一次性的，建议每季度重新审视</li>
                    </ul>
                </div>
            `,
            porter5: `
                <h3 style="font-size: 1.2rem; margin-bottom: 16px;">波特五力模型 - 详细指南</h3>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-secondary); margin-bottom: 8px;">什么是波特五力？</h4>
                    <p style="font-size: 0.88rem; color: var(--cv-text-secondary); line-height: 1.8;">由哈佛商学院教授Michael Porter在1979年提出。该模型认为，一个行业的竞争激烈程度和盈利潜力由五种竞争力量共同决定。理解这五种力量有助于企业制定竞争策略。</p>
                </div>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-secondary); margin-bottom: 12px;">五种力量</h4>
                    <div style="padding: 16px; background: var(--cv-secondary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong>1. 行业内现有竞争者</strong><br>
                        <span style="font-size: 0.85rem;">竞争者数量、规模差异、增长率、固定成本占比、产品差异化程度、退出壁垒高低。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-secondary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong>2. 新进入者的威胁</strong><br>
                        <span style="font-size: 0.85rem;">进入壁垒：规模经济、品牌忠诚、资本需求、转换成本、分销渠道、政府政策、已有竞争者的反击预期。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-secondary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong>3. 替代品的威胁</strong><br>
                        <span style="font-size: 0.85rem;">替代品的可获得性、性价比、用户转换意愿。注意：替代品不仅指同类产品，还包括满足相同需求的不同方案。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-secondary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong>4. 买方的议价能力</strong><br>
                        <span style="font-size: 0.85rem;">买方集中度、采购量、信息透明度、产品差异化、转换成本、后向整合能力。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-secondary-bg); border-radius: 8px;">
                        <strong>5. 供应商的议价能力</strong><br>
                        <span style="font-size: 0.85rem;">供应商集中度、替代投入品的可获得性、供应商转换成本、前向整合威胁、对供应商的重要性。</span>
                    </div>
                </div>
                <div>
                    <h4 style="color: var(--cv-secondary); margin-bottom: 8px;">应用场景</h4>
                    <ul style="font-size: 0.85rem; color: var(--cv-text-secondary); line-height: 1.8; padding-left: 20px;">
                        <li>评估行业吸引力 - 五力整体较弱则行业更有利可图</li>
                        <li>制定竞争策略 - 找出关键力量并针对性地制定应对方案</li>
                        <li>投资决策 - 选择五力结构有利的行业</li>
                    </ul>
                </div>
            `,
            pest: `
                <h3 style="font-size: 1.2rem; margin-bottom: 16px;">PEST分析 - 详细指南</h3>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-success); margin-bottom: 8px;">什么是PEST分析？</h4>
                    <p style="font-size: 0.88rem; color: var(--cv-text-secondary); line-height: 1.8;">PEST分析是宏观环境分析的经典工具，从Political（政治）、Economic（经济）、Social（社会）、Technological（技术）四个维度系统评估外部大环境对企业或行业的影响。常用于战略规划、市场进入评估、风险管理等场景。</p>
                </div>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-success); margin-bottom: 12px;">四大维度</h4>
                    <div style="padding: 16px; background: var(--cv-danger-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong style="color: var(--cv-danger);">P - Political（政治因素）</strong><br>
                        <span style="font-size: 0.85rem;">政府政策、法规变化、税收政策、贸易限制、政治稳定性、反垄断法规、行业监管、数据安全法、国际关系。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-primary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong style="color: var(--cv-primary);">E - Economic（经济因素）</strong><br>
                        <span style="font-size: 0.85rem;">GDP增长率、通胀率、利率、汇率、失业率、可支配收入、经济周期、产业链成本、资本市场活跃度。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-secondary-bg); border-radius: 8px; margin-bottom: 12px;">
                        <strong style="color: var(--cv-secondary);">S - Social（社会因素）</strong><br>
                        <span style="font-size: 0.85rem;">人口结构变化、消费习惯、生活方式、文化趋势、教育水平、健康意识、工作态度、城市化率。</span>
                    </div>
                    <div style="padding: 16px; background: var(--cv-success-bg); border-radius: 8px;">
                        <strong style="color: var(--cv-success);">T - Technological（技术因素）</strong><br>
                        <span style="font-size: 0.85rem;">技术创新速度、自动化水平、R&D投入、AI/ML发展、数字化转型、基础设施、专利趋势。</span>
                    </div>
                </div>
            `,
            bmc: `
                <h3 style="font-size: 1.2rem; margin-bottom: 16px;">商业模式画布 - 详细指南</h3>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-warning); margin-bottom: 8px;">什么是商业模式画布？</h4>
                    <p style="font-size: 0.88rem; color: var(--cv-text-secondary); line-height: 1.8;">Business Model Canvas由Alexander Osterwalder提出，是一种可视化的商业模式设计工具。它通过9个关键模块，帮助创业者和管理者系统性地描述、分析和设计商业模式。一张画布就能看清整个商业逻辑。</p>
                </div>
                <div style="margin-bottom: 24px;">
                    <h4 style="color: var(--cv-warning); margin-bottom: 12px;">九大模块</h4>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <div style="padding: 14px; background: #EFF6FF; border-radius: 8px; font-size: 0.85rem;"><strong>1. 核心伙伴</strong> - 关键供应商、合作伙伴、联盟</div>
                        <div style="padding: 14px; background: #F5F3FF; border-radius: 8px; font-size: 0.85rem;"><strong>2. 核心活动</strong> - 关键业务活动、生产流程</div>
                        <div style="padding: 14px; background: #ECFDF5; border-radius: 8px; font-size: 0.85rem;"><strong>3. 价值主张</strong> - 为客户解决什么问题？创造什么价值？</div>
                        <div style="padding: 14px; background: #FEF3C7; border-radius: 8px; font-size: 0.85rem;"><strong>4. 客户关系</strong> - 如何获取、维护客户关系？</div>
                        <div style="padding: 14px; background: #FEE2E2; border-radius: 8px; font-size: 0.85rem;"><strong>5. 客户细分</strong> - 目标客户是谁？需要什么？</div>
                        <div style="padding: 14px; background: #E0E7FF; border-radius: 8px; font-size: 0.85rem;"><strong>6. 渠道通路</strong> - 如何触达客户？交付价值？</div>
                        <div style="padding: 14px; background: #DBEAFE; border-radius: 8px; font-size: 0.85rem;"><strong>7. 收入来源</strong> - 客户愿意为什么付费？如何定价？</div>
                        <div style="padding: 14px; background: #F3F4F6; border-radius: 8px; font-size: 0.85rem;"><strong>8. 成本结构</strong> - 主要成本有哪些？固定vs变动？</div>
                        <div style="padding: 14px; background: #FCE7F3; border-radius: 8px; font-size: 0.85rem; grid-column: 1/-1;"><strong>9. 核心资源</strong> - 需要哪些关键资源？（物理资源、知识产权、人力资源、资金）</div>
                    </div>
                </div>
            `
        };

        document.getElementById('modal-framework').innerHTML = `
            <div class="cv-modal" style="max-width: 700px;">
                <div class="cv-modal-header">
                    <h3>${contents[id] ? contents[id].split('<')[0].replace(/<[^>]+>/g, '').trim().substring(0, 30) + '...' : ''}</h3>
                    <button class="cv-modal-close" onclick="App.closeModal('modal-framework')">&times;</button>
                </div>
                <div class="cv-modal-body" style="font-size: 0.9rem;">
                    ${contents[id] || '<p>内容加载中...</p>'}
                </div>
                <div class="cv-modal-footer">
                    <button class="cv-btn cv-btn-primary" onclick="App.closeModal('modal-framework'); App.openFrameworkEditor('${id}');">开始练习</button>
                    <button class="cv-btn cv-btn-secondary" onclick="App.closeModal('modal-framework')">关闭</button>
                </div>
            </div>
        `;
        document.getElementById('modal-framework').classList.add('show');
    },

    // ===== UTILITY =====
    closeModal(id) {
        document.getElementById(id).classList.remove('show');
    },

    _frameworkIcon(type) {
        const icons = { swot: '🎯', porter5: '⚡', pest: '🌍', bmc: '🧩', 'mkt-sizing': '📐', profitability: '📉', 'mkt-entry': '🚀', 'value-chain': '🔗', 'three-c': '🔍' };
        return icons[type] || '📊';
    },

    _frameworkLabel(type) {
        const labels = { swot: 'SWOT', porter5: 'Porter五力', pest: 'PEST', bmc: '商业模式画布', 'mkt-sizing': '市场规模估算', profitability: '盈利分析', 'mkt-entry': '市场进入', 'value-chain': '价值链', 'three-c': '3C分析' };
        return labels[type] || type;
    },

    _frameworkTagClass(type) {
        const classes = { swot: 'blue', porter5: 'purple', pest: 'green', bmc: 'yellow', 'mkt-sizing': 'blue', profitability: 'red', 'mkt-entry': 'purple', 'value-chain': 'green', 'three-c': 'yellow' };
        return classes[type] || 'gray';
    },

    _formatDate(isoString) {
        if (!isoString) return '-';
        const d = new Date(isoString);
        return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => App.init());
