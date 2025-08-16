// Core random engine tách khỏi UI — đổi UI/animation sau này không đụng logic
export type DrawConfig = {
  pool?: number // 55 for Power, 45 for Mega
}

export type DrawOutcome = {
  numbers: number[]
  special: number
}

export function drawOnce(cfg: DrawConfig = { pool: 55 }): DrawOutcome {
  const pool = cfg.pool ?? 55
  const arr = Array.from({ length: pool }, (_, i) => i + 1)
  shuffleInPlace(arr)
  const numbers = arr.slice(0, 6).sort((a, b) => a - b)
  const special = arr[6]
  return { numbers, special }
}

export function* drawWithDelays(cfg: DrawConfig = { pool: 55 }, delayMs = 300) {
  // Generator: yield từng con số để UI animate
  const pool = cfg.pool ?? 55
  const arr = Array.from({ length: pool }, (_, i) => i + 1)
  shuffleInPlace(arr)
  const picks = arr.slice(0, 7)
  for (let i = 0; i < 6; i++) {
    yield { numbers: picks.slice(0, i + 1).sort((a, b) => a - b), special: null }
    yield* sleep(delayMs)
  }
  yield { numbers: picks.slice(0, 6).sort((a, b) => a - b), special: picks[6] }
}

function* sleep(ms: number) {
  const start = Date.now()
  while (Date.now() - start < ms) {
    yield null
  }
}

function shuffleInPlace<T>(a: T[]) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
