/**
 * Cấu hình Tailwind CSS cho dự án.
 * File này khai báo nơi Tailwind sẽ quét class sử dụng, đồng thời
 * hỗ trợ mở rộng chủ đề trong tương lai nếu cần. Khi tích hợp Quasar,
 * các class Quasar vẫn có thể được áp dụng song song.
 */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {}
  },
  plugins: []
};