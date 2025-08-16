import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vite cấu hình đơn giản dùng plugin Vue. Có thể mở rộng thêm Quasar
// plugin trong tương lai khi cài đặt quasar-vite-plugin.
export default defineConfig({
  plugins: [vue()],
  server: {
    host: true,
    port: 5173,
    open: false
  }
});