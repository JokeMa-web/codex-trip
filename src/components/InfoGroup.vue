<script setup>
defineProps({
  group: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="info-group">
    <h3>{{ group.title }}</h3>
    <ul>
      <li v-for="item in group.items" :key="item">{{ item }}</li>
    </ul>
  </article>
</template>

<style scoped>
.info-group {
  padding: 24px;
  border: 1px solid rgba(12, 143, 163, 0.1);
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 14px 36px rgba(28, 74, 91, 0.08);
}

h3 {
  margin: 0 0 14px;
  color: #142034;
  font-size: 21px;
}

ul {
  margin: 0;
  padding-left: 20px;
  color: #586578;
  line-height: 1.85;
}
</style>
