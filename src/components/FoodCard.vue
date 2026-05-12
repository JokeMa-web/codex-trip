<script setup>
defineProps({
  food: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="travel-card food-card">
    <div class="tag-row">
      <span class="info-tag">{{ food.priceRange }}</span>
      <span class="area-tag">{{ food.area }}</span>
    </div>

    <h3>{{ food.name }}</h3>
    <p>{{ food.description }}</p>

    <div class="reason">
      <span>推荐理由</span>
      <strong>{{ food.reason }}</strong>
    </div>
  </article>
</template>

<style scoped>
.travel-card {
  min-height: 100%;
  padding: 22px;
  border: 1px solid rgba(12, 143, 163, 0.1);
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 14px 36px rgba(28, 74, 91, 0.08);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.travel-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 22px 52px rgba(28, 74, 91, 0.14);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.area-tag {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 10px;
  border-radius: 999px;
  background: #f1f6f7;
  color: #405065;
  font-size: 13px;
  font-weight: 700;
}

h3 {
  margin: 18px 0 10px;
  color: #142034;
  font-size: 22px;
}

p {
  min-height: 84px;
  margin: 0 0 18px;
  color: #5d697b;
  line-height: 1.75;
}

.reason {
  padding: 14px;
  border-radius: 14px;
  background: #f0f8f7;
}

.reason span {
  display: block;
  margin-bottom: 6px;
  color: #0b7686;
  font-size: 13px;
  font-weight: 800;
}

.reason strong {
  color: #24606b;
  font-weight: 700;
  line-height: 1.65;
}
</style>
