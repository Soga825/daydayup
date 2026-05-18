/* ============================================
   CloudVision - AI Intelligence Hub
   AI News Sources & Blogger Recommendations
   ============================================ */

const AINewsEngine = {

    newsSources: [
        {
            category: '研究前沿',
            icon: '🔬',
            desc: '最新AI论文、模型发布、技术突破',
            sources: [
                { name: 'arXiv - AI', url: 'https://arxiv.org/list/cs.AI/recent', desc: 'AI领域最新论文预印本，每天更新', lang: 'en', tags: ['论文','研究','每日更新'] },
                { name: 'Papers with Code', url: 'https://paperswithcode.com/', desc: 'AI论文+代码+数据集+Benchmark一站式', lang: 'en', tags: ['论文','代码','Benchmark'] },
                { name: 'Hugging Face Daily', url: 'https://huggingface.co/papers', desc: '每日热门AI论文聚合', lang: 'en', tags: ['论文','模型','每日'] },
                { name: 'Google AI Blog', url: 'https://ai.googleblog.com/', desc: 'Google DeepMind官方技术博客', lang: 'en', tags: ['研究','Google','DeepMind'] },
                { name: 'OpenAI Research', url: 'https://openai.com/research', desc: 'OpenAI官方研究发布', lang: 'en', tags: ['研究','OpenAI','GPT'] },
                { name: 'Anthropic Research', url: 'https://www.anthropic.com/research', desc: 'Anthropic官方研究（Claude团队）', lang: 'en', tags: ['研究','Anthropic','安全'] },
                { name: 'MIT TR - AI', url: 'https://www.technologyreview.com/topic/artificial-intelligence/', desc: 'MIT科技评论AI专栏，深度技术报道', lang: 'en', tags: ['深度报道','技术趋势'] },
                { name: 'Semantic Scholar', url: 'https://www.semanticscholar.org/', desc: 'AI论文智能搜索和引用图谱', lang: 'en', tags: ['论文搜索','引用分析'] }
            ]
        },
        {
            category: '行业应用',
            icon: '💼',
            desc: 'AI在各行业的落地应用案例',
            sources: [
                { name: 'AI新榜', url: 'https://www.aiyxb.com/', desc: '中国AI产品排行榜和应用案例', lang: 'zh', tags: ['国内','产品榜','应用'] },
                { name: 'AWS AI Blog', url: 'https://aws.amazon.com/blogs/machine-learning/', desc: 'AWS机器学习实践案例和教程', lang: 'en', tags: ['AWS','实践','教程'] },
                { name: 'Microsoft AI Blog', url: 'https://blogs.microsoft.com/ai/', desc: '微软Azure AI+Copilot最新动态', lang: 'en', tags: ['微软','Copilot','Azure'] },
                { name: 'CB Insights AI', url: 'https://www.cbinsights.com/research/artificial-intelligence/', desc: 'AI行业投融资和市场分析报告', lang: 'en', tags: ['投融资','市场分析'] },
                { name: 'a16z AI', url: 'https://a16z.com/category/artificial-intelligence/', desc: 'a16z风投AI行业洞察', lang: 'en', tags: ['投资','战略','行业'] },
                { name: ' VentureBeat AI', url: 'https://venturebeat.com/category/ai/', desc: 'AI行业新闻和应用报道', lang: 'en', tags: ['新闻','应用','企业'] }
            ]
        },
        {
            category: '商业动态',
            icon: '💰',
            desc: 'AI公司融资、产品发布、市场竞争',
            sources: [
                { name: 'The Information - AI', url: 'https://www.theinformation.com/', desc: '硅谷深度科技商业报道（付费）', lang: 'en', tags: ['深度','付费','融资'] },
                { name: 'TechCrunch AI', url: 'https://techcrunch.com/category/artificial-intelligence/', desc: 'AI创业公司融资和产品新闻', lang: 'en', tags: ['创业','融资','产品'] },
                { name: '36kr AI', url: 'https://36kr.com/information/AI/', desc: '36氪AI频道，国内AI投融资快讯', lang: 'zh', tags: ['国内','融资','快讯'] },
                { name: '量子位', url: 'https://www.qbitai.com/', desc: '国内AI产业媒体，报道全面', lang: 'zh', tags: ['国内','产业','政策'] },
                { name: '机器之心', url: 'https://www.jiqizhixin.com/', desc: '国内最大AI技术媒体，论文+产业', lang: 'zh', tags: ['国内','论文','技术'] },
                { name: 'Bloomberg AI', url: 'https://www.bloomberg.com/technology/artificial-intelligence', desc: 'Bloomberg AI商业和监管报道', lang: 'en', tags: ['商业','监管','大公司'] }
            ]
        },
        {
            category: '国内资讯',
            icon: '🇨🇳',
            desc: '国内AI政策、大模型、产业动态',
            sources: [
                { name: '晚点LatePost', url: 'https://www.latepost.com/', desc: '深度科技商业报道，AI公司内幕', lang: 'zh', tags: ['深度','国内','公司'] },
                { name: '甲子光年', url: 'https://www.jazzytime.com/', desc: 'AI产业智库，政策解读和行业研究', lang: 'zh', tags: ['产业','政策','研究'] },
                { name: 'AI工具集', url: 'https://ai-bot.cn/', desc: 'AI工具导航站，持续更新', lang: 'zh', tags: ['工具','导航','实用'] },
                { name: '爱范儿 ifanr', url: 'https://www.ifanr.com/', desc: '消费科技媒体，AI产品体验和行业评论', lang: 'zh', tags: ['产品','体验','消费'] },
                { name: '国务院AI政策', url: 'http://www.gov.cn/zhengce/zuixin/', desc: '官方政策文件（搜索"人工智能"）', lang: 'zh', tags: ['政策','官方','监管'] }
            ]
        },
        {
            category: '工具评测',
            icon: '🛠️',
            desc: 'AI工具测评、对比、使用指南',
            sources: [
                { name: 'There\'s An AI For That', url: 'https://theresanaiforthat.com/', desc: '全球最大AI工具目录（14000+工具）', lang: 'en', tags: ['工具库','搜索','分类'] },
                { name: 'AI Valley', url: 'https://aivalley.ai/', desc: 'AI工具评测和对比', lang: 'en', tags: ['评测','对比'] },
                { name: 'FutureTools', url: 'https://www.futuretools.io/', desc: 'AI工具聚合搜索', lang: 'en', tags: ['搜索','聚合'] },
                { name: 'Reddit r/artificial', url: 'https://www.reddit.com/r/artificial/', desc: 'Reddit AI社区，讨论和推荐', lang: 'en', tags: ['社区','讨论'] },
                { name: '即刻 AI话题', url: 'https://okjk.co/topic/AI', desc: '即刻App AI话题广场', lang: 'zh', tags: ['社区','国内','讨论'] }
            ]
        }
    ],

    bloggers: [
        {
            category: '学术/技术权威',
            icon: '🎓',
            desc: 'AI领域顶级专家，定义行业方向',
            list: [
                { name: 'Andrew Ng 吴恩达', platform: 'Twitter/X + YouTube + DeepLearning.AI', url: 'https://twitter.com/AndrewYNg', avatar: '👨‍🏫', reason: 'AI教育布道者，ML课程影响数百万人，观点兼顾技术和商业落地', focus: ['AI教育','ML应用','Landing AI'], rec: '强烈推荐' },
                { name: 'Yann LeCun', platform: 'Twitter/X + Meta FAIR', url: 'https://twitter.com/ylecun', avatar: '🧪', reason: '图灵奖得主，Meta首席AI科学家，推动自监督学习和开源', focus: ['深度学习','开源','Meta'], rec: '推荐' },
                { name: 'Andrej Karpathy', platform: 'Twitter/X + YouTube', url: 'https://twitter.com/karpathy', avatar: '🤖', reason: 'OpenAI创始成员、前Tesla AI总监，教程极为清晰易懂', focus: ['LLM','教程','工程实践'], rec: '强烈推荐' },
                { name: 'Geoffrey Hinton', platform: '学术发布+访谈', url: 'https://www.cs.toronto.edu/~hinton/', avatar: '🏆', reason: '深度学习之父，2024诺贝尔物理学奖，关注AI安全', focus: ['深度学习','AI安全'], rec: '关注' },
                { name: '李飞飞', platform: 'Twitter/X + Stanford HAI', url: 'https://hai.stanford.edu/', avatar: '🔬', reason: 'Stanford HAI院长，以人为本的AI倡导者', focus: ['计算机视觉','以人为本','政策'], rec: '推荐' }
            ]
        },
        {
            category: 'AI商业化/战略',
            icon: '📊',
            desc: '关注AI商业价值、投资、行业变革',
            list: [
                { name: 'Ethan Mollick', platform: 'Twitter/X + Substack (One Useful Thing)', url: 'https://www.oneusefulthing.org/', avatar: '📝', reason: 'Wharton教授，每天实测AI工具并分享商业洞察，必读', focus: ['AI应用','商业','教育'], rec: '强烈推荐' },
                { name: 'Allie K. Miller', platform: 'Twitter/X + LinkedIn', url: 'https://twitter.com/AllieK', avatar: '💡', reason: '前AWS AI负责人，AI创业投资洞察，内容密度高', focus: ['创业','投资','AWS'], rec: '强烈推荐' },
                { name: 'Elvis + Davar (AI Disruption)', platform: 'Substack', url: 'https://aidisruption.substack.com/', avatar: '📈', reason: 'AI对各行业的颠覆分析，适合商分视角', focus: ['行业分析','颠覆','战略'], rec: '推荐' },
                { name: 'a]6z', platform: 'a16z.com + Twitter', url: 'https://a16z.com/', avatar: '🚀', reason: '顶级VC的AI投资逻辑和行业判断', focus: ['投资','行业','趋势'], rec: '关注' }
            ]
        },
        {
            category: 'AI工具/实操',
            icon: '🛠️',
            desc: '手把手教你用AI工具提升效率',
            list: [
                { name: 'Matt Wolfe', platform: 'YouTube (mreflow)', url: 'https://www.youtube.com/@mreflow', avatar: '🎥', reason: 'AI工具评测频道，每周更新，覆盖面广', focus: ['工具评测','效率','视频'], rec: '强烈推荐' },
                { name: 'Liam Ottley', platform: 'YouTube + Twitter', url: 'https://www.youtube.com/@LiamOttley', avatar: '⚡', reason: 'AI自动化和AI Agent创业实战', focus: ['AI Agent','自动化','创业'], rec: '推荐' },
                { name: 'Riley Brown', platform: 'Twitter/X + YouTube', url: 'https://twitter.com/rileywbrown', avatar: '🎯', reason: 'AI提示词工程和自动化工作流', focus: ['Prompt','自动化','效率'], rec: '关注' }
            ]
        },
        {
            category: '中文AI博主',
            icon: '🇨🇳',
            desc: '高质量中文AI内容创作者',
            list: [
                { name: '宝玉', platform: 'Twitter/X (@dotey)', url: 'https://twitter.com/dotey', avatar: '🌟', reason: 'AI独立开发者，每日分享最新AI动态，信息密度极高', focus: ['AI动态','独立开发','开源'], rec: '强烈推荐' },
                { name: '张方 (zara)', platform: '即刻/小红书', url: 'https://www.xiaohongshu.com/', avatar: '👩‍💻', reason: 'AI产品经理视角，分享AI产品使用体验和行业观察', focus: ['产品','体验','PM'], rec: '推荐' },
                { name: '余一', platform: '即刻/小红书', url: 'https://www.xiaohongshu.com/', avatar: '🧑‍💼', reason: 'AI商业化实践者，关注AI对职场和工作方式的影响', focus: ['商业化','职场','效率'], rec: '推荐' },
                { name: '花生酱先生', platform: 'Twitter/X + 公众号', url: 'https://twitter.com/MrPeanutB', avatar: '🥜', reason: 'AI技术+商业结合视角，LLM应用深度分析', focus: ['LLM','应用','技术'], rec: '关注' },
                { name: '归藏', platform: '公众号/AI工具库', url: 'https://www.xiaohongshu.com/', avatar: '📚', reason: 'AI绘画和AI设计领域，AIGC创意应用', focus: ['AIGC','设计','创意'], rec: '关注' },
                { name: '差评', platform: '微信公众号/B站', url: 'https://www.bilibili.com/', avatar: '📢', reason: '科技媒体，AI话题深入浅出，适合入门了解', focus: ['科普','入门','科技'] },
                { name: '科技迷迭香', platform: 'B站/小红书', url: 'https://www.bilibili.com/', avatar: '🌿', reason: 'AI教程和工具推荐，面向非技术人群', focus: ['教程','工具','入门'], rec: '关注' }
            ]
        },
        {
            category: 'MBB/咨询视角',
            icon: '💼',
            desc: '咨询顾问背景的AI分析师，契合你的转型方向',
            list: [
                { name: 'Matt Turck', platform: 'Twitter/X + FirstMark Capital', url: 'https://twitter.com/mattturck', avatar: '📊', reason: 'FirstMark合伙人，发布年度AI Landscape全景图，商分必备参考', focus: ['AI全景图','投资','市场地图'], rec: '强烈推荐' },
                { name: 'McKinsey AI', platform: 'mckinsey.com/capabilities/quantumblack', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights', avatar: '🏛️', reason: '麦肯锡QuantumBlack AI洞察报告，企业AI战略参考', focus: ['战略','企业AI','咨询'], rec: '强烈推荐' },
                { name: 'BCG X AI', platform: 'bcg.com/capabilities/artificial-intelligence', url: 'https://www.bcg.com/capabilities/artificial-intelligence', avatar: '🏢', reason: 'BCG AI研究报告，企业AI转型方法论', focus: ['转型','方法论','企业'], rec: '推荐' },
                { name: 'Bain AI', platform: 'bain.com/insights/artificial-intelligence', url: 'https://www.bain.com/insights/topics/artificial-intelligence/', avatar: '📐', reason: '贝恩AI洞察，AI对传统行业的影响分析', focus: ['行业影响','AI战略'], rec: '关注' },
                { name: 'Deloitte AI', platform: 'deloitte.com/us/en/insights/topics/artificial-intelligence.html', url: 'https://www2.deloitte.com/us/en/insights/topics/artificial-intelligence.html', avatar: '🔍', reason: '德勤AI成熟度模型和行业应用案例', focus: ['成熟度','案例','行业'], rec: '关注' }
            ]
        }
    ],

    // ===== Bookmark management =====
    _getBookmarks() {
        const data = localStorage.getItem('cv_ai_bookmarks');
        return data ? JSON.parse(data) : [];
    },

    _saveBookmarks(bookmarks) {
        localStorage.setItem('cv_ai_bookmarks', JSON.stringify(bookmarks));
    },

    isBookmarked(id) {
        return this._getBookmarks().includes(id);
    },

    toggleBookmark(id) {
        const bm = this._getBookmarks();
        const idx = bm.indexOf(id);
        if (idx >= 0) { bm.splice(idx, 1); } else { bm.push(id); }
        this._saveBookmarks(bm);
        return !this.isBookmarked(id);
    },

    getBookmarkedItems() {
        const bm = this._getBookmarks();
        const items = [];
        this.newsSources.forEach(cat => cat.sources.forEach(s => { if (bm.includes('src_'+s.name)) items.push({ type: 'source', ...s, category: cat.category }); }));
        this.bloggers.forEach(cat => cat.list.forEach(b => { if (bm.includes('blg_'+b.name)) items.push({ type: 'blogger', ...b, category: cat.category }); }));
        return items;
    },

    searchSources(query) {
        const q = query.toLowerCase();
        const srcResults = [];
        this.newsSources.forEach(cat => {
            cat.sources.forEach(s => {
                if (s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.tags.some(t => t.includes(q))) {
                    srcResults.push({ ...s, category: cat.category, icon: cat.icon });
                }
            });
        });
        const blgResults = [];
        this.bloggers.forEach(cat => {
            cat.list.forEach(b => {
                if (b.name.toLowerCase().includes(q) || b.reason.toLowerCase().includes(q) || b.focus.some(f => f.toLowerCase().includes(q))) {
                    blgResults.push({ ...b, category: cat.category, icon: cat.icon });
                }
            });
        });
        return { sources: srcResults, bloggers: blgResults };
    }
};
