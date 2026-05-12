<script setup>
import InfoGroup from '../components/InfoGroup.vue'
import SectionTitle from '../components/SectionTitle.vue'
import { tips } from '../mock/travelData'
</script>

<template>
  <SectionTitle
    eyebrow="旅行提示"
    title="实用信息"
    description="整理预约、交通、季节和穿衣建议，减少出发前的信息搜集成本。"
  />

  <section class="info-grid">
    <InfoGroup v-for="group in tips" :key="group.id" :group="group" />
  </section>
</template>

<style scoped>
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

@media (max-width: 720px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
