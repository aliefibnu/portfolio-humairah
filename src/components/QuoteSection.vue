<template>
  <section class="quote-section">
    <div class="section-inner">
      <ScrollReveal>
        <div class="quote-card">
          <Icon
            icon="ph:quotes-fill"
            width="40"
            height="40"
            class="quote-icon"
          />
          <p class="quote-text">{{ quoteData.text }}</p>
          <div class="quote-divider">
            <Icon icon="ph:sparkle-duotone" width="16" height="16" />
          </div>
          <span class="quote-author">— {{ quoteData.author }}</span>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { quoteData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.quote-section {
  padding: 50px 16px;
}
.section-inner {
  max-width: 650px;
  margin: 0 auto;
}
.quote-card {
  background: linear-gradient(135deg, #fff5f9, #ffe8f2);
  border-radius: 20px;
  padding: 32px 20px;
  text-align: center;
  position: relative;
  box-shadow: 0 8px 25px rgba(255, 105, 180, 0.06);
}
.quote-icon {
  color: #ffb8d4;
  margin-bottom: 12px;
  opacity: 0.7;
}
.quote-text {
  font-size: 1rem;
  color: #4a2040;
  line-height: 1.7;
  font-style: italic;
  max-width: 500px;
  margin: 0 auto 16px;
}
.quote-divider {
  color: #ffb8d4;
  margin-bottom: 10px;
}
.quote-author {
  color: #e64997;
  font-weight: 600;
  font-size: 0.9rem;
}

/* Tablet */
@media (min-width: 640px) {
  .quote-section {
    padding: 60px 24px;
  }
  .quote-card {
    padding: 40px 32px;
    border-radius: 24px;
  }
  .quote-text {
    font-size: 1.1rem;
  }
}

/* Desktop */
@media (min-width: 768px) {
  .quote-text {
    font-size: 1.2rem;
  }
}
</style>
