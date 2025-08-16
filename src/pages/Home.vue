<template>
  <section class="tw-max-w-5xl tw-mx-auto tw-p-4 tw-space-y-6">
    <div class="tw-flex tw-items-center tw-justify-between">
      <h2 class="tw-text-2xl tw-font-semibold">Home</h2>
    </div>

    <Card class="tw-p-6 tw-space-y-3">
      <p>Skeleton này dùng <strong>Tailwind (prefix tw-)</strong> để tránh xung đột khi gắn Quasar sau.</p>
      <ul class="tw-list-disc tw-pl-5 tw-space-y-1 tw-text-slate-300">
        <li>Vue 3 + Vite + TS + Pinia + Router</li>
        <li>PWA ready (vite-plugin-pwa)</li>
        <li>UI wrapper (Button/Card) — thay thế bằng Quasar component sau này chỉ đổi nội bộ</li>
      </ul>
      <RouterLink to="/draw" class="tw-inline-block tw-underline">Đi tới trang quay số →</RouterLink>
    </Card>
  </section>
</template>

<script setup lang="ts">
import Card from '../components/ui/Card.vue'
</script>
