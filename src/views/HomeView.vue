<template>
  <div class="home">
    <!-- Countdown -->
    <div class="countdown-card glass-card slide-up">
      <div class="countdown-emoji">🎿</div>
      <div class="countdown-number">{{ daysLeft }}</div>
      <div class="countdown-label">{{ daysLeft <= 0 ? "IT'S SKI TIME! 🎉" : 'days until departure' }}</div>
      <div class="countdown-date">Sat, March 14, 2026</div>
    </div>

    <!-- About Hotel Link -->
    <div class="section slide-up" style="animation-delay: 0.05s">
      <div class="hotel-link-card glass-card" @click="$emit('change-tab', 'hotel')">
        <div class="hotel-info">
          <span class="hotel-emoji">🏨</span>
          <div>
            <div class="hotel-name">Zhanyun SALOMON Hotel</div>
            <div class="hotel-desc">Learn about our stay & perks</div>
          </div>
        </div>
        <span class="hotel-arrow">→</span>
      </div>
    </div>

    <!-- To-Do List -->
    <div class="section slide-up" style="animation-delay: 0.1s">
      <div class="section-header">
        <h3 class="section-title">📋 To-Do List</h3>
        <button class="add-mini-btn" @click="showAddTodo = !showAddTodo">{{ showAddTodo ? 'Close' : '+ Add' }}</button>
      </div>

      <div v-if="showAddTodo" class="mini-form glass-card">
        <input v-model="newTodoText" type="text" class="mini-input" placeholder="Enter task..." @keyup.enter="addTodo" />
        <button class="mini-submit" @click="addTodo">Add</button>
      </div>

      <div class="todo-list">
        <div class="todo-item glass-card link-item">
          <div class="todo-content">
            <span class="todo-text">🎫 Buy Flight Tickets</span>
            <div class="flight-links">
              <a href="https://a.feizhu.com/0tW5cp" target="_blank" class="f-link">Departure Link</a>
              <a href="https://a.feizhu.com/0HcsoM" target="_blank" class="f-link">Return Link</a>
            </div>
          </div>
        </div>

        <div
          v-for="(todo) in todos"
          :key="todo.id"
          :class="['todo-item glass-card', { done: todo.done }]"
        >
          <input type="checkbox" :checked="todo.done" @change="toggleTodo(todo)" class="todo-check" />
          <div class="todo-content" @click="toggleTodo(todo)">
            <span class="todo-text">{{ todo.text }}</span>
            <span v-if="todo.deadline" class="todo-deadline">{{ todo.deadline }}</span>
          </div>
          <button class="delete-btn-mini" @click.stop="removeTodo(todo.id)">✕</button>
        </div>
      </div>
    </div>

    <!-- Packing List -->
    <div class="section slide-up" style="animation-delay: 0.15s">
      <div class="section-header">
        <h3 class="section-title">🎒 Packing List</h3>
        <button class="add-mini-btn" @click="showAddPacking = !showAddPacking">{{ showAddPacking ? 'Close' : '+ Add' }}</button>
      </div>

      <div v-if="showAddPacking" class="mini-form glass-card">
        <input v-model="newPackingText" type="text" class="mini-input" placeholder="Enter item..." @keyup.enter="addPacking" />
        <button class="mini-submit" @click="addPacking">Add</button>
      </div>

      <div class="todo-list">
        <div
          v-for="(item) in packingList"
          :key="item.id"
          :class="['todo-item glass-card', { done: item.done }]"
        >
          <input type="checkbox" :checked="item.done" @change="togglePacking(item)" class="todo-check" />
          <div class="todo-content" @click="togglePacking(item)">
            <span class="todo-text">{{ item.text }}</span>
          </div>
          <button class="delete-btn-mini" @click.stop="removePacking(item.id)">✕</button>
        </div>
      </div>
    </div>

    <!-- Flight Details -->
    <div class="section slide-up" style="animation-delay: 0.2s">
      <h3 class="section-title">✈️ Flight details (suggested)</h3>

      <div class="flight-card glass-card">
        <div class="flight-badge departure">DEPARTURE</div>
        <div class="flight-route">
          <div class="flight-city">
            <div class="flight-code">SZX</div>
            <div class="flight-name">Shenzhen</div>
          </div>
          <div class="flight-arrow">
            <div class="arrow-line">✈️ ───→</div>
          </div>
          <div class="flight-city right">
            <div class="flight-code">CGQ</div>
            <div class="flight-name">Changchun</div>
          </div>
        </div>
        <div class="flight-details">
          <div class="flight-detail-row">
            <span class="detail-label">Time</span>
            <span class="detail-value highlight">07:00 → 11:05</span>
          </div>
          <div class="flight-detail-row">
            <span class="detail-label">Link</span>
            <a href="https://a.feizhu.com/0tW5cp" target="_blank" class="detail-value highlight underline">Book Here</a>
          </div>
        </div>
      </div>

      <div class="flight-card glass-card" style="margin-top: 12px;">
        <div class="flight-badge return">RETURN</div>
        <div class="flight-route">
          <div class="flight-city">
            <div class="flight-code">CGQ</div>
            <div class="flight-name">Changchun</div>
          </div>
          <div class="flight-arrow">
            <div class="arrow-line">✈️ ───→</div>
          </div>
          <div class="flight-city right">
            <div class="flight-code">HKG</div>
            <div class="flight-name">Hong Kong</div>
          </div>
        </div>
        <div class="flight-details">
          <div class="flight-detail-row">
            <span class="detail-label">Time</span>
            <span class="detail-value highlight">12:55 → 20:50</span>
          </div>
          <div class="flight-detail-row">
            <span class="detail-label">Link</span>
            <a href="https://a.feizhu.com/0HcsoM" target="_blank" class="detail-value highlight underline">Book Here</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { db } from '../firebase'
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, query, orderBy, serverTimestamp } from 'firebase/firestore'

defineEmits(['change-tab'])

const DEPARTURE = new Date('2026-03-14T07:00:00+08:00')

const daysLeft = computed(() => {
  const now = new Date()
  const diff = DEPARTURE - now
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
})

const todos = ref([])
const packingList = ref([])

onMounted(() => {
  const qTodos = query(collection(db, 'todos'), orderBy('createdAt', 'desc'))
  onSnapshot(qTodos, (snapshot) => {
    todos.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })

  const qPacking = query(collection(db, 'packing'), orderBy('createdAt', 'desc'))
  onSnapshot(qPacking, (snapshot) => {
    packingList.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

const showAddTodo = ref(false)
const newTodoText = ref('')
const showAddPacking = ref(false)
const newPackingText = ref('')

async function addTodo() {
  if (!newTodoText.value.trim()) return
  await addDoc(collection(db, 'todos'), {
    text: newTodoText.value,
    done: false,
    createdAt: serverTimestamp()
  })
  newTodoText.value = ''
  showAddTodo.value = false
}

async function removeTodo(id) {
  if (confirm('Remove this to-do task?')) {
    await deleteDoc(doc(db, 'todos', id))
  }
}

async function toggleTodo(todo) {
  await updateDoc(doc(db, 'todos', todo.id), {
    done: !todo.done
  })
}

async function addPacking() {
  if (!newPackingText.value.trim()) return
  await addDoc(collection(db, 'packing'), {
    text: newPackingText.value,
    done: false,
    createdAt: serverTimestamp()
  })
  newPackingText.value = ''
  showAddPacking.value = false
}

async function removePacking(id) {
  if (confirm('Remove this item?')) {
    await deleteDoc(doc(db, 'packing', id))
  }
}

async function togglePacking(item) {
  await updateDoc(doc(db, 'packing', item.id), {
    done: !item.done
  })
}
</script>

<style scoped>
/* styles remain mostly same as previous HomeView.vue */
.home { display: flex; flex-direction: column; gap: 20px; }
.countdown-card { text-align: center; padding: 32px 20px; }
.countdown-number { font-size: 72px; font-weight: 800; background: linear-gradient(135deg, #818cf8, #c084fc, #f472b6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.countdown-label { font-size: 16px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.08em; }
.hotel-link-card { padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; }
.hotel-name { font-size: 15px; font-weight: 700; color: #fff; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.section-title { font-size: 18px; font-weight: 800; color: var(--text-main); margin: 0; }
.add-mini-btn { background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1); color: #818cf8; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 8px; }
.mini-form { margin-bottom: 12px; padding: 12px; display: flex; gap: 8px; }
.mini-input { flex: 1; background: rgba(10, 10, 15, 0.5); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 8px 12px; color: #fff; }
.mini-submit { background: var(--accent-primary); border: none; color: #fff; padding: 0 12px; border-radius: 8px; font-weight: 700; }
.todo-list { display: flex; flex-direction: column; gap: 8px; }
.todo-item { display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px; position: relative; }
.todo-item.done { opacity: 0.45; }
.todo-check { width: 20px; height: 20px; border-radius: 6px; border: 2px solid rgba(255, 255, 255, 0.15); appearance: none; cursor: pointer; position: relative; }
.todo-check:checked { background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); border-color: transparent; }
.todo-check:checked::after { content: '✓'; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #fff; }
.todo-content { flex: 1; cursor: pointer; }
.todo-text { font-size: 13px; font-weight: 600; color: #e2e8f0; line-height: 1.5; }
.link-item { border-left: 3px solid #818cf8; }
.flight-links { display: flex; gap: 12px; margin-top: 6px; }
.f-link { font-size: 11px; color: #818cf8; text-decoration: underline; font-weight: 700; }
.delete-btn-mini { background: transparent; border: none; color: #475569; font-size: 14px; padding: 4px; cursor: pointer; }
.flight-card { padding: 20px; position: relative; }
.flight-badge { display: inline-block; padding: 4px 10px; border-radius: 8px; font-size: 10px; font-weight: 800; margin-bottom: 16px; }
.flight-badge.departure { background: rgba(99, 102, 241, 0.2); color: #818cf8; }
.flight-badge.return { background: rgba(236, 72, 153, 0.2); color: #f472b6; }
.flight-route { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.flight-code { font-size: 28px; font-weight: 800; color: var(--text-main); }
.flight-details { border-top: 1px solid rgba(255, 255, 255, 0.06); padding-top: 12px; display: flex; flex-direction: column; gap: 8px; }
.flight-detail-row { display: flex; justify-content: space-between; }
.highlight { color: #818cf8; font-weight: 700; }
.underline { text-decoration: underline; }
</style>
