<template>
  <div class="itinerary">
    <!-- Day selector -->
    <div class="day-tabs">
      <button
        v-for="d in days"
        :key="d.day"
        :class="['day-tab', { active: activeDay === d.day }]"
        @click="activeDay = d.day"
      >
        <span class="day-tab-emoji">{{ d.emoji }}</span>
        <span class="day-tab-label">Day {{ d.day }}</span>
        <span class="day-tab-date">{{ d.shortDate }}</span>
      </button>
    </div>

    <!-- Active day content -->
    <Transition name="fade" mode="out-in">
      <div :key="activeDay" class="day-content">
        <h3 class="day-title slide-up">
          {{ currentDay.emoji }} {{ currentDay.title }}
          <span class="day-full-date">{{ currentDay.date }}</span>
        </h3>

        <!-- Timeline -->
        <div class="timeline">
          <div
            v-for="(event) in filteredEvents"
            :key="event.id"
            class="timeline-item slide-up"
          >
            <div class="timeline-time">{{ event.time }}</div>
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
              <div class="timeline-top">
                <div class="timeline-event">{{ event.event }}</div>
                <button class="delete-btn-tiny" @click="removeEvent(event.id)">✕</button>
              </div>
              <div v-if="event.note" class="timeline-note">{{ event.note }}</div>
            </div>
          </div>
        </div>

        <!-- Add event -->
        <div class="add-event slide-up" style="animation-delay: 0.1s">
          <h4 class="add-title">✏️ Add Event</h4>
          <div class="add-form glass-card">
            <div class="add-row">
              <input v-model="newTime" type="time" class="form-input time-input" />
              <input v-model="newEvent" type="text" class="form-input flex-1" placeholder="What's happening?" />
            </div>
            <input v-model="newNote" type="text" class="form-input" placeholder="Notes (optional)" />
            <button class="add-btn" @click="addEvent" :disabled="!newTime || !newEvent">Add to Day {{ activeDay }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { db } from '../firebase'
import { collection, onSnapshot, addDoc, deleteDoc, doc, query, orderBy, where } from 'firebase/firestore'

const days = [
  { day: 1, emoji: '🛬', title: 'Shenzhen Transit', date: 'March 13 (Fri)', shortDate: 'Mar 13' },
  { day: 2, emoji: '✈️', title: 'Flight & Resort Check-in', date: 'March 14 (Sat)', shortDate: 'Mar 14' },
  { day: 3, emoji: '🎿', title: 'VIP Skiing & City Transfer', date: 'March 15 (Sun)', shortDate: 'Mar 15' },
  { day: 4, emoji: '🏠', title: 'Early Departure & VIP Ride Home', date: 'March 16 (Mon)', shortDate: 'Mar 16' }
]

const activeDay = ref(1)
const allEvents = ref([])

onMounted(() => {
  const qEvents = query(collection(db, 'itinerary'), orderBy('time', 'asc'))
  onSnapshot(qEvents, (snapshot) => {
    allEvents.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

const currentDay = computed(() => days.find(d => d.day === activeDay.value))
const filteredEvents = computed(() => allEvents.value.filter(e => e.day === activeDay.value))

const newTime = ref('')
const newEvent = ref('')
const newNote = ref('')

async function addEvent() {
  if (!newTime.value || !newEvent.value) return
  await addDoc(collection(db, 'itinerary'), {
    day: activeDay.value,
    time: newTime.value,
    event: newEvent.value,
    note: newNote.value
  })
  newTime.value = ''; newEvent.value = ''; newNote.value = ''
}

async function removeEvent(id) {
  if (confirm('Remove this item?')) {
    await deleteDoc(doc(db, 'itinerary', id))
  }
}
</script>

<style scoped>
/* styles remain mostly same as previous ItineraryView.vue */
.itinerary { display: flex; flex-direction: column; gap: 16px; }
.day-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
.day-tab { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 10px 16px; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.06); background: rgba(255, 255, 255, 0.03); color: var(--text-dim); flex-shrink: 0; }
.day-tab.active { background: linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(236, 72, 153, 0.15)); border-color: rgba(99, 102, 241, 0.3); color: #fff; }
.timeline { display: flex; flex-direction: column; position: relative; }
.timeline-item { display: flex; align-items: flex-start; gap: 12px; position: relative; padding-bottom: 12px; }
.timeline-time { width: 48px; font-size: 13px; font-weight: 700; color: #818cf8; text-align: right; padding-top: 12px; }
.timeline-dot { width: 10px; height: 10px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); margin-top: 16px; position: relative; z-index: 1; }
.timeline-dot::after { content: ''; position: absolute; left: 4px; top: 12px; width: 2px; height: 100px; background: rgba(255, 255, 255, 0.06); z-index: -1; }
.timeline-content { flex: 1; padding: 12px 14px; position: relative; }
.timeline-top { display: flex; justify-content: space-between; }
.timeline-event { font-size: 13px; font-weight: 700; color: #e2e8f0; }
.delete-btn-tiny { background: transparent; border: none; color: #475569; font-size: 12px; padding: 0 0 0 8px; }
.timeline-note { font-size: 11px; color: #64748b; margin-top: 2px; }
.add-form { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.add-row { display: flex; gap: 8px; }
.form-input { background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 10px 12px; color: #fff; font-size: 13px; width: 100%; }
.time-input { width: 100px; }
.add-btn { padding: 12px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); color: #fff; font-weight: 700; }
</style>
