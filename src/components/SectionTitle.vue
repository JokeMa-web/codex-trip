<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="section-title">
    <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
    <h2>{{ title }}</h2>
    <p v-if="description">{{ description }}</p>
  </section>
</template>

<style scoped>
.section-title {
  margin: 44px 0 24px;
}

.eyebrow {
  color: #0a8ca1;
  font-size: 14px;
  font-weight: 800;
}

h2 {
  margin: 8px 0 10px;
  color: #142034;
  font-size: 32px;
  line-height: 1.2;
}

p {
  max-width: 720px;
  margin: 0;
  color: #657287;
  font-size: 16px;
  line-height: 1.8;
}

@media (max-width: 620px) {
  .section-title {
    margin: 32px 0 18px;
  }

  h2 {
    font-size: 25px;
  }
}
</style>
