<script setup>
defineProps({
  itinerary: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="travel-card itinerary-card">
    <div class="tag-row">
      <span class="info-tag">{{ itinerary.theme }}</span>
      <span class="days-tag">{{ itinerary.days }} 天</span>
      <span class="people-tag">{{ itinerary.suitableFor }}</span>
    </div>

    <h3>{{ itinerary.title }}</h3>

    <div class="schedule">
      <div v-for="part in itinerary.schedule" :key="part.day" class="schedule-part">
        <strong>{{ part.day }}</strong>
        <ul>
          <li v-for="item in part.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>

    <p class="suggestion">{{ itinerary.suggestion }}</p>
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
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.days-tag,
.people-tag {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
}

.days-tag {
  background: #fff4dc;
  color: #a86600;
}

.people-tag {
  background: #f1f6f7;
  color: #405065;
}

h3 {
  margin: 18px 0 16px;
  color: #142034;
  font-size: 22px;
}

.schedule {
  display: grid;
  gap: 12px;
  margin: 18px 0;
}

.schedule-part {
  padding: 14px;
  border-radius: 14px;
  background: #f5fafb;
}

.schedule-part strong {
  color: #0b7686;
}

ul {
  margin: 8px 0 0;
  padding-left: 18px;
  color: #26354a;
  line-height: 1.7;
}

.suggestion {
  margin: 0;
  padding-top: 14px;
  border-top: 1px solid #edf3f5;
  color: #5d697b;
  line-height: 1.7;
}
</style>
