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
      <div class="hotel-link-card glass-card" @click="router.push('/hotel')">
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
            <div class="person-checkboxes">
              <button
                v-for="person in people"
                :key="person.id"
                :class="['person-btn', { active: flightBooking.completedBy?.includes(person.id) }]"
                @click="toggleFlightPerson(person.id)"
              >
                {{ person.label }}
              </button>
            </div>
          </div>
        </div>

        <div
          v-for="(todo) in todos"
          :key="todo.id"
          class="todo-item glass-card"
        >
          <div class="todo-content">
            <span class="todo-text">{{ todo.text }}</span>
            <span v-if="todo.deadline" class="todo-deadline">{{ todo.deadline }}</span>
            <div class="person-checkboxes">
              <button
                v-for="person in people"
                :key="person.id"
                :class="['person-btn', { active: todo.completedBy?.includes(person.id) }]"
                @click="togglePerson(todo, person.id, 'todos')"
              >
                {{ person.label }}
              </button>
            </div>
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
          class="todo-item glass-card"
        >
          <div class="todo-content">
            <span class="todo-text">{{ item.text }}</span>
            <div class="person-checkboxes">
              <button
                v-for="person in people"
                :key="person.id"
                :class="['person-btn', { active: item.completedBy?.includes(person.id) }]"
                @click="togglePerson(item, person.id, 'packing')"
              >
                {{ person.label }}
              </button>
            </div>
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
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { db, auth } from '../firebase'
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, query, orderBy, serverTimestamp, setDoc, getDoc } from 'firebase/firestore'
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth'

const DEPARTURE = new Date('2026-03-14T07:00:00+08:00')

const daysLeft = computed(() => {
  const now = new Date()
  const diff = DEPARTURE - now
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
})

const route = useRoute()
const router = useRouter()
const todos = ref([])
const packingList = ref([])
const flightBooking = ref({ completedBy: [] })

const currentListId = computed(() => route.params.listId || 'jilin-trip-2026')
const userId = ref(null)

let unsubPacking = null
let unsubTodos = null

const setupRealtimeSync = (listId) => {
  if (unsubPacking) unsubPacking()
  if (unsubTodos) unsubTodos()

  // 1. Packing List Sync
  const qPacking = query(collection(db, 'lists', listId, 'items'), orderBy('createdAt', 'desc'))
  unsubPacking = onSnapshot(qPacking, (snapshot) => {
    packingList.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })

  // 2. Todos Sync (Use the same list structure for todos if they belong to this trip)
  // For now, let's assume todos also fall under the same listId or a fixed one.
  // The user only specified lists/{listId}/items logic for packing list, 
  // but to keep it shareable, let's use the listId for todos as well.
  const todoListId = listId === 'jilin-trip-2026' ? 'jilin-todos' : `${listId}-todos`
  const qTodos = query(collection(db, 'lists', todoListId, 'items'), orderBy('createdAt', 'desc'))
  unsubTodos = onSnapshot(qTodos, (snapshot) => {
    todos.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
}

const initializeList = async (listId, uid) => {
  const listRef = doc(db, 'lists', listId)
  const listSnap = await getDoc(listRef)
  
  if (!listSnap.exists()) {
    await setDoc(listRef, {
      name: `Trip: ${listId}`,
      createdAt: serverTimestamp(),
      createdBy: uid
    })
  }

  // Add current user as member
  await setDoc(doc(db, 'lists', listId, 'members', uid), {
    joinedAt: serverTimestamp(),
    role: 'member'
  }, { merge: true })
}

onMounted(() => {
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      userId.value = user.uid
      await initializeList(currentListId.value, user.uid)
      setupRealtimeSync(currentListId.value)
    } else {
      try {
        await signInAnonymously(auth)
      } catch (err) {
        console.error('Auth error:', err)
      }
    }
  })

  onSnapshot(doc(db, 'special', 'flight_booking'), (snapshot) => {
    if (snapshot.exists()) {
      flightBooking.value = snapshot.data()
    } else {
      setDoc(doc(db, 'special', 'flight_booking'), { completedBy: [] })
    }
  })
})

watch(currentListId, (newListId) => {
  if (userId.value) {
    initializeList(newListId, userId.value)
    setupRealtimeSync(newListId)
  }
})

const people = [
  { id: 'L', label: 'L🥰' },
  { id: 'Y', label: 'Y🐣' },
  { id: 'J', label: 'J💃🏻' },
  { id: 'K', label: 'K🤓' }
]

const showAddTodo = ref(false)
const newTodoText = ref('')
const showAddPacking = ref(false)
const newPackingText = ref('')

async function addTodo() {
  if (!newTodoText.value.trim()) return
  const todoListId = currentListId.value === 'jilin-trip-2026' ? 'jilin-todos' : `${currentListId.value}-todos`
  const itemsRef = collection(db, 'lists', todoListId, 'items')
  await addDoc(itemsRef, {
    text: newTodoText.value,
    completedBy: [],
    done: false,
    createdAt: serverTimestamp()
  })
  newTodoText.value = ''
  showAddTodo.value = false
}

async function removeTodo(id) {
  if (confirm('Remove this to-do task?')) {
    const todoListId = currentListId.value === 'jilin-trip-2026' ? 'jilin-todos' : `${currentListId.value}-todos`
    await deleteDoc(doc(db, 'lists', todoListId, 'items', id))
  }
}

async function addPacking() {
  if (!newPackingText.value.trim()) return
  const itemsRef = collection(db, 'lists', currentListId.value, 'items')
  await addDoc(itemsRef, {
    text: newPackingText.value,
    completedBy: [],
    done: false,
    createdAt: serverTimestamp()
  })
  newPackingText.value = ''
  showAddPacking.value = false
}

async function removePacking(id) {
  if (confirm('Remove this item?')) {
    await deleteDoc(doc(db, 'lists', currentListId.value, 'items', id))
  }
}

async function togglePerson(item, personId, type) {
  if (!confirm('Are you sure?')) return

  const completedBy = item.completedBy || []
  const newList = completedBy.includes(personId)
    ? completedBy.filter(id => id !== personId)
    : [...completedBy, personId]
  
  const listId = type === 'packing' 
    ? currentListId.value 
    : (currentListId.value === 'jilin-trip-2026' ? 'jilin-todos' : `${currentListId.value}-todos`)
    
  await updateDoc(doc(db, 'lists', listId, 'items', item.id), {
    completedBy: newList,
    done: newList.length > 0
  })
}

async function toggleFlightPerson(personId) {
  if (!confirm('Are you sure?')) return

  const completedBy = flightBooking.value.completedBy || []
  const newList = completedBy.includes(personId)
    ? completedBy.filter(id => id !== personId)
    : [...completedBy, personId]
  
  await updateDoc(doc(db, 'special', 'flight_booking'), {
    completedBy: newList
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
.person-checkboxes { display: flex; gap: 6px; margin-top: 10px; }
.person-btn { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 4px 8px; font-size: 11px; font-weight: 700; color: rgba(255, 255, 255, 0.4); cursor: pointer; transition: all 0.2s; }
.person-btn.active { background: rgba(129, 140, 248, 0.2); border-color: rgba(129, 140, 248, 0.4); color: #818cf8; transform: scale(1.05); }
.todo-content { flex: 1; }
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
