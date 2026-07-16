<template>
  <section class="quote-section">
    <div class="section-inner">
      <ScrollReveal>
        <div class="quote-card">
          <span class="quote-mark">"</span>
          <p class="quote-text">{{ quoteData.text }}</p>
          <span class="quote-author">— {{ quoteData.author }}</span>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { quoteData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.quote-section {
  padding: 60px 24px;
}
.section-inner {
  max-width: 700px;
  margin: 0 auto;
}
.quote-card {
  background: linear-gradient(135deg, #fff5f9, #ffe8f2);
  border-radius: 24px;
  padding: 48px 32px;
  text-align: center;
  position: relative;
  box-shadow: 0 10px 35px rgba(255, 105, 180, 0.08);
}
.quote-mark {
  font-size: 5rem;
  color: #ffb8d4;
  line-height: 1;
  display: block;
  margin-bottom: -20px;
  font-family: serif;
}
.quote-text {
  font-size: 1.2rem;
  color: #4a2040;
  line-height: 1.8;
  font-style: italic;
  max-width: 600px;
  margin: 0 auto 16px;
}
.quote-author {
  color: #e64997;
  font-weight: 600;
}
</style>
