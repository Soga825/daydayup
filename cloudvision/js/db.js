/* ============================================
   CloudVision v0.1 - Data Layer (localStorage)
   ============================================ */

const CVDB = {
    PREFIX: 'cv_',

    // Core collections
    COLLECTIONS: {
        INDUSTRIES: 'industries',
        COMPANIES: 'companies',
        FRAMEWORKS: 'frameworks',
        METRICS: 'metrics',
        NOTES: 'notes',
        SETTINGS: 'settings'
    },

    // Initialize with default data
    init() {
        Object.values(this.COLLECTIONS).forEach(col => {
            if (!localStorage.getItem(this.PREFIX + col)) {
                localStorage.setItem(this.PREFIX + col, JSON.stringify([]));
            }
        });

        // Initialize settings if not exists
        if (!localStorage.getItem(this.PREFIX + this.COLLECTIONS.SETTINGS)) {
            localStorage.setItem(this.PREFIX + this.COLLECTIONS.SETTINGS, JSON.stringify({
                version: '0.1',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                week: 1
            }));
        }
    },

    // Generic CRUD operations
    _getKey(collection) {
        return this.PREFIX + collection;
    },

    getAll(collection) {
        const data = localStorage.getItem(this._getKey(collection));
        return data ? JSON.parse(data) : [];
    },

    getById(collection, id) {
        const items = this.getAll(collection);
        return items.find(item => item.id === id);
    },

    create(collection, item) {
        const items = this.getAll(collection);
        const newItem = {
            ...item,
            id: this._generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        items.push(newItem);
        localStorage.setItem(this._getKey(collection), JSON.stringify(items));
        return newItem;
    },

    update(collection, id, updates) {
        const items = this.getAll(collection);
        const index = items.findIndex(item => item.id === id);
        if (index === -1) return null;
        items[index] = {
            ...items[index],
            ...updates,
            id: id,
            updatedAt: new Date().toISOString()
        };
        localStorage.setItem(this._getKey(collection), JSON.stringify(items));
        return items[index];
    },

    delete(collection, id) {
        const items = this.getAll(collection);
        const filtered = items.filter(item => item.id !== id);
        localStorage.setItem(this._getKey(collection), JSON.stringify(filtered));
        return filtered.length < items.length;
    },

    count(collection) {
        return this.getAll(collection).length;
    },

    query(collection, filterFn) {
        const items = this.getAll(collection);
        return filterFn ? items.filter(filterFn) : items;
    },

    _generateId() {
        return 'cv_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
    },

    // Seed demo data
    seedDemoData() {
        if (this.count(this.COLLECTIONS.INDUSTRIES) > 0) return;

        // Seed industries
        const industries = [
            { name: '云计算/SaaS', category: '科技', description: '包括IaaS、PaaS、SaaS等云服务', status: 'active', priority: 'high' },
            { name: '金融科技', category: '金融', description: '数字支付、在线借贷、保险科技等', status: 'active', priority: 'high' },
            { name: '新零售', category: '消费', description: '线上线下融合的零售新业态', status: 'active', priority: 'medium' },
            { name: '企业服务', category: '科技', description: 'B2B软件、协作工具、HR SaaS等', status: 'active', priority: 'medium' },
            { name: '人工智能', category: '科技', description: '大模型、AI应用、机器学习平台', status: 'active', priority: 'high' }
        ];

        industries.forEach(ind => this.create(this.COLLECTIONS.INDUSTRIES, ind));

        // Seed companies
        const companies = [
            { name: '腾讯云', industry: '云计算/SaaS', type: '上市公司', description: '腾讯旗下云计算品牌，提供云服务器、数据库、AI等全栈云服务', revenue: '500亿+', employees: '10000+', founded: '2010', region: '中国' },
            { name: 'Salesforce', industry: '企业服务', type: '上市公司', description: '全球CRM SaaS龙头，提供客户关系管理、营销自动化等', revenue: '$34.9B', employees: '73000+', founded: '1999', region: '全球' },
            { name: 'Ant Group', industry: '金融科技', type: '上市公司', description: '蚂蚁集团，支付宝母公司，数字支付与金融科技服务', revenue: '1700亿+', employees: '16000+', founded: '2014', region: '中国' }
        ];

        companies.forEach(comp => this.create(this.COLLECTIONS.COMPANIES, comp));

        // Seed a sample framework
        this.create(this.COLLECTIONS.FRAMEWORKS, {
            type: 'swot',
            title: '云计算行业SWOT分析',
            target: '云计算/SaaS行业',
            data: {
                strengths: '技术壁垒高，规模效应明显，客户黏性强，数据积累深厚',
                weaknesses: '价格战激烈，合规成本上升，定制化需求导致利润率低',
                opportunities: 'AI大模型驱动新需求，政企数字化转型加速，出海机遇',
                threats: '监管政策变化，开源替代方案增多，国际竞争加剧'
            }
        });

        // Seed metrics
        const metrics = [
            { name: '行业研究数量', category: '学习进度', value: 3, target: 10, unit: '个' },
            { name: '分析框架使用', category: '学习进度', value: 1, target: 5, unit: '次' },
            { name: '公司分析完成', category: '学习进度', value: 2, target: 15, unit: '家' },
            { name: '学习时长', category: '学习进度', value: 8, target: 40, unit: '小时' }
        ];

        metrics.forEach(m => this.create(this.COLLECTIONS.METRICS, m));
    }
};
