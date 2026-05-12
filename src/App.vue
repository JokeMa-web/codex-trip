<script setup>
import { computed, ref } from 'vue'
import TopNav from './components/TopNav.vue'
import FooterBar from './components/FooterBar.vue'
import HomeView from './views/HomeView.vue'
import AttractionsView from './views/AttractionsView.vue'
import ItineraryView from './views/ItineraryView.vue'
import FoodView from './views/FoodView.vue'
import InfoView from './views/InfoView.vue'

const modules = [
  { key: 'home', label: '首页', component: HomeView },
  { key: 'attractions', label: '景点列表', component: AttractionsView },
  { key: 'itinerary', label: '行程推荐', component: ItineraryView },
  { key: 'food', label: '美食推荐', component: FoodView },
  { key: 'info', label: '实用信息', component: InfoView },
]

const activeModule = ref('home')

const activeComponent = computed(() => {
  return modules.find((item) => item.key === activeModule.value)?.component || HomeView
})
</script>

<template>
  <div class="app-shell">
    <TopNav
      :items="modules"
      :active-module="activeModule"
      @change="activeModule = $event"
    />

    <main class="main-content">
      <component :is="activeComponent" @navigate="activeModule = $event" />
    </main>

    <FooterBar />
  </div>
</template>
