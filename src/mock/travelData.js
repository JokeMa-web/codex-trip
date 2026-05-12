export const attractions = [
  {
    id: 1,
    name: '故宫博物院',
    area: '东城区',
    category: '历史文化',
    description: '明清两代皇家宫殿，适合了解北京历史、宫廷建筑和传统文化。',
    duration: '3-4 小时',
    ticket: '需提前预约，淡旺季价格不同',
    rating: 4.9,
  },
  {
    id: 2,
    name: '天安门广场',
    area: '东城区',
    category: '城市地标',
    description: '北京代表性城市广场，可结合故宫、国家博物馆一起游览。',
    duration: '1-2 小时',
    ticket: '免费，部分区域需预约',
    rating: 4.8,
  },
  {
    id: 3,
    name: '颐和园',
    area: '海淀区',
    category: '自然风光',
    description: '皇家园林代表，湖景、长廊和古建结合，适合慢游和拍照。',
    duration: '3-5 小时',
    ticket: '旺季约 30 元，联票另计',
    rating: 4.8,
  },
  {
    id: 4,
    name: '天坛公园',
    area: '东城区',
    category: '历史文化',
    description: '古代祭天建筑群，祈年殿辨识度高，公园环境开阔舒适。',
    duration: '2-3 小时',
    ticket: '门票与联票分开售卖',
    rating: 4.7,
  },
  {
    id: 5,
    name: '八达岭长城',
    area: '延庆区',
    category: '自然风光',
    description: '长城经典游览段，设施完善，适合第一次来北京的游客。',
    duration: '半天',
    ticket: '需预约购票，缆车另计',
    rating: 4.7,
  },
  {
    id: 6,
    name: '南锣鼓巷',
    area: '东城区',
    category: '胡同街区',
    description: '北京胡同街区代表，适合散步、购买伴手礼和体验街巷氛围。',
    duration: '1-2 小时',
    ticket: '免费',
    rating: 4.3,
  },
  {
    id: 7,
    name: '北京动物园',
    area: '西城区',
    category: '亲子休闲',
    description: '适合亲子出行，可安排半日游览并结合周边交通换乘。',
    duration: '2-4 小时',
    ticket: '门票价格亲民，部分场馆另计',
    rating: 4.5,
  },
  {
    id: 8,
    name: '中国国家博物馆',
    area: '东城区',
    category: '历史文化',
    description: '大型综合博物馆，适合系统了解历史文化，建议提前预约。',
    duration: '2-4 小时',
    ticket: '免费预约',
    rating: 4.8,
  },
]

export const itineraries = [
  {
    id: 1,
    title: '经典一日游',
    days: 1,
    theme: '城市地标',
    suitableFor: '第一次到北京、时间紧凑的游客',
    schedule: [
      {
        day: '上午',
        items: ['天安门广场', '故宫博物院'],
      },
      {
        day: '下午',
        items: ['景山公园', '什刹海散步'],
      },
      {
        day: '晚上',
        items: ['前门大街', '品尝北京烤鸭'],
      },
    ],
    suggestion: '故宫和热门餐厅建议提前预约，全天步行较多，注意穿舒适鞋。',
  },
  {
    id: 2,
    title: '北京三日初体验',
    days: 3,
    theme: '经典综合',
    suitableFor: '第一次深度游北京的游客',
    schedule: [
      {
        day: '第 1 天',
        items: ['天安门广场', '故宫', '景山公园'],
      },
      {
        day: '第 2 天',
        items: ['颐和园', '圆明园', '五道口或中关村晚餐'],
      },
      {
        day: '第 3 天',
        items: ['八达岭长城', '奥林匹克公园夜景'],
      },
    ],
    suggestion: '长城行程距离较远，建议单独安排一天，避免和市区景点排得过满。',
  },
  {
    id: 3,
    title: '亲子文化游',
    days: 2,
    theme: '亲子休闲',
    suitableFor: '带孩子出行的家庭',
    schedule: [
      {
        day: '第 1 天',
        items: ['北京动物园', '北京天文馆', '西直门周边晚餐'],
      },
      {
        day: '第 2 天',
        items: ['中国科技馆', '奥林匹克森林公园'],
      },
    ],
    suggestion: '亲子行程建议减少赶路，保留午休时间，并提前确认场馆开放时间。',
  },
  {
    id: 4,
    title: '胡同美食漫步',
    days: 1,
    theme: '街区美食',
    suitableFor: '喜欢城市漫步和本地小吃的游客',
    schedule: [
      {
        day: '上午',
        items: ['雍和宫', '国子监街'],
      },
      {
        day: '下午',
        items: ['南锣鼓巷', '什刹海'],
      },
      {
        day: '晚上',
        items: ['鼓楼周边小吃', '胡同夜景散步'],
      },
    ],
    suggestion: '热门街区人流较多，适合错峰游览，餐饮选择可提前收藏备选店。',
  },
]

export const foods = [
  {
    id: 1,
    name: '北京烤鸭',
    description: '北京代表性美食，外皮酥脆，常搭配荷叶饼、葱丝和甜面酱。',
    area: '前门、王府井、和平门',
    priceRange: '150-300 元/人',
    reason: '适合作为北京旅行的正式餐体验。',
  },
  {
    id: 2,
    name: '炸酱面',
    description: '北京家常面食，酱香浓郁，配菜丰富，口味接受度高。',
    area: '东城、西城胡同周边',
    priceRange: '25-50 元/人',
    reason: '价格亲民，适合作为午餐或简餐。',
  },
  {
    id: 3,
    name: '豆汁儿',
    description: '老北京传统小吃，味道独特，适合愿意尝试本地风味的游客。',
    area: '前门、护国寺小吃街',
    priceRange: '10-25 元/人',
    reason: '地域特色强，但建议先少量尝试。',
  },
  {
    id: 4,
    name: '卤煮火烧',
    description: '以火烧、豆腐、内脏和老汤组成，口味浓郁厚重。',
    area: '南城、前门周边',
    priceRange: '35-60 元/人',
    reason: '适合喜欢传统市井风味的游客。',
  },
  {
    id: 5,
    name: '涮羊肉',
    description: '铜锅清汤涮肉，搭配麻酱蘸料，是秋冬季节热门选择。',
    area: '东来顺、牛街、鼓楼周边',
    priceRange: '100-180 元/人',
    reason: '适合多人聚餐，氛围感强。',
  },
  {
    id: 6,
    name: '驴打滚',
    description: '糯米、豆沙和黄豆粉制成的传统甜点，口感软糯。',
    area: '护国寺、稻香村门店',
    priceRange: '10-30 元/人',
    reason: '适合作为小吃或伴手礼选择。',
  },
]

export const tips = [
  {
    id: 1,
    title: '最佳旅行季节',
    items: ['春季和秋季气候较舒适，适合城市漫步。', '暑期和节假日游客较多，热门景点建议提前预约。'],
  },
  {
    id: 2,
    title: '市内交通',
    items: ['北京地铁覆盖范围广，适合连接主要景区。', '早晚高峰道路拥堵明显，跨城移动优先选择地铁。'],
  },
  {
    id: 3,
    title: '门票预约',
    items: ['故宫、国家博物馆等热门场馆通常需要提前预约。', '出发前确认开放时间、闭馆日和实名预约要求。'],
  },
  {
    id: 4,
    title: '穿衣与出行',
    items: ['北京昼夜温差在春秋季较明显，建议准备外套。', '市区景点步行较多，建议穿舒适鞋并携带饮用水。'],
  },
]

export const travelData = {
  attractions,
  itineraries,
  foods,
  tips,
}
