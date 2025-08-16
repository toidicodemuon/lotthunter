<template>
  <!-- Thay vì viết toàn bộ giao diện trong App.vue, chúng ta tách riêng thành component TicketApp -->
  <TicketApp />
</template>

<script setup>
import TicketApp from './components/TicketApp.vue';
</script>

<!-- Không cần định nghĩa style tại đây vì style đã khai báo ở từng component và index.css -->