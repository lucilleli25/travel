<template>
  <div class="split">
    <!-- Summary -->
    <div class="section slide-up">
      <h3 class="section-title">💰 Spending Summary</h3>
      <div class="summary-grid">
        <div v-for="person in people" :key="person" class="summary-card glass-card">
          <div class="summary-name">{{ person }}</div>
          <div class="summary-amount">HK${{ totalSpentBy(person).toFixed(0) }}</div>
          <div class="summary-sub">spent so far</div>
        </div>
      </div>
    </div>

    <!-- Who Owes Who -->
    <div class="section slide-up" style="animation-delay: 0.1s" v-if="settlements.length">
      <h3 class="section-title">⚖️ Who Owes Who</h3>
      <div class="settlements">
        <div v-for="(s, idx) in settlements" :key="idx" class="settle-row glass-card">
          <span class="settle-from">{{ s.from }}</span>
          <span class="settle-arrow">→ owes →</span>
          <span class="settle-to">{{ s.to }}</span>
          <span class="settle-amount">HK${{ s.amount.toFixed(0) }}</span>
        </div>
      </div>
    </div>

    <!-- Add Spending -->
    <div class="section slide-up" style="animation-delay: 0.15s">
      <h3 class="section-title">➕ Add Spending</h3>
      <div class="add-form glass-card">
        <div class="form-row">
          <label class="form-label">Description</label>
          <input v-model="form.desc" type="text" class="form-input" placeholder="e.g. Taxi to resort" />
        </div>
        <div class="form-row" style="flex-direction: row; gap: 8px;">
          <div style="flex: 1">
            <label class="form-label">Amount</label>
            <input v-model.number="form.amount" type="number" class="form-input" placeholder="0" />
          </div>
          <div style="width: 100px">
            <label class="form-label">Currency</label>
            <select v-model="form.currency" class="form-select">
              <option value="RMB">RMB ¥</option>
              <option value="HKD">HKD $</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <label class="form-label">Paid by</label>
          <div class="people-select">
            <button
              v-for="p in people"
              :key="p"
              :class="['person-btn', { active: form.paidBy === p }]"
              @click="form.paidBy = p"
            >{{ p }}</button>
          </div>
        </div>
        <div class="form-row">
          <label class="form-label">Paid for</label>
          <div class="people-select">
            <button
              v-for="p in people"
              :key="p"
              :class="['person-btn', { active: form.paidFor.includes(p) }]"
              @click="togglePaidFor(p)"
            >{{ p }}</button>
          </div>
          <button class="select-all-btn" @click="selectAllPaidFor">Select All</button>
        </div>
        <button class="submit-btn" @click="addSpending" :disabled="!canSubmit">
          Add Spending
        </button>
      </div>
    </div>

    <!-- All Spending List -->
    <div class="section slide-up" style="animation-delay: 0.2s">
      <h3 class="section-title">📝 All Spending ({{ spendings.length }})</h3>
      <div v-if="spendings.length === 0" class="empty-state glass-card">
        <div class="empty-emoji">🧾</div>
        <div class="empty-text">No spending recorded yet</div>
      </div>
      <div v-else class="spending-list">
        <div v-for="(s) in spendings" :key="s.id" class="spending-item glass-card">
          <div class="spending-top">
            <div class="spending-desc">{{ s.desc }}</div>
            <button class="delete-btn" @click="deleteSpending(s.id)">✕</button>
          </div>
          <div class="spending-meta">
            <span class="spending-paid">{{ s.paidBy }} paid</span>
            <span class="spending-for">for {{ s.paidFor.join(', ') }}</span>
          </div>
          <div class="spending-amounts">
            <span class="spending-original">{{ s.currency === 'RMB' ? '¥' : 'HK$' }}{{ s.amount }}</span>
            <span class="spending-converted">≈ HK${{ toHKD(s.amount, s.currency).toFixed(0) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { db } from '../firebase'
import { collection, onSnapshot, addDoc, deleteDoc, doc, query, orderBy, serverTimestamp } from 'firebase/firestore'

const RMB_TO_HKD = 1.07
const people = ['Lucy', 'Joyce', 'Jasmine', 'Kristy']

const spendings = ref([])
const form = ref({ desc: '', amount: null, currency: 'RMB', paidBy: '', paidFor: [] })

onMounted(() => {
  const qSpendings = query(collection(db, 'expenses'), orderBy('createdAt', 'desc'))
  onSnapshot(qSpendings, (snapshot) => {
    spendings.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

function toHKD(amount, currency) {
  if (currency === 'HKD') return amount
  return amount * RMB_TO_HKD
}

function togglePaidFor(person) {
  const idx = form.value.paidFor.indexOf(person)
  if (idx >= 0) form.value.paidFor.splice(idx, 1)
  else form.value.paidFor.push(person)
}

function selectAllPaidFor() { form.value.paidFor = [...people] }

const canSubmit = computed(() => form.value.desc && form.value.amount > 0 && form.value.paidBy && form.value.paidFor.length > 0)

async function addSpending() {
  if (!canSubmit.value) return
  await addDoc(collection(db, 'expenses'), {
    ...form.value,
    createdAt: serverTimestamp()
  })
  form.value = { desc: '', amount: null, currency: 'RMB', paidBy: '', paidFor: [] }
}

async function deleteSpending(id) {
  if (confirm('Delete this expense?')) {
    await deleteDoc(doc(db, 'expenses', id))
  }
}

function totalSpentBy(person) {
  return spendings.value
    .filter(s => s.paidBy === person)
    .reduce((sum, s) => sum + toHKD(s.amount, s.currency), 0)
}

const settlements = computed(() => {
  const balances = {}
  people.forEach(p => balances[p] = 0)
  spendings.value.forEach(s => {
    const hkdAmount = toHKD(s.amount, s.currency)
    const perPerson = hkdAmount / s.paidFor.length
    balances[s.paidBy] += hkdAmount
    s.paidFor.forEach(p => balances[p] -= perPerson)
  })
  const debtors = [], creditors = []
  people.forEach(p => {
    if (balances[p] < -0.01) debtors.push({ name: p, amount: -balances[p] })
    else if (balances[p] > 0.01) creditors.push({ name: p, amount: balances[p] })
  })
  debtors.sort((a,b) => b.amount - a.amount); creditors.sort((a,b) => b.amount - a.amount)
  const result = []
  let i = 0, j = 0
  while (i < debtors.length && j < creditors.length) {
    const payment = Math.min(debtors[i].amount, creditors[j].amount)
    if (payment > 0.01) result.push({ from: debtors[i].name, to: creditors[j].name, amount: payment })
    debtors[i].amount -= payment; creditors[j].amount -= payment
    if (debtors[i].amount < 0.01) i++; if (creditors[j].amount < 0.01) j++
  }
  return result
})
</script>

<style scoped>
.split { display: flex; flex-direction: column; gap: 20px; }
.section-title { font-size: 18px; font-weight: 800; color: var(--text-main); margin-bottom: 12px; }
.summary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.summary-card { padding: 16px; text-align: center; }
.summary-name { font-size: 14px; font-weight: 700; color: #e2e8f0; }
.summary-amount { font-size: 22px; font-weight: 800; background: linear-gradient(135deg, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.settlements { display: flex; flex-direction: column; gap: 8px; }
.settle-row { display: flex; align-items: center; gap: 8px; padding: 14px 16px; font-size: 13px; font-weight: 600; }
.settle-from { color: #f472b6; }
.settle-arrow { color: #475569; font-size: 11px; flex: 1; text-align: center; }
.settle-to { color: #6ee7b7; }
.settle-amount { color: #818cf8; font-weight: 800; font-size: 15px; }
.add-form { padding: 20px; display: flex; flex-direction: column; gap: 16px; }
.form-row { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; }
.form-input, .form-select { background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 12px; color: #fff; font-family: inherit; font-size: 14px; outline: none; }
.people-select { display: flex; gap: 8px; flex-wrap: wrap; }
.person-btn { padding: 8px 14px; border-radius: 100px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(255, 255, 255, 0.04); color: #94a3b8; font-size: 12px; font-weight: 600; }
.person-btn.active { background: linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(236, 72, 153, 0.2)); color: #fff; }
.select-all-btn { padding: 4px 10px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.04); color: #64748b; font-size: 11px; }
.submit-btn { padding: 14px; border-radius: 14px; border: none; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); color: #fff; font-weight: 700; }
.spending-list { display: flex; flex-direction: column; gap: 10px; }
.spending-item { padding: 16px; }
.spending-top { display: flex; justify-content: space-between; }
.spending-desc { font-size: 14px; font-weight: 700; color: #e2e8f0; }
.delete-btn { background: rgba(239, 68, 68, 0.15); border: none; border-radius: 8px; color: #f87171; font-size: 12px; padding: 4px 8px; }
.spending-meta { display: flex; gap: 6px; font-size: 12px; color: #64748b; margin-top: 4px; }
.spending-amounts { display: flex; justify-content: space-between; margin-top: 8px; align-items: center; }
.spending-original { font-size: 16px; font-weight: 800; }
.spending-converted { font-size: 13px; font-weight: 700; color: #6ee7b7; }
</style>
