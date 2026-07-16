<template>
  <section id="funfacts" class="funfacts-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <Icon
            icon="ph:heart-duotone"
            width="28"
            height="28"
            class="title-icon-left"
          />
          Fun Facts & Hobi
          <Icon
            icon="ph:heart-duotone"
            width="28"
            height="28"
            class="title-icon-right"
          />
        </h2>
      </ScrollReveal>

      <!-- Fun Facts -->
      <div class="funfacts-grid">
        <ScrollReveal
          v-for="(fact, index) in funFactsData"
          :key="index"
          :delay="index * 80"
        >
          <div class="funfact-card">
            <Icon
              :icon="fact.icon"
              width="32"
              height="32"
              class="funfact-icon"
            />
            <h3 class="funfact-title">{{ fact.title }}</h3>
            <p class="funfact-desc">{{ fact.desc }}</p>
          </div>
        </ScrollReveal>
      </div>

      <!-- Hobbies -->
      <ScrollReveal :delay="300">
        <div class="hobbies-section">
          <h3 class="hobbies-title">
            <Icon icon="ph:flower-duotone" width="22" height="22" />
            Hal yang Aku Suka
            <Icon icon="ph:flower-duotone" width="22" height="22" />
          </h3>
          <div class="hobbies-cloud">
            <span
              v-for="(hobby, index) in hobbiesData"
              :key="index"
              class="hobby-tag"
              :style="{ animationDelay: index * 0.25 + 's' }"
            >
              <Icon :icon="hobby.icon" width="16" height="16" />
              {{ hobby.label }}
            </span>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { funFactsData, hobbiesData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.funfacts-section {
  padding: 60px 16px;
  background: rgba(255, 255, 255, 0.5);
}
.section-inner {
  max-width: 900px;
  margin: 0 auto;
}
.section-title {
  text-align: center;
  font-size: 1.4rem;
  font-weight: 700;
  color: #c2317a;
  margin-bottom: 32px;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}
.title-icon-left,
.title-icon-right {
  color: #ffb8d4;
  flex-shrink: 0;
}

/* Mobile first - 2 columns */
.funfacts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 36px;
}
.funfact-card {
  background: white;
  border-radius: 16px;
  padding: 20px 14px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(255, 105, 180, 0.04);
  transition: all 0.3s ease;
}
.funfact-card:active {
  transform: scale(0.97);
}
.funfact-icon {
  color: #e64997;
  margin-bottom: 10px;
}
.funfact-title {
  font-weight: 600;
  color: #4a2040;
  margin-bottom: 6px;
  font-size: 0.85rem;
}
.funfact-desc {
  font-size: 0.75rem;
  color: #8b6d80;
  line-height: 1.4;
}

/* Hobbies */
.hobbies-section {
  text-align: center;
}
.hobbies-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #e64997;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.hobbies-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.hobby-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #6b4d62;
  box-shadow: 0 3px 12px rgba(255, 105, 180, 0.05);
  animation: hobbyFloat 4s ease-in-out infinite;
  transition: all 0.3s ease;
  cursor: default;
}
.hobby-tag:active {
  background: #ffe8f2;
  color: #e64997;
}

/* Tablet */
@media (min-width: 640px) {
  .funfacts-section {
    padding: 70px 24px;
  }
  .section-title {
    font-size: 1.6rem;
    margin-bottom: 40px;
  }
  .funfacts-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}

/* Desktop */
@media (min-width: 768px) {
  .funfacts-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }
  .funfact-card:hover {
    transform: translateY(-5px) rotate(-1deg);
    box-shadow: 0 12px 30px rgba(255, 105, 180, 0.1);
  }
  .hobby-tag:hover {
    background: #ffe8f2;
    color: #e64997;
    transform: scale(1.08);
  }
}

@media (min-width: 1024px) {
  .section-title {
    font-size: 1.8rem;
  }
}

@keyframes hobbyFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
</style>
