<template>
  <div class="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-2xl md:text-3xl font-bold">DPT Demo — Tạo vé trước, dò sau</h1>
      <div class="text-sm text-slate-500">Vue 3 + Tailwind • Client demo</div>
    </header>

    <!-- Target -->
    <section class="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-200">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <h2 class="text-xl font-semibold">Kết quả VLott gần nhất (target)</h2>
        <div class="text-xs text-slate-500">6 số thường + 1 số đặc biệt</div>
      </div>

      <div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="space-y-2">
          <label class="block text-sm font-medium">Miền số (pool)</label>
          <div class="flex gap-3 items-center flex-wrap">
            <label class="text-sm flex items-center gap-2">
              <input type="number" min="10" max="99" v-model.number="poolMain" class="w-20 px-2 py-1 border rounded" />
              <span>Pool chính (mặc định 55)</span>
            </label>
            <label class="text-sm flex items-center gap-2">
              <input type="number" min="5" max="99" v-model.number="poolSpecial" class="w-20 px-2 py-1 border rounded" />
              <span>Pool đặc biệt (mặc định 55)</span>
            </label>
          </div>
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium">Nhập tay 6 số thường</label>
          <input type="text" v-model="manualMain" placeholder="Ví dụ: 3,7,12,19,24,55" class="w-full px-3 py-2 border rounded" />
        </div>

        <div class="space-y-2">
          <label class="block text-sm font-medium">Nhập tay số đặc biệt</label>
          <input type="number" v-model.number="manualSpecial" placeholder="Ví dụ: 10" class="w-full px-3 py-2 border rounded" />
        </div>
      </div>

      <div class="mt-4 flex flex-wrap gap-3">
        <button @click="applyManual" class="px-4 py-2 rounded-xl bg-slate-800 text-white hover:bg-slate-700">Áp dụng kết quả</button>
        <button @click="randomTarget" class="px-4 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-500">Random 7 số</button>
      </div>

      <div class="mt-4 flex items-center gap-2 flex-wrap">
        <span class="text-sm text-slate-500 mr-2">Target:</span>
        <template v-for="n in targetMain" :key="n">
          <div class="ball normal">{{ n }}</div>
        </template>
        <span class="mx-2">+</span>
        <div class="ball special">{{ targetSpecial ?? '?' }}</div>
      </div>
    </section>

    <!-- Ticket Builder -->
    <section class="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-200">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <h2 class="text-xl font-semibold">Tạo vé</h2>
        <div class="text-sm text-slate-600">Tổng vé: <span class="font-bold">{{ tickets.length.toLocaleString() }}</span></div>
      </div>

      <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="space-y-2">
          <label class="block text-sm font-medium">Nhập 6 số thường</label>
          <input type="text" v-model="ticketMainStr" placeholder="Ví dụ: 1,2,3,4,5,6" class="w-full px-3 py-2 border rounded" />
        </div>
        <div class="space-y-2">
          <label class="block text-sm font-medium">Nhập số đặc biệt (tùy chọn)</label>
          <input type="number" v-model.number="ticketSpecial" placeholder="Ví dụ: 10" class="w-full px-3 py-2 border rounded" />
        </div>
        <div class="flex items-end gap-2">
          <button @click="addTicket" class="px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500">Thêm vé</button>
          <button @click="randomTicket" class="px-4 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-500">Random vé</button>
        </div>
      </div>

      <div class="mt-3 flex items-center gap-3 flex-wrap">
        <label class="text-sm flex items-center gap-2">
          <span>Sinh nhanh</span>
          <input type="number" v-model.number="bulkCount" min="10" max="1000000" class="w-28 px-2 py-1 border rounded" />
        </label>
        <button @click="bulkTickets" class="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500">Tạo nhanh N vé</button>
        <button @click="clearTickets" class="px-4 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-500">Xoá tất cả</button>
      </div>

      <div class="mt-4">
        <div class="text-sm text-slate-600 mb-1">Xem trước 20 vé đầu:</div>
        <div class="border rounded-xl p-3 h-40 overflow-auto scroll-thin bg-slate-50/50 mono text-sm">
          <div v-if="tickets.length === 0" class="text-slate-400">Chưa có vé...</div>
          <template v-for="(t,i) in tickets.slice(0,20)" :key="i">
            <div class="py-0.5">#{{ i+1 }} • [{{ t.main.join(',') }}] + {{ t.special ?? '-' }}</div>
          </template>
        </div>
      </div>
    </section>

    <!-- Scanner -->
    <section class="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-200">
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <h2 class="text-xl font-semibold">Dò vé</h2>
        <div class="text-sm text-slate-600">Tốc độ: <span class="font-semibold">{{ ticketsPerSec.toLocaleString() }}</span> vé/giây</div>
      </div>

      <div class="mt-3 flex items-center gap-3 flex-wrap">
        <button @click="toggleScan" :class="['px-4 py-2 rounded-xl text-white', scanning ? 'bg-rose-600 hover:bg-rose-500' : 'bg-emerald-600 hover:bg-emerald-500']">
          {{ scanning ? 'Dừng dò' : 'Bắt đầu dò' }}
        </button>
        <input type="range" min="1" max="500000" step="1" v-model.number="ticketsPerSec" class="w-72" />
        <div class="text-sm text-slate-600 w-32">~{{ intervalMs.toFixed(2) }} ms</div>
        <button @click="scanOne" class="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50">Dò 1 vé</button>
        <button @click="resetScan" class="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50">Reset scan</button>
      </div>

      <div class="mt-3 grid grid-cols-1 md:grid-cols-4 gap-4 mono">
        <div class="p-3 border rounded-xl bg-slate-50/50">
          <div class="text-xs text-slate-500">Đang quét vé #</div>
          <div class="text-lg font-semibold">{{ scanIndexDisplay }}</div>
        </div>
        <div class="p-3 border rounded-xl bg-slate-50/50">
          <div class="text-xs text-slate-500">Đã quét</div>
          <div class="text-lg font-semibold">{{ scannedCount.toLocaleString() }}</div>
        </div>
        <div class="p-3 border rounded-xl bg-slate-50/50">
          <div class="text-xs text-slate-500">Elapsed</div>
          <div class="text-lg font-semibold">{{ elapsedFormatted }}</div>
        </div>
        <div class="p-3 border rounded-xl bg-slate-50/50">
          <div class="text-xs text-slate-500">Match gần nhất</div>
          <div class="text-lg font-semibold">
            <template v-if="lastMatch">{{ lastMatch.type }}</template>
            <span v-else class="text-slate-400">chưa có</span>
          </div>
        </div>
      </div>

      <div class="mt-4">
        <div class="text-sm text-slate-600 mb-1">Đang dò vé:</div>
        <div class="flex items-center gap-2 flex-wrap">
          <template v-for="n in (liveTicket?.main || [])" :key="n">
            <div class="ball normal" :class="{'hit': targetMainSet.has(n)}">{{ n }}</div>
          </template>
          <span class="mx-2">+</span>
          <div class="ball special" :class="{'hit': (liveTicket?.special || null) === targetSpecial}">{{ liveTicket?.special ?? '-' }}</div>
        </div>
        <div class="text-sm text-slate-500 mt-2">So với Target:</div>
        <div class="flex items-center gap-2 flex-wrap mt-1">
          <template v-for="n in targetMain" :key="'t-'+n">
            <div class="ball normal">{{ n }}</div>
          </template>
          <span class="mx-2">+</span>
          <div class="ball special">{{ targetSpecial ?? '?' }}</div>
        </div>
      </div>

      <div class="mt-6">
        <h3 class="font-semibold">Kết quả match (dừng khi: 6 main = JP1; 5 main + special = JP2; 5 main = 5MAIN)</h3>
        <div class="border rounded-xl p-3 h-48 overflow-auto scroll-thin bg-slate-50/50">
          <div v-if="matches.length === 0" class="text-slate-400 text-sm">Chưa có match...</div>
          <template v-for="m in matches" :key="m.scanned">
            <div class="py-1 text-sm mono">
              <span class="font-semibold" :class="m.type === 'JP1' ? 'text-emerald-600' : (m.type === 'JP2' ? 'text-sky-600' : 'text-amber-600')">{{ m.type }}</span> •
              {{ formatMs(m.ms) }} • scanned: {{ m.scanned.toLocaleString() }} • ticket #{{ m.index + 1 }} •
              [{{ m.main.join(',') }}] + {{ m.special ?? '-' }}
            </div>
          </template>
        </div>
      </div>
    </section>

    <footer class="pb-10 pt-2 text-xs text-slate-500">
      * Demo client-side. Lên production thì build Tailwind local và đưa logic sinh vé/dò vé quan trọng lên server để chống gian lận.
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

/**
 * Sinh ngẫu nhiên k số không trùng trong khoảng 1..max.
 * Hàm này được dùng cho cả tạo vé và random target.
 */
function pickKDistinct(max, k) {
  const arr = Array.from({ length: max }, (_, i) => i + 1);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, k).sort((a, b) => a - b);
}

/**
 * Định dạng thời gian từ mili giây sang chuỗi hh:mm:ss.
 */
function formatHMS(ms) {
  const s = Math.floor(ms / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, '0');
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

// Target state
const poolMain = ref(55);
const poolSpecial = ref(55);
const manualMain = ref('');
const manualSpecial = ref(null);
const targetMain = ref([]);
const targetSpecial = ref(null);
const targetMainSet = computed(() => new Set(targetMain.value));

function applyManual() {
  try {
    const parts = manualMain.value
      .split(/[ ,\n]+/)
      .filter(Boolean)
      .map((x) => parseInt(x, 10));
    if (parts.length !== 6) throw new Error('Cần đúng 6 số thường');
    const unique = new Set(parts);
    if (unique.size !== 6) throw new Error('6 số thường phải khác nhau');
    for (const n of unique) {
      if (!(n >= 1 && n <= poolMain.value)) throw new Error('Số thường ngoài phạm vi');
    }
    targetMain.value = Array.from(unique).sort((a, b) => a - b);
    if (manualSpecial.value == null) throw new Error('Thiếu số đặc biệt');
    const sp = parseInt(manualSpecial.value, 10);
    if (!(sp >= 1 && sp <= poolSpecial.value)) throw new Error('Số đặc biệt ngoài phạm vi');
    targetSpecial.value = sp;
  } catch (e) {
    alert(e.message || 'Dữ liệu không hợp lệ');
  }
}

function randomTarget() {
  targetMain.value = pickKDistinct(poolMain.value, 6);
  targetSpecial.value = Math.floor(Math.random() * poolSpecial.value) + 1;
}

// Tickets state
const tickets = ref([]); // mỗi vé bao gồm: { main: number[6], special: number|null }
const ticketMainStr = ref('');
const ticketSpecial = ref(null);
const bulkCount = ref(1000);

function normalizeMain(str) {
  const parts = str
    .split(/[ ,\n]+/)
    .filter(Boolean)
    .map((x) => parseInt(x, 10));
  if (parts.length !== 6) throw new Error('Cần đúng 6 số thường');
  const unique = new Set(parts);
  if (unique.size !== 6) throw new Error('6 số thường phải khác nhau');
  const arr = Array.from(unique);
  for (const n of arr) {
    if (!(n >= 1 && n <= poolMain.value)) throw new Error('Số thường ngoài phạm vi');
  }
  return arr.sort((a, b) => a - b);
}

function addTicket() {
  try {
    const main = normalizeMain(ticketMainStr.value);
    let sp = ticketSpecial.value;
    if (sp != null) {
      sp = parseInt(sp, 10);
      if (!(sp >= 1 && sp <= poolSpecial.value)) throw new Error('Số đặc biệt ngoài phạm vi');
    } else sp = null;
    tickets.value.push({ main, special: sp });
    ticketMainStr.value = '';
    ticketSpecial.value = null;
  } catch (e) {
    alert(e.message || 'Vé không hợp lệ');
  }
}

function randomTicket() {
  tickets.value.push({
    main: pickKDistinct(poolMain.value, 6),
    special: Math.floor(Math.random() * poolSpecial.value) + 1
  });
}

function bulkTickets() {
  const n = Math.max(1, Math.min(1_000_000, parseInt(bulkCount.value || 0, 10)));
  const arr = new Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = { main: pickKDistinct(poolMain.value, 6), special: Math.floor(Math.random() * poolSpecial.value) + 1 };
  }
  tickets.value = tickets.value.concat(arr);
}

function clearTickets() {
  tickets.value = [];
}

// Scanner state
const ticketsPerSec = ref(10000);
const scanning = ref(false);
const scanIndex = ref(0);
const scannedCount = ref(0);
const liveTicket = ref(null);
const matches = ref([]);
const lastMatch = computed(() => matches.value[matches.value.length - 1] || null);
const startedAt = ref(null);
const elapsedMs = ref(0);
let timerInterval = null;
let scanTimer = null;
const intervalMs = computed(() => 1000 / Math.max(1, ticketsPerSec.value));
const elapsedFormatted = computed(() => formatHMS(elapsedMs.value));
const scanIndexDisplay = computed(() => (tickets.value.length ? (scanIndex.value + 1).toLocaleString() : '-'));

function updateTimer() {
  if (startedAt.value) {
    elapsedMs.value = Date.now() - startedAt.value;
  }
}

function resetScan() {
  scanning.value = false;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (scanTimer) {
    clearTimeout(scanTimer);
    scanTimer = null;
  }
  scanIndex.value = 0;
  scannedCount.value = 0;
  liveTicket.value = null;
  matches.value = [];
  elapsedMs.value = 0;
  startedAt.value = null;
}

function checkTicket(t, idx) {
  const ts = new Set(targetMain.value);
  // JP1
  let all = true;
  for (const n of t.main) {
    if (!ts.has(n)) {
      all = false;
      break;
    }
  }
  if (all) {
    matches.value.push({ type: 'JP1', ms: elapsedMs.value, scanned: scannedCount.value, index: idx, main: [...t.main], special: t.special });
    return 'JP1';
  }
  // JP2
  let overlap = 0;
  for (const n of t.main) {
    if (ts.has(n)) overlap++;
  }
  if (overlap === 5 && t.special === targetSpecial.value) {
    matches.value.push({ type: 'JP2', ms: elapsedMs.value, scanned: scannedCount.value, index: idx, main: [...t.main], special: t.special });
    return 'JP2';
  }
  // 5MAIN
  if (overlap === 5) {
    matches.value.push({ type: '5MAIN', ms: elapsedMs.value, scanned: scannedCount.value, index: idx, main: [...t.main], special: t.special });
    return '5MAIN';
  }
  return null;
}

function scanStep() {
  if (!scanning.value) return;
  if (!tickets.value.length) {
    scanning.value = false;
    return;
  }
  // mỗi tick xử lý một số vé nhất định tuỳ theo tốc độ
  const perTick = Math.max(1, Math.floor(ticketsPerSec.value / 20)); // khoảng 20 tick mỗi giây
  for (let i = 0; i < perTick; i++) {
    if (scanIndex.value >= tickets.value.length) {
      scanning.value = false;
      break;
    }
    const t = tickets.value[scanIndex.value];
    liveTicket.value = t;
    scannedCount.value += 1;
    const res = checkTicket(t, scanIndex.value);
    scanIndex.value += 1;
    if (res) {
      scanning.value = false;
      break; // dừng khi gặp match
    }
  }
  if (scanning.value) {
    scanTimer = setTimeout(scanStep, 50);
  } else {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (scanTimer) {
      clearTimeout(scanTimer);
      scanTimer = null;
    }
  }
}

function startScan() {
  if (scanning.value) return;
  if (!tickets.value.length) {
    alert('Chưa có vé để dò');
    return;
  }
  scanning.value = true;
  startedAt.value = Date.now();
  timerInterval = setInterval(updateTimer, 50);
  scanStep();
}

function stopScan() {
  scanning.value = false;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (scanTimer) {
    clearTimeout(scanTimer);
    scanTimer = null;
  }
}

function toggleScan() {
  scanning.value ? stopScan() : startScan();
}

function scanOne() {
  if (!tickets.value.length) {
    alert('Chưa có vé');
    return;
  }
  if (scanIndex.value >= tickets.value.length) {
    alert('Đã dò hết vé');
    return;
  }
  if (!startedAt.value) {
    startedAt.value = Date.now();
    timerInterval = setInterval(updateTimer, 50);
  }
  const t = tickets.value[scanIndex.value];
  liveTicket.value = t;
  scannedCount.value += 1;
  const res = checkTicket(t, scanIndex.value);
  scanIndex.value += 1;
  if (res) {
    stopScan();
  }
}

function formatMs(ms) {
  return formatHMS(ms);
}

onMounted(() => {
  randomTarget();
});

onUnmounted(() => {
  stopScan();
});

</script>