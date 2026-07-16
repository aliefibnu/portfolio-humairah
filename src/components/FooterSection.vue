<template>
  <footer class="footer">
    <p class="footer-text">{{ footerData.text }}</p>
    <p class="footer-sub">{{ footerData.copyright }}</p>
  </footer>
</template>

<script setup>
import { footerData } from "../data/portfolioData.js";
</script>

<style scoped>
.footer {
  text-align: center;
  padding: 32px 24px;
  background: #c2317a;
  color: white;
}
.footer-text {
  font-size: 0.95rem;
  margin-bottom: 4px;
}
.footer-sub {
  font-size: 0.75rem;
  opacity: 0.7;
}
</style>
