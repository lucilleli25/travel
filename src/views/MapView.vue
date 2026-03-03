<template>
  <div class="map-view">
    <!-- Route Map -->
    <div class="route-map glass-card slide-up">
      <h3 class="map-title">🗺️ Route Overview / 路線概覽</h3>

      <div class="route-visual">
        <!-- Node 1: Airport -->
        <div class="route-node">
          <div class="node-circle airport">✈️</div>
          <div class="node-info">
            <div class="node-name">Longjia Airport (CGQ)</div>
            <div class="node-name-zh">長春龍嘉機場</div>
          </div>
        </div>

        <!-- Connector 1 -->
        <div class="route-connector">
          <div class="connector-line"></div>
          <div class="connector-badge">
            <span>🚄</span> 30 mins HSR
          </div>
        </div>

        <!-- Node 2: Jilin City -->
        <div class="route-node">
          <div class="node-circle city">🏙️</div>
          <div class="node-info">
            <div class="node-name">Downtown Jilin</div>
            <div class="node-name-zh">吉林市區 (火車站)</div>
          </div>
        </div>

        <!-- Connector 2 -->
        <div class="route-connector">
          <div class="connector-line"></div>
          <div class="connector-badge">
            <span>🚗</span> 40 mins Taxi
          </div>
        </div>

        <!-- Node 3: Resort -->
        <div class="route-node">
          <div class="node-circle resort">⛷️</div>
          <div class="node-info">
            <div class="node-name">Vanke Resort (Zhanyun SALOMON)</div>
            <div class="node-name-zh">萬科松花湖度假區</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Transit Cards -->
    <h3 class="logistics-title slide-up" style="animation-delay: 0.15s">🚦 Logistics / 交通指南</h3>

    <div class="transit-card glass-card slide-up" style="animation-delay: 0.2s">
      <div class="transit-header">
        <div class="transit-icon arrival">🚄</div>
        <div>
          <div class="transit-name">Airport → Resort (Arrival)</div>
          <div class="transit-name-zh">機場 → 度假區（到達）</div>
        </div>
      </div>
      <p class="transit-desc">
        Your flight lands at 11:05. Take the High-Speed Rail from the airport to Jilin Station (30 mins), followed by a 40-min taxi to the resort.
      </p>
      <p class="transit-desc zh">
        航班11:05抵達，時間充裕。直接在機場無縫換乘高鐵到達吉林站（30分鐘），隨後打車前往度假區（40分鐘）。
      </p>
    </div>

    <div class="transit-card glass-card slide-up" style="animation-delay: 0.3s">
      <div class="transit-header">
        <div class="transit-icon return">🚐</div>
        <div>
          <div class="transit-name">Downtown → Airport (Early Return)</div>
          <div class="transit-name-zh">市區 → 機場（清晨返程）</div>
        </div>
      </div>
      <p class="transit-desc">
        For your 08:00 AM return flight, HSR is unavailable. You need a direct taxi/MPV ride from downtown Jilin to Longjia Airport, leaving around 5:00 AM.
      </p>
      <p class="transit-desc zh">
        針對早上08:00的返程航班，高鐵尚未開通。您需要預約專車從吉林市區酒店直達龍嘉機場，建議凌晨5:00出發。
      </p>
    </div>
  </div>
</template>

<style scoped>
.map-view {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.map-title {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 20px;
}

/* Route Visual */
.route-visual {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 8px 0;
}

.route-node {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 4px 0;
}

.node-circle {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  flex-shrink: 0;
}

.node-circle.airport {
  background: rgba(99, 102, 241, 0.15);
  border: 2px solid rgba(99, 102, 241, 0.3);
}

.node-circle.city {
  background: rgba(236, 72, 153, 0.12);
  border: 2px solid rgba(236, 72, 153, 0.25);
}

.node-circle.resort {
  background: rgba(56, 189, 248, 0.12);
  border: 2px solid rgba(56, 189, 248, 0.25);
}

.node-name {
  font-size: 14px;
  font-weight: 700;
  color: #e2e8f0;
}

.node-name-zh {
  font-size: 12px;
  color: #64748b;
}

/* Connector */
.route-connector {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 2px 0 2px 24px;
}

.connector-line {
  width: 3px;
  height: 32px;
  background: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.12) 0px,
    rgba(255, 255, 255, 0.12) 4px,
    transparent 4px,
    transparent 8px
  );
  border-radius: 2px;
}

.connector-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-dim);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Logistics */
.logistics-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--text-main);
  margin: 4px 0 0;
  opacity: 0;
  animation-fill-mode: forwards;
}

.transit-card {
  padding: 20px;
  opacity: 0;
  animation-fill-mode: forwards;
}

.transit-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.transit-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.transit-icon.arrival {
  background: rgba(99, 102, 241, 0.15);
}

.transit-icon.return {
  background: rgba(56, 189, 248, 0.15);
}

.transit-name {
  font-size: 14px;
  font-weight: 700;
  color: #e2e8f0;
}

.transit-name-zh {
  font-size: 11px;
  color: #64748b;
}

.transit-desc {
  font-size: 13px;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0 0 6px;
}

.transit-desc.zh {
  color: #64748b;
  font-size: 12px;
}

.route-map {
  padding: 20px;
  opacity: 0;
  animation: slideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}
</style>
