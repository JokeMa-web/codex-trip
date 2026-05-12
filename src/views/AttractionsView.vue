<script setup>
import { computed, ref } from 'vue'
import AttractionCard from '../components/AttractionCard.vue'
import SectionTitle from '../components/SectionTitle.vue'
import { attractions } from '../mock/travelData'

const categories = ['全部', '历史文化', '城市地标', '自然风光', '胡同街区', '亲子休闲']
const activeCategory = ref('全部')

const filteredAttractions = computed(() => {
  if (activeCategory.value === '全部') {
    return attractions
  }

  return attractions.filter((item) => item.category === activeCategory.value)
})
</script>

<template>
  <SectionTitle
    eyebrow="景点攻略"
    title="景点列表"
    description="按主题快速筛选北京经典景点，适合规划不同节奏的旅行路线。"
  />

  <div class="category-filter" aria-label="景点分类筛选">
    <button
      v-for="category in categories"
      :key="category"
      class="filter-button"
      :class="{ active: activeCategory === category }"
      type="button"
      @click="activeCategory = category"
    >
      {{ category }}
    </button>
  </div>

  <section class="card-grid">
    <AttractionCard
      v-for="attraction in filteredAttractions"
      :key="attraction.id"
      :attraction="attraction"
    />
  </section>
</template>

<style scoped>
.category-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 26px;
}

.filter-button {
  border: 1px solid rgba(12, 143, 163, 0.16);
  border-radius: 999px;
  background: #ffffff;
  color: #526070;
  cursor: pointer;
  font-weight: 800;
  padding: 10px 16px;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.filter-button:hover,
.filter-button.active {
  background: #0c8fa3;
  border-color: #0c8fa3;
  color: #ffffff;
  transform: translateY(-1px);
}
</style>
