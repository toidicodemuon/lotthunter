<template>
  <div class="tw-min-h-screen tw-flex tw-flex-col">
    <header class="tw-sticky tw-top-0 tw-z-10 tw-backdrop-blur tw-bg-slate-900/70 tw-border-b tw-border-white/10">
      <div class="tw-max-w-5xl tw-mx-auto tw-flex tw-items-center tw-justify-between tw-px-4 tw-py-3">
        <h1 class="tw-text-lg tw-font-semibold">Vietlott Demo</h1>
        <nav class="tw-flex tw-gap-3">
          <RouterLink class="tw-text-slate-300 hover:tw-text-white" to="/">Home</RouterLink>
          <RouterLink class="tw-text-slate-300 hover:tw-text-white" to="/draw">Draw</RouterLink>
          <RouterLink class="tw-text-slate-300 hover:tw-text-white" to="/check">Check</RouterLink>
        </nav>
      </div>
    </header>

    <main class="tw-flex-1">
      <RouterView />
    </main>

    <footer class="tw-text-center tw-text-xs tw-text-slate-400 tw-p-6">
      <p>Skeleton: Vue 3 + Tailwind (tw-) + Pinia + Router + PWA-ready · Quasar-ready</p>
    </footer>

    <Toaster position="top-right" :rich-colors="true" />
  </div>
</template>

<script setup lang="ts">
</script>
