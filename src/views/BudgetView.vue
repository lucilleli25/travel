<template>
  <div class="budget">
    <!-- Expense Cards -->
    <div class="expense-grid">
      <div
        v-for="(item, idx) in budgetItems"
        :key="idx"
        class="expense-card glass-card slide-up"
        :style="{ animationDelay: idx * 0.08 + 's' }"
      >
        <div class="expense-icon">{{ item.emoji }}</div>
        <div class="expense-name">{{ item.name }}</div>
        <div class="expense-cost">¥{{ item.cost.toLocaleString() }}</div>
        <div class="expense-desc">{{ item.desc }}</div>
      </div>
    </div>

    <!-- Grand Total -->
    <div class="total-card slide-up" style="animation-delay: 0.35s">
      <div class="total-label">
        <h3>Grand Total</h3>
        <p>For 4 people (excl. meals)</p>
      </div>
      <div class="total-amount">
        <div class="total-number">~¥11,980</div>
        <div class="total-per-pax">≈ <strong>¥2,995</strong> per pax</div>
      </div>
    </div>

    <!-- VIP Perks -->
    <div class="perk-card glass-card slide-up" style="animation-delay: 0.45s">
      <div class="perk-header">
        <span class="perk-emoji">✨</span>
        <span class="perk-title">Salomon VIP Perks</span>
      </div>
      <p class="perk-text">
        Your hotel package is amazing! You get <strong>8:00 AM VIP mountain access</strong> to ski the fresh powder before the crowds. Even better, book your <strong>Free NIO Airport Transfer</strong> a day in advance — a luxury car will pick you up at HKG airport when you return!
      </p>
    </div>

    <!-- Warning -->
    <div class="warning-card slide-up" style="animation-delay: 0.55s">
      <div class="warning-header">
        <span class="warning-emoji">⚠️</span>
        <span class="warning-title">Early Return Flight</span>
      </div>
      <p class="warning-text">
        Your return flight departs at <strong>12:55 PM</strong> from CGQ. You need to check out of the downtown Jilin hotel and take a pre-booked MPV to Longjia Airport (~1h 15min drive, ~¥150-250). Leave by <strong>~9:30 AM</strong> to be safe.
      </p>
    </div>
  </div>
</template>

<script setup>
const budgetItems = [
  { emoji: '✈️', name: 'Flights (20kg Bag)', cost: 5880, desc: '~¥1470/pax round trip (4 pax)' },
  { emoji: '🏨', name: 'Accommodation', cost: 3400, desc: 'Salomon (¥2598) + City/SZ estimates' },
  { emoji: '⛷️', name: 'Skiing Expenses', cost: 2000, desc: 'Passes included! Just gear & coaches' },
  { emoji: '🚗', name: 'Transportation', cost: 700, desc: 'MPV & Jilin local transit' },
]
</script>

<style scoped>
.budget {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.expense-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.expense-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  opacity: 0;
  animation-fill-mode: forwards;
}

.expense-icon {
  font-size: 28px;
  margin-bottom: 4px;
}

.expense-name {
  font-size: 13px;
  font-weight: 700;
  color: #e2e8f0;
  line-height: 1.3;
}

.expense-cost {
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(135deg, #c4b5fd, #818cf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 4px 0;
}

.expense-desc {
  font-size: 11px;
  color: #94a3b8;
  line-height: 1.4;
}

/* Total */
.total-card {
  padding: 20px;
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(52, 211, 153, 0.08));
  border: 1px solid rgba(16, 185, 129, 0.2);
  display: flex;
  flex-direction: column;
  gap: 12px;
  opacity: 0;
  animation-fill-mode: forwards;
}

.total-label h3 {
  font-size: 16px;
  font-weight: 700;
  color: #6ee7b7;
}

.total-label p {
  font-size: 12px;
  color: #34d399;
  margin: 2px 0 0;
}

.total-amount {
  text-align: right;
}

.total-number {
  font-size: 36px;
  font-weight: 800;
  color: #6ee7b7;
  letter-spacing: -0.03em;
}

.total-per-pax {
  font-size: 13px;
  color: #34d399;
}

/* Perk Card */
.perk-card {
  padding: 20px;
  border: 1px solid rgba(16, 185, 129, 0.15) !important;
  opacity: 0;
  animation-fill-mode: forwards;
}

.perk-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.perk-emoji {
  font-size: 20px;
}

.perk-title {
  font-size: 14px;
  font-weight: 700;
  color: #6ee7b7;
}

.perk-text {
  font-size: 13px;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0;
}

.perk-text strong {
  color: #6ee7b7;
}

/* Warning Card */
.warning-card {
  padding: 20px;
  border-radius: 24px;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.15);
  opacity: 0;
  animation-fill-mode: forwards;
}

.warning-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.warning-emoji {
  font-size: 20px;
}

.warning-title {
  font-size: 14px;
  font-weight: 700;
  color: #fca5a5;
}

.warning-text {
  font-size: 13px;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0;
}

.warning-text strong {
  color: #fca5a5;
}
</style>
