<template>
  <div class="app-shell">
    <!-- Hero Header -->
    <header class="hero">
      <div class="hero-bg">
        <div class="hero-snowflake">❄️</div>
        <div class="hero-snowflake two">⛷️</div>
      </div>
      <div class="hero-content">
        <h1 class="hero-title">⛷️ Songhuahu Ski Trip</h1>
        <div class="hero-chips">
          <span class="chip">
            <span class="chip-icon">📅</span>
            Mar 13–16 / 4D3N
          </span>
          <span class="chip">
            <span class="chip-icon">👯‍♀️</span>
            Lucy, Joyce, Jasmine, Kristy
          </span>
          <span class="chip accent">
            <span class="chip-icon">✅</span>
            Zhanyun SALOMON
          </span>
        </div>
      </div>
    </header>

    <!-- Tab Content -->
    <main class="tab-content">
      <Transition name="fade" mode="out-in">
        <HomeView v-if="activeTab === 'home'" key="home" @change-tab="activeTab = $event" />
        <ItineraryView v-else-if="activeTab === 'itinerary'" key="itinerary" />
        <SplitView v-else-if="activeTab === 'split'" key="split" />
        <BudgetView v-else-if="activeTab === 'budget'" key="budget" />
        <HotelView v-else-if="activeTab === 'hotel'" key="hotel" @change-tab="activeTab = $event" />
      </Transition>
    </main>

    <!-- Bottom Tab Bar -->
    <nav class="bottom-nav">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="['nav-btn', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        <span class="nav-icon">{{ tab.icon }}</span>
        <span class="nav-label">{{ tab.label }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import HomeView from './views/HomeView.vue'
import ItineraryView from './views/ItineraryView.vue'
import SplitView from './views/SplitView.vue'
import BudgetView from './views/BudgetView.vue'
import HotelView from './views/HotelView.vue'

const activeTab = ref('home')

const tabs = [
  { id: 'home', icon: '🏠', label: 'Home' },
  { id: 'itinerary', icon: '🗓️', label: 'Itinerary' },
  { id: 'split', icon: '💸', label: 'Split $$' },
  { id: 'budget', icon: '💰', label: 'Budget' },
]
</script>

<style scoped>
.app-shell {
  width: 100%;
  min-height: 100vh;
}

/* HERO */
.hero {
  position: relative;
  overflow: hidden;
  padding: 40px 20px 24px;
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4f46e5 100%);
}

.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hero-snowflake {
  position: absolute;
  font-size: 80px;
  opacity: 0.08;
  animation: float 6s ease-in-out infinite;
  top: 10px;
  right: -10px;
}

.hero-snowflake.two {
  font-size: 60px;
  top: auto;
  bottom: -5px;
  right: auto;
  left: 10px;
  animation-delay: -3s;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(8deg); }
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-title {
  font-size: 26px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 12px;
  letter-spacing: -0.03em;
}

.hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.chip.accent {
  background: rgba(16, 185, 129, 0.25);
  border-color: rgba(16, 185, 129, 0.3);
  color: #6ee7b7;
}

.chip-icon {
  font-size: 13px;
}

/* TAB CONTENT */
.tab-content {
  padding: 20px 16px 20px;
}

/* BOTTOM NAV */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  display: flex;
  justify-content: space-around;
  padding: 10px 12px 28px;
  background: rgba(10, 10, 15, 0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 100;
}

.nav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 6px 14px;
  border: none;
  border-radius: 14px;
  background: transparent;
  color: var(--text-dim);
  font-family: 'Outfit', sans-serif;
  font-size: 10px;
  font-weight: 600;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-btn.active {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(236, 72, 153, 0.15));
  color: #fff;
  transform: scale(1.05);
}

.nav-icon {
  font-size: 20px;
  line-height: 1;
}

.nav-label {
  letter-spacing: 0.03em;
}
</style>
