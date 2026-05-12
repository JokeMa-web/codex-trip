<script setup>
import FoodCard from '../components/FoodCard.vue'
import SectionTitle from '../components/SectionTitle.vue'
import { foods } from '../mock/travelData'
</script>

<template>
  <SectionTitle
    eyebrow="美食指南"
    title="美食推荐"
    description="从正式餐到传统小吃，快速了解北京特色风味和适合体验的区域。"
  />

  <section class="card-grid">
    <FoodCard v-for="food in foods" :key="food.id" :food="food" />
  </section>
</template>
