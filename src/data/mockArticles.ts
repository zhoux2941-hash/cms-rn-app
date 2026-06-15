import type { Article } from '@/src/types/article';

/**
 * Mock 文章数据
 * - 文章 1、2、3 各有 2-3 个来源版本
 * - 文章 4、5、6、7 只有 1 个来源版本
 */
export const mockArticles: Article[] = [
  {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
    coverImage: 'https://picsum.photos/200/200?random=1',
    tags: ['人工智能', '科技创新', '医疗科技'],
    readCount: 2341,
    primarySource: { id: 1, name: '科技日报' },
    categoryIds: [1, 2],
    publishedAt: '2024-03-10 14:30',
    sourceVersions: [
      {
        versionId: 'v1-1',
        sourceId: 1,
        source: { id: 1, name: '科技日报' },
        author: '张记者',
        publishTime: '2024-03-10 14:30',
        detail: {
          content: `人工智能技术正在深刻改变着我们的生活方。最新研究显示，AI在医疗诊断领域取得重大突破，准确率已达到95%以上。\n\n专家表示，这项技术将为偏远地区的医疗资源不足问题提供新的解决方案。通过AI辅助诊断系统，基层医院也能提供高质量的初步诊断服务。\n\n此外，AI技术在教育、交通等领域也展现出巨大潜力。例如：\n• 智能教育系统可以为学生提供个性化学习方案\n• 自动驾驶技术大幅提升道路安全性\n• 智能城市管理提高资源利用效率\n\n未来，随着技术的不断进步，AI将在更多领域发挥重要作用。`,
          images: [
            'https://picsum.photos/800/400?random=11',
            'https://picsum.photos/800/400?random=12',
            'https://picsum.photos/800/400?random=13',
          ],
        },
      },
      {
        versionId: 'v1-2',
        sourceId: 2,
        source: { id: 2, name: '新华社' },
        author: '李记者',
        publishTime: '2024-03-10 16:00',
        detail: {
          content: `新华社北京3月10日电——我国人工智能技术再获重大突破。据最新研究报告显示，AI医疗诊断系统的准确率已突破95%大关，达到国际领先水平。\n\n业内人士指出，这一成果对于缓解我国基层医疗资源紧张具有重要意义。借助AI辅助诊断技术，偏远地区患者也能享受到高质量的初步诊断服务。\n\n与此同时，AI技术正加速向教育、交通、城市管理等领域渗透：\n• 个性化智能教育方案惠及更多学生\n• 自动驾驶技术稳步推进，道路安全显著提升\n• 智慧城市管理效率大幅提高\n\n科技部相关负责人表示，下一步将加大对AI基础研究的支持力度，推动更多成果落地应用。`,
          images: [
            'https://picsum.photos/800/400?random=14',
            'https://picsum.photos/800/400?random=15',
          ],
        },
      },
      {
        versionId: 'v1-3',
        sourceId: 3,
        source: { id: 3, name: '澎湃新闻' },
        author: '王记者',
        publishTime: '2024-03-10 18:20',
        detail: {
          content: `澎湃新闻讯——AI技术再度引发行业关注。近日发布的研究报告揭示，人工智能在医疗诊断领域的准确率已超95%，引发医疗界和科技界的双重震动。\n\n记者采访了多位业内专家，他们普遍认为，这一突破将重塑基层医疗格局。一位三甲医院主任医师表示："AI辅助诊断不是要取代医生，而是让优质医疗资源下沉到更广泛的地方。"\n\n在更广阔的应用场景中，AI技术同样表现亮眼：\n• 教育领域：AI驱动的个性化学习平台用户增长超300%\n• 交通领域：L4级自动驾驶在多个城市进入试运营\n• 城市治理：智能调度系统使公共服务效率提升40%\n\n不过，专家也提醒，AI伦理和数据安全问题同样需要关注。如何在技术发展与隐私保护之间找到平衡，将是下一阶段的重要课题。`,
          images: [
            'https://picsum.photos/800/400?random=16',
            'https://picsum.photos/800/400?random=17',
            'https://picsum.photos/800/400?random=18',
            'https://picsum.photos/800/400?random=19',
          ],
        },
      },
    ],
  },
  {
    id: 2,
    title: '全球气候变化：各国积极应对环境挑战',
    summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
    coverImage: 'https://picsum.photos/200/200?random=2',
    tags: ['气候变化', '环境保护', '国际合作'],
    readCount: 1856,
    primarySource: { id: 2, name: '新华社' },
    categoryIds: [1, 4],
    publishedAt: '2024-03-09 09:00',
    sourceVersions: [
      {
        versionId: 'v2-1',
        sourceId: 2,
        source: { id: 2, name: '新华社' },
        author: '陈记者',
        publishTime: '2024-03-09 09:00',
        detail: {
          content: `联合国气候变化大会在迪拜隆重开幕，来自190多个国家的代表齐聚一堂，共同商讨应对全球气候变化的策略。\n\n本次大会的重点议题包括：\n• 加速推进可再生能源转型\n• 建立全球碳交易市场机制\n• 为发展中国家提供气候融资支持\n\n中国代表团在大会上提出了新的减排目标，承诺到2035年将单位GDP二氧化碳排放量较2005年下降70%以上。这一承诺获得了与会各方的广泛赞誉。\n\n大会期间，多国领导人强调，气候变化是全人类面临的共同挑战，需要各国携手合作，共同应对。`,
          images: [
            'https://picsum.photos/800/400?random=21',
            'https://picsum.photos/800/400?random=22',
          ],
        },
      },
      {
        versionId: 'v2-2',
        sourceId: 4,
        source: { id: 4, name: '财新网' },
        author: '赵记者',
        publishTime: '2024-03-09 11:30',
        detail: {
          content: `财新记者迪拜报道——第28届联合国气候变化大会（COP28）进入关键谈判阶段。与以往不同，本届大会首次对全球盘点结果进行回应，各国围绕"如何落实"展开激烈讨论。\n\n在碳市场机制方面，大会取得实质性进展。多国就《巴黎协定》第六条下的国际碳信用交易规则达成初步共识，预计将催生规模超千亿美元的全球碳交易市场。\n\n从融资角度看，发达国家承诺到2025年将气候融资总额提升至1000亿美元/年。然而，发展中国家代表指出，实际到位资金远未达到承诺水平。\n\n值得关注的是，中国在本届大会上展现出更加积极的姿态。除提出新减排目标外，中国还宣布将向南南合作气候基金追加注资，帮助最不发达国家应对气候变化。`,
          images: [
            'https://picsum.photos/800/400?random=23',
            'https://picsum.photos/800/400?random=24',
            'https://picsum.photos/800/400?random=25',
          ],
        },
      },
    ],
  },
  {
    id: 3,
    title: '体育盛事：世界杯精彩回顾',
    summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
    coverImage: 'https://picsum.photos/200/200?random=3',
    tags: ['世界杯', '足球', '体育赛事'],
    readCount: 5672,
    primarySource: { id: 5, name: '体坛周报' },
    categoryIds: [1, 3],
    publishedAt: '2024-03-08 20:00',
    sourceVersions: [
      {
        versionId: 'v3-1',
        sourceId: 5,
        source: { id: 5, name: '体坛周报' },
        author: '刘记者',
        publishTime: '2024-03-08 20:00',
        detail: {
          content: `本届世界杯已经进入了最激动人心的淘汰赛阶段，多场比赛呈现出令人难忘的精彩瞬间。\n\n在小组赛阶段，多支传统强队展现出了强大的实力：\n• 巴西队以全胜战绩小组出线，锋线火力全开\n• 法国队凭借深厚的板凳深度，轻松晋级\n• 阿根廷队在梅西的带领下状态逐渐升温\n\n值得一提的是，本届世界杯创造了多项新纪录：总进球数较上届增加了15%，VAR技术的应用使判罚争议大幅减少，现场观赛人数突破了历史纪录。\n\n中国球迷的热情同样令人印象深刻，据统计，本届世界杯中国观赛人数超过10亿人次。`,
          images: [
            'https://picsum.photos/800/400?random=31',
            'https://picsum.photos/800/400?random=32',
          ],
        },
      },
      {
        versionId: 'v3-2',
        sourceId: 6,
        source: { id: 6, name: '央视体育' },
        author: '孙记者',
        publishTime: '2024-03-08 22:30',
        detail: {
          content: `央视体育讯——世界杯赛场风云变幻，本届赛事的精彩程度超出了所有人的预期。\n\n回顾小组赛阶段，最大的冷门莫过于夺冠热门德国队的意外出局。主帅在赛后新闻发布会上坦言球队准备不足，但也对年轻球员的成长表示欣慰。\n\n技术层面，本届世界杯呈现出几个鲜明趋势：\n• 高位逼抢和快速反击成为主流战术\n• 定位球得分占比创下近三届新高\n• 年轻球员表现抢眼，90后进球占比超过60%\n\n从转播数据来看，本届世界杯全球收视人数再创新高。央视体育频道的收视率较上届世界杯增长了23%，社交媒体相关话题阅读量突破500亿。`,
          images: [
            'https://picsum.photos/800/400?random=33',
            'https://picsum.photos/800/400?random=34',
            'https://picsum.photos/800/400?random=35',
          ],
        },
      },
    ],
  },
  {
    id: 4,
    title: '文化艺术：博物馆夜游活动引关注',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
    coverImage: 'https://picsum.photos/200/200?random=4',
    tags: ['博物馆', '文化活动', '夜经济'],
    readCount: 987,
    primarySource: { id: 3, name: '澎湃新闻' },
    categoryIds: [1, 5],
    publishedAt: '2024-03-07 19:00',
    sourceVersions: [
      {
        versionId: 'v4-1',
        sourceId: 3,
        source: { id: 3, name: '澎湃新闻' },
        author: '周记者',
        publishTime: '2024-03-07 19:00',
        detail: {
          content: `近日，全国多地博物馆纷纷推出"博物馆奇妙夜"活动，开放夜间参观体验，引发了社会各界的广泛关注。\n\n据统计，参与夜间活动的观众中，18-35岁的年轻人占比超过70%。许多受访者表示，夜间参观博物馆的体验非常独特，灯光效果和安静的氛围让文物呈现出与白天截然不同的魅力。\n\n活动亮点包括：\n• 沉浸式光影秀，让古画"活"起来\n• 互动体验区，观众可以亲手体验非遗技艺\n• 主题文创市集，将博物馆元素融入现代设计\n\n文旅部相关负责人表示，博物馆夜游是文旅融合的创新尝试，既能丰富城市夜生活，又能让更多年轻人亲近传统文化。未来将有更多博物馆加入这一行列。`,
          images: [
            'https://picsum.photos/800/400?random=41',
            'https://picsum.photos/800/400?random=42',
          ],
        },
      },
    ],
  },
  {
    id: 5,
    title: '教育改革：新政策促进教育公平',
    summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
    coverImage: 'https://picsum.photos/200/200?random=5',
    tags: ['教育改革', '政策', '教育公平'],
    readCount: 1243,
    primarySource: { id: 2, name: '新华社' },
    categoryIds: [1, 4],
    publishedAt: '2024-03-06 10:00',
    sourceVersions: [
      {
        versionId: 'v5-1',
        sourceId: 2,
        source: { id: 2, name: '新华社' },
        author: '吴记者',
        publishTime: '2024-03-06 10:00',
        detail: {
          content: `教育部近日发布《关于深化教育改革促进教育公平的若干意见》，提出了一系列旨在缩小城乡、区域、校际教育差距的新举措。\n\n新政策的核心内容包括：\n• 加大对农村和边远地区学校的资金投入\n• 推进优秀教师轮岗交流制度\n• 建设全国统一的数字化教育资源平台\n• 完善学生资助体系，确保不让一个孩子因贫失学\n\n专家表示，这一政策的出台标志着教育公平工作进入了新阶段。通过数字化手段和制度创新，优质教育资源将惠及更多学生。\n\n据悉，相关政策将在2024年秋季学期开始在全国范围内逐步实施。`,
          images: [
            'https://picsum.photos/800/400?random=51',
            'https://picsum.photos/800/400?random=52',
          ],
        },
      },
    ],
  },
  {
    id: 6,
    title: '数字经济：区块链技术赋能供应链管理',
    summary: '多家龙头企业联合打造区块链供应链平台，降本增效显著...',
    coverImage: 'https://picsum.photos/200/200?random=6',
    tags: ['区块链', '供应链', '数字经济'],
    readCount: 756,
    primarySource: { id: 4, name: '财新网' },
    categoryIds: [2, 4],
    publishedAt: '2024-03-05 08:30',
    sourceVersions: [
      {
        versionId: 'v6-1',
        sourceId: 4,
        source: { id: 4, name: '财新网' },
        author: '马记者',
        publishTime: '2024-03-05 08:30',
        detail: {
          content: `由多家行业龙头企业联合打造的区块链供应链管理平台近日正式上线运营，标志着区块链技术在实体经济中的应用迈出了重要一步。\n\n该平台利用区块链的不可篡改和可追溯特性，实现了供应链全流程的透明化管理。据统计，平台试运行期间：\n• 供应链融资成本降低了30%\n• 交易验证时间从3天缩短至3小时\n• 假冒伪劣商品检出率提升了5倍\n\n参与平台建设的某科技公司CTO表示："区块链不是万能药，但在供应链这种多方协作、信任成本高的场景中，它的优势非常明显。"\n\n业内人士认为，随着技术的成熟和监管的完善，区块链在供应链金融、跨境贸易等领域的应用前景广阔。`,
          images: [
            'https://picsum.photos/800/400?random=61',
            'https://picsum.photos/800/400?random=62',
          ],
        },
      },
    ],
  },
  {
    id: 7,
    title: '健康生活：春季养生指南与饮食建议',
    summary: '中医专家分享春季养生要点，合理饮食助力健康...',
    coverImage: 'https://picsum.photos/200/200?random=7',
    tags: ['健康', '养生', '春季'],
    readCount: 2109,
    primarySource: { id: 7, name: '健康时报' },
    categoryIds: [1],
    publishedAt: '2024-03-04 07:00',
    sourceVersions: [
      {
        versionId: 'v7-1',
        sourceId: 7,
        source: { id: 7, name: '健康时报' },
        author: '林医生',
        publishTime: '2024-03-04 07:00',
        detail: {
          content: `春季万物复苏，也是人体机能调整和养生的关键时期。中医养生专家建议，春季养生应注重"养肝护脾"，顺应自然规律。\n\n饮食方面的建议：\n• 多吃时令蔬菜：菠菜、芹菜、韭菜等绿色蔬菜有助于疏肝理气\n• 适量补充蛋白质：鸡蛋、鱼肉、豆制品是优质选择\n• 减少油腻辛辣：避免加重肝脏负担\n• 多饮温水：促进新陈代谢\n\n起居方面：\n• 早睡早起，保证充足睡眠（7-8小时）\n• 适当增加户外运动，如散步、太极、慢跑\n• 注意保暖，预防春季感冒\n\n专家特别提醒，春季也是过敏性疾病的高发期，有过敏史的人群应做好防护，必要时及时就医。`,
          images: [
            'https://picsum.photos/800/400?random=71',
            'https://picsum.photos/800/400?random=72',
          ],
        },
      },
    ],
  },
];
