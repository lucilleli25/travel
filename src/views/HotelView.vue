<template>
  <div class="hotel">
    <div class="hotel-hero slide-up">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h2 class="hotel-title">Zhanyun SALOMON Hotel</h2>
        <div class="hotel-stars">⭐⭐⭐⭐⭐</div>
        <p class="hotel-location">📍 Vanke Songhuahu Resort</p>
      </div>
    </div>

    <!-- Overview -->
    <div class="section slide-up" style="animation-delay: 0.1s">
      <h3 class="section-title">✨ Exclusive Perks</h3>
      <div class="perk-grid">
        <div class="perk-card glass-card">
          <span class="perk-icon">🏂</span>
          <div class="perk-name">Early Bird Access</div>
          <div class="perk-desc">8:00 AM VIP entry to fresh powder snow.</div>
        </div>
        <div class="perk-card glass-card">
          <span class="perk-icon">🎟️</span>
          <div class="perk-name">4 Ski Passes</div>
          <div class="perk-desc">Included in our package (2-day access).</div>
        </div>
        <div class="perk-card glass-card">
          <span class="perk-icon">💆</span>
          <div class="perk-name">SPA Vouchers</div>
          <div class="perk-desc">2x ¥50 coupons for resort relaxation.</div>
        </div>
        <div class="perk-card glass-card">
          <span class="perk-icon">🚗</span>
          <div class="perk-name">NIO Transfer</div>
          <div class="perk-desc">Free luxury ride from SZX airport to home.</div>
        </div>
      </div>
    </div>

    <!-- Details -->
    <div class="section slide-up" style="animation-delay: 0.2s">
      <h3 class="section-title">🏨 Stay Details</h3>
      <div class="detail-card glass-card">
        <div class="detail-row">
          <span class="label">Check-in</span>
          <span class="value">March 14 (Sat)</span>
        </div>
        <div class="detail-row">
          <span class="label">Check-out</span>
          <span class="value">March 15 (Sun)</span>
        </div>
        <div class="detail-row">
          <span class="label">Room Type</span>
          <span class="value">Salomon Experience Room</span>
        </div>
        <div class="detail-row">
          <span class="label">Package Price</span>
          <span class="value highlight">¥2,598 total</span>
        </div>
      </div>
    </div>

    <!-- Gallery Placeholder -->
    <div class="section slide-up" style="animation-delay: 0.3s">
      <h3 class="section-title">📸 Resort Life</h3>
      <div class="gallery-scroll">
        <div class="gallery-item glass-card">
          <span class="gallery-emoji">🏘️</span>
          <span>European Town</span>
        </div>
        <div class="gallery-item glass-card">
          <span class="gallery-emoji">⛷️</span>
          <span>Salomon Gear</span>
        </div>
        <div class="gallery-item glass-card">
          <span class="gallery-emoji">🥘</span>
          <span>Ula Hot Pot</span>
        </div>
      </div>
    </div>

    <button class="back-link" @click="router.push('/')">← Back to Home</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style scoped>
.hotel {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 40px;
}

.hotel-hero {
  height: 200px;
  border-radius: 24px;
  background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1551882547-ff43c63faf76?auto=format&fit=crop&q=80&w=800');
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 24px;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hotel-title {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 4px;
}

.hotel-stars {
  font-size: 14px;
  margin-bottom: 8px;
}

.hotel-location {
  font-size: 13px;
  color: rgba(255,255,255,0.8);
  font-weight: 600;
}

.section-title {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 12px;
}

.perk-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.perk-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.perk-icon {
  font-size: 24px;
}

.perk-name {
  font-size: 13px;
  font-weight: 800;
  color: #fff;
}

.perk-desc {
  font-size: 11px;
  line-height: 1.4;
  color: #94a3b8;
}

.detail-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  font-size: 12px;
  color: #64748b;
  font-weight: 600;
}

.value {
  font-size: 13px;
  color: #e2e8f0;
  font-weight: 700;
}

.value.highlight {
  color: #818cf8;
}

.gallery-scroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.gallery-item {
  width: 140px;
  height: 100px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  color: #94a3b8;
}

.gallery-emoji {
  font-size: 28px;
}

.back-link {
  margin-top: 10px;
  background: transparent;
  border: none;
  color: #818cf8;
  font-size: 14px;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
  align-self: flex-start;
  padding: 0;
}
</style>
