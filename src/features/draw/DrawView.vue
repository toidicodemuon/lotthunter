<template>
  <section class="tw-max-w-5xl tw-mx-auto tw-p-4 tw-space-y-6">
    <div class="tw-flex tw-items-center tw-justify-between">
      <h2 class="tw-text-2xl tw-font-semibold">Draw</h2>
    </div>

    <Card class="tw-p-6 tw-space-y-4">
      <div class="tw-flex tw-flex-wrap tw-items-center tw-gap-3">
        <Button :disabled="spinning" @click="start">Quay</Button>
        <Button :disabled="!spinning" @click="stop">Dừng</Button>
        <div class="tw-text-sm tw-text-slate-400">Chế độ: {{ modeLabel }}</div>
      </div>

      <div class="tw-flex tw-items-center tw-gap-3 tw-flex-wrap">
        <div v-for="n in 6" :key="'n-'+n" class="tw-h-12 tw-w-12 tw-rounded-full tw-bg-slate-800 tw-flex tw-items-center tw-justify-center tw-text-lg tw-font-semibold tw-border tw-border-white/10">
          {{ currentNumbers[n-1] ?? '—' }}
        </div>
        <div class="tw-h-12 tw-w-12 tw-rounded-full tw-bg-amber-600/80 tw-flex tw-items-center tw-justify-center tw-text-lg tw-font-bold tw-border tw-border-white/10">
          {{ currentSpecial ?? '★' }}
        </div>
      </div>

      <div class="tw-text-xs tw-text-slate-400">Log gần nhất:</div>
      <ul class="tw-text-sm tw-space-y-1 tw-max-h-48 tw-overflow-auto tw-pr-2">
        <li v-for="(r, i) in store.history" :key="i">
          <code>{{ r.at }}</code> — [{{ r.numbers.join(', ') }}] — SB: <b>{{ r.special }}</b>
        </li>
      </ul>
    </Card>
  </section>
</template>

<script setup lang="ts">
import Button from '../../components/ui/Button.vue'
import Card from '../../components/ui/Card.vue'
import { useDrawStore } from '../../stores/draw'
import { drawOnce, drawWithDelays } from './drawEngine'

import dayjs from 'dayjs'
import { toast } from 'vue-sonner'
import { ref } from 'vue'

const store = useDrawStore()
const spinning = ref(false)
const currentNumbers = ref<number[]>([])
const currentSpecial = ref<number | null>(null)
const modeLabel = ref<'từng số' | 'một phát'>('từng số')

let stopFlag = false

function start() {
  stopFlag = false
  spinning.value = true
  currentNumbers.value = []
  currentSpecial.value = null

  // animate từng số bằng generator
  const gen = drawWithDelays({ pool: 55 }, 200)
  const step = () => {
    const next = gen.next()
    if (next.done) {
      finalize()
      return
    }
    if (next.value) {
      if (next.value.numbers) currentNumbers.value = next.value.numbers as number[]
      if (next.value.special != null) currentSpecial.value = next.value.special as number
    }
    if (!stopFlag) requestAnimationFrame(step)
    else finalize(true)
  }
  requestAnimationFrame(step)
}

function stop() {
  stopFlag = true
}

function finalize(interrupted = false) {
  if (!interrupted && currentSpecial.value == null) {
    const res = drawOnce({ pool: 55 })
    currentNumbers.value = res.numbers
    currentSpecial.value = res.special
  }
  store.addResult({
    numbers: currentNumbers.value.slice(),
    special: currentSpecial.value ?? -1,
    at: dayjs().format('YYYY-MM-DD HH:mm:ss')
  })
  spinning.value = false
  toast(`Kết quả: [${currentNumbers.value.join(', ')}] — SB: ${currentSpecial.value}`)
}
</script>
