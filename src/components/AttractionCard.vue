<script setup>
const props = defineProps({
  attraction: {
    type: Object,
    required: true,
  },
})

const coverIcons = {
  历史文化: '宫',
  城市地标: '京',
  自然风光: '山',
  胡同街区: '巷',
  亲子休闲: '乐',
}

const coverText = coverIcons[props.attraction.category] || '游'
</script>

<template>
  <article class="travel-card attraction-card">
    <div class="cover">
      <span>{{ coverText }}</span>
    </div>

    <div class="card-body">
      <div class="tag-row">
        <span class="info-tag">{{ attraction.category }}</span>
        <span class="score-tag">评分 {{ attraction.rating }}</span>
      </div>

      <h3>{{ attraction.name }}</h3>
      <p>{{ attraction.description }}</p>

      <div class="meta-tags">
        <span>{{ attraction.area }}</span>
        <span>{{ attraction.duration }}</span>
        <span>{{ attraction.ticket }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.travel-card {
  min-height: 100%;
  overflow: hidden;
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

.cover {
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 72% 22%, rgba(255, 255, 255, 0.5), transparent 24%),
    linear-gradient(135deg, #0c8fa3, #70c8bd);
}

.cover span {
  width: 62px;
  height: 62px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-size: 30px;
  font-weight: 900;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.32);
}

.card-body {
  padding: 20px;
}

.tag-row,
.meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.score-tag,
.meta-tags span {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
}

.score-tag {
  background: #fff4dc;
  color: #a86600;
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

.meta-tags span {
  background: #f2f7f8;
  color: #405065;
}
</style>
