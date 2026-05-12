<script setup>
import ItineraryCard from '../components/ItineraryCard.vue'
import SectionTitle from '../components/SectionTitle.vue'
import { itineraries } from '../mock/travelData'
</script>

<template>
  <SectionTitle
    eyebrow="行程规划"
    title="行程推荐"
    description="覆盖经典初游、亲子休闲和胡同漫步等主题，帮助你快速组合每日安排。"
  />

  <section class="card-grid itinerary-grid">
    <ItineraryCard
      v-for="itinerary in itineraries"
      :key="itinerary.id"
      :itinerary="itinerary"
    />
  </section>
</template>

<style scoped>
.itinerary-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 720px) {
  .itinerary-grid {
    grid-template-columns: 1fr;
  }
}
</style>
