import { defineStore } from 'pinia'

export type DrawResult = {
  numbers: number[]
  special: number
  at: string
}

export const useDrawStore = defineStore('draw', {
  state: () => ({
    history: [] as DrawResult[],
    spinning: false
  }),
  actions: {
    addResult(r: DrawResult) {
      this.history.unshift(r)
      if (this.history.length > 200) this.history = this.history.slice(0, 200)
    },
    setSpinning(v: boolean) { this.spinning = v }
  }
})
