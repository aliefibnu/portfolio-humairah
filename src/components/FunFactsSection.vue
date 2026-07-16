<template>
  <section id="funfacts" class="funfacts-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <span class="title-icon">🎀</span> Fun Facts & Hobi
          <span class="title-icon">🎀</span>
        </h2>
      </ScrollReveal>

      <!-- Fun Facts Grid -->
      <div class="funfacts-grid">
        <ScrollReveal
          v-for="(fact, index) in funFactsData"
          :key="index"
          :delay="index * 100"
        >
          <div class="funfact-card">
            <span class="funfact-icon">{{ fact.icon }}</span>
            <h3 class="funfact-title">{{ fact.title }}</h3>
            <p class="funfact-desc">{{ fact.desc }}</p>
          </div>
        </ScrollReveal>
      </div>

      <!-- Hobbies -->
      <ScrollReveal :delay="400">
        <div class="hobbies-section">
          <h3 class="hobbies-title">🌸 Hal yang Aku Suka 🌸</h3>
          <div class="hobbies-cloud">
            <span
              v-for="(hobby, index) in hobbiesData"
              :key="index"
              class="hobby-tag"
              :style="{ animationDelay: index * 0.3 + 's' }"
            >
              {{ hobby }}
            </span>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { funFactsData, hobbiesData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.funfacts-section {
  padding: 80px 24px;
  background: rgba(255, 255, 255, 0.5);
}
.section-inner {
  max-width: 1000px;
  margin: 0 auto;
}
.section-title {
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: #c2317a;
  margin-bottom: 48px;
  letter-spacing: 1px;
}
.title-icon {
  display: inline-block;
  animation: iconBounce 2s ease-in-out infinite;
}
.funfacts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 48px;
}
.funfact-card {
  background: white;
  border-radius: 20px;
  padding: 28px 20px;
  text-align: center;
  box-shadow: 0 8px 30px rgba(255, 105, 180, 0.05);
  transition: all 0.4s ease;
}
.funfact-card:hover {
  transform: translateY(-6px) rotate(-2deg);
  box-shadow: 0 16px 40px rgba(255, 105, 180, 0.12);
}
.funfact-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 12px;
  animation: iconBounce 3s ease-in-out infinite;
}
.funfact-title {
  font-weight: 600;
  color: #4a2040;
  margin-bottom: 8px;
}
.funfact-desc {
  font-size: 0.85rem;
  color: #8b6d80;
  line-height: 1.5;
}

/* Hobbies */
.hobbies-section {
  text-align: center;
}
.hobbies-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #e64997;
  margin-bottom: 24px;
}
.hobbies-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  max-width: 600px;
  margin: 0 auto;
}
.hobby-tag {
  background: white;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #6b4d62;
  box-shadow: 0 4px 15px rgba(255, 105, 180, 0.06);
  animation: hobbyFloat 4s ease-in-out infinite;
  transition: all 0.3s ease;
  cursor: default;
}
.hobby-tag:hover {
  background: #ffe8f2;
  color: #e64997;
  transform: scale(1.1);
}
@keyframes iconBounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
@keyframes hobbyFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}
@media (max-width: 768px) {
  .section-title {
    font-size: 1.5rem;
  }
}
</style>
