<script setup>
import SectionTitle from '../components/SectionTitle.vue'
import AttractionCard from '../components/AttractionCard.vue'
import ItineraryCard from '../components/ItineraryCard.vue'
import { attractions, itineraries } from '../mock/travelData'

defineEmits(['navigate'])

const stats = [
  { label: '推荐天数', value: '3-5 天', note: '适合首次到访' },
  { label: '热门景点', value: `${attractions.length}+`, note: '覆盖多种主题' },
  { label: '预算参考', value: '¥600+', note: '不含往返交通' },
  { label: '最佳季节', value: '春秋', note: '气候更舒适' },
]

const entries = [
  {
    key: 'attractions',
    title: '景点列表',
    text: '按历史文化、城市地标、自然风光等分类快速筛选。',
  },
  {
    key: 'itinerary',
    title: '行程推荐',
    text: '查看一日游、三日游、亲子游和胡同漫步路线。',
  },
  {
    key: 'food',
    title: '美食推荐',
    text: '整理烤鸭、炸酱面、涮羊肉等北京特色风味。',
  },
  {
    key: 'info',
    title: '实用信息',
    text: '了解交通、预约、季节和穿衣等出行提示。',
  },
]

const featuredAttractions = attractions.slice(0, 4)
const previewItineraries = itineraries.slice(0, 2)
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <span class="info-tag hero-tag">北京旅行攻略系统</span>
      <h1>把北京旅行规划得更清楚</h1>
      <p>
        汇总景点、行程、美食和实用提示，用一个清爽的网站系统帮助你快速完成北京出行规划。
      </p>
      <div class="hero-actions">
        <button type="button" @click="$emit('navigate', 'attractions')">查看景点</button>
        <button type="button" class="secondary" @click="$emit('navigate', 'itinerary')">
          浏览行程
        </button>
      </div>
    </div>

    <div class="hero-panel">
      <span>今日规划建议</span>
      <strong>故宫 + 景山 + 什刹海</strong>
      <p>适合第一次来北京的经典市区路线，交通衔接顺畅，拍照和文化体验兼顾。</p>
    </div>
  </section>

  <section class="stats-grid" aria-label="北京旅行亮点数据">
    <div v-for="item in stats" :key="item.label" class="stat-card">
      <span>{{ item.label }}</span>
      <strong>{{ item.value }}</strong>
      <small>{{ item.note }}</small>
    </div>
  </section>

  <SectionTitle
    eyebrow="快速入口"
    title="选择你要查看的攻略模块"
    description="从景点、行程、美食和实用信息开始，按自己的旅行节奏筛选内容。"
  />

  <section class="entry-grid">
    <button
      v-for="entry in entries"
      :key="entry.key"
      class="entry-card"
      type="button"
      @click="$emit('navigate', entry.key)"
    >
      <strong>{{ entry.title }}</strong>
      <span>{{ entry.text }}</span>
    </button>
  </section>

  <SectionTitle
    eyebrow="热门推荐"
    title="热门景点推荐"
    description="优先展示北京代表性景点，适合第一次规划路线时快速建立目的地清单。"
  />

  <section class="card-grid">
    <AttractionCard
      v-for="attraction in featuredAttractions"
      :key="attraction.id"
      :attraction="attraction"
    />
  </section>

  <SectionTitle
    eyebrow="行程预览"
    title="推荐行程预览"
    description="先查看核心路线，如果时间合适，可以进入行程推荐模块继续比较。"
  />

  <section class="itinerary-preview">
    <ItineraryCard
      v-for="itinerary in previewItineraries"
      :key="itinerary.id"
      :itinerary="itinerary"
    />
  </section>
</template>

<style scoped>
.hero {
  margin-top: 34px;
  min-height: 430px;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
  align-items: center;
  gap: 36px;
  border-radius: 28px;
  overflow: hidden;
  padding: 58px;
  background:
    radial-gradient(circle at 80% 18%, rgba(255, 255, 255, 0.34), transparent 26%),
    radial-gradient(circle at 66% 82%, rgba(255, 218, 137, 0.24), transparent 24%),
    linear-gradient(135deg, #07566b 0%, #0a8ea1 50%, #58c3b7 100%);
  box-shadow: 0 26px 70px rgba(11, 95, 113, 0.18);
}

.hero-copy {
  color: #ffffff;
}

.hero-tag {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

h1 {
  max-width: 720px;
  margin: 18px 0 16px;
  font-size: 58px;
  line-height: 1.08;
}

.hero-copy p {
  max-width: 720px;
  margin: 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: 18px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 14px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.hero-actions button {
  border: 0;
  border-radius: 999px;
  background: #ffffff;
  color: #087386;
  cursor: pointer;
  font-weight: 800;
  padding: 13px 22px;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.hero-actions button:hover {
  transform: translateY(-2px);
  background: #f2fbfc;
}

.hero-actions .secondary {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.35);
}

.hero-panel {
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  backdrop-filter: blur(12px);
}

.hero-panel span {
  display: block;
  margin-bottom: 12px;
  color: rgba(255, 255, 255, 0.78);
  font-weight: 700;
}

.hero-panel strong {
  display: block;
  margin-bottom: 14px;
  font-size: 26px;
  line-height: 1.35;
}

.hero-panel p {
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.8;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin-top: -36px;
  padding: 0 26px;
  position: relative;
  z-index: 1;
}

.stat-card,
.entry-card {
  border: 1px solid rgba(12, 143, 163, 0.1);
  background: #ffffff;
  box-shadow: 0 14px 36px rgba(28, 74, 91, 0.08);
}

.stat-card {
  min-height: 128px;
  padding: 22px;
  border-radius: 18px;
}

.stat-card span,
.stat-card small {
  color: #657287;
}

.stat-card strong {
  display: block;
  margin: 8px 0;
  color: #0b7183;
  font-size: 30px;
}

.entry-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.entry-card {
  min-height: 170px;
  padding: 24px;
  text-align: left;
  border-radius: 16px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.entry-card:hover {
  transform: translateY(-4px);
  border-color: rgba(12, 143, 163, 0.35);
  box-shadow: 0 20px 46px rgba(28, 74, 91, 0.13);
}

.entry-card strong {
  display: block;
  margin-bottom: 12px;
  color: #142034;
  font-size: 21px;
}

.entry-card span {
  color: #657287;
  line-height: 1.7;
}

.itinerary-preview {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

@media (max-width: 980px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 40px;
  }

  .stats-grid,
  .entry-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .hero {
    min-height: auto;
    padding: 30px 22px;
    border-radius: 18px;
  }

  h1 {
    font-size: 36px;
  }

  .stats-grid {
    margin-top: 18px;
    padding: 0;
  }

  .stats-grid,
  .entry-grid,
  .itinerary-preview {
    grid-template-columns: 1fr;
  }
}
</style>
