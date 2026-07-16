<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-hearts">
        <Icon icon="ph:heart-fill" width="16" height="16" class="heart-icon" />
        <Icon
          icon="ph:heart-fill"
          width="12"
          height="12"
          class="heart-icon small"
        />
        <Icon icon="ph:heart-fill" width="16" height="16" class="heart-icon" />
      </div>
      <p class="footer-text">{{ footerData.text }}</p>
      <p class="footer-sub">{{ footerData.copyright }}</p>
    </div>
  </footer>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { footerData } from "../data/portfolioData.js";
</script>

<style scoped>
.footer {
  text-align: center;
  padding: 28px 16px;
  background: #c2317a;
  color: white;
}
.footer-inner {
  max-width: 500px;
  margin: 0 auto;
}
.footer-hearts {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 10px;
}
.heart-icon {
  color: #ffb8d4;
  animation: heartbeat 1.5s ease-in-out infinite;
}
.heart-icon.small {
  animation-delay: 0.3s;
}
.footer-text {
  font-size: 0.85rem;
  margin-bottom: 4px;
  line-height: 1.4;
}
.footer-sub {
  font-size: 0.7rem;
  opacity: 0.7;
}

@keyframes heartbeat {
  0%,
  100% {
    transform: scale(1);
  }
  15% {
    transform: scale(1.2);
  }
  30% {
    transform: scale(1);
  }
}

@media (min-width: 640px) {
  .footer {
    padding: 32px 24px;
  }
}
</style>
