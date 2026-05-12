<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
  activeModule: {
    type: String,
    required: true,
  },
})

defineEmits(['change'])
</script>

<template>
  <header class="top-nav">
    <div class="nav-inner">
      <button class="brand" type="button" @click="$emit('change', 'home')">
        北京旅行攻略
      </button>

      <nav class="nav-menu" aria-label="主导航">
        <button
          v-for="item in items"
          :key="item.key"
          class="nav-link"
          :class="{ active: activeModule === item.key }"
          type="button"
          @click="$emit('change', item.key)"
        >
          {{ item.label }}
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.top-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.92);
  border-bottom: 1px solid rgba(18, 107, 121, 0.1);
  backdrop-filter: blur(12px);
}

.nav-inner {
  width: min(1200px, calc(100% - 48px));
  min-height: 72px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.brand {
  border: 0;
  background: transparent;
  color: #0b5f71;
  font-size: 22px;
  font-weight: 900;
  cursor: pointer;
  white-space: nowrap;
}

.nav-menu {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.nav-link {
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #526070;
  cursor: pointer;
  font-weight: 800;
  padding: 10px 15px;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.nav-link:hover,
.nav-link.active {
  background: #0c8fa3;
  color: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 720px) {
  .nav-inner {
    width: min(100% - 24px, 1200px);
    min-height: auto;
    padding: 14px 0;
    align-items: flex-start;
    flex-direction: column;
  }

  .nav-menu {
    justify-content: flex-start;
  }

  .nav-link {
    padding: 8px 12px;
    font-size: 14px;
  }
}
</style>
