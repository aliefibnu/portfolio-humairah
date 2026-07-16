<template>
  <section id="about" class="about-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <Icon
            :icon="aboutData.icon"
            width="28"
            height="28"
            class="title-icon-left"
          />
          {{ aboutData.title }}
          <Icon
            :icon="aboutData.icon"
            width="28"
            height="28"
            class="title-icon-right"
          />
        </h2>
      </ScrollReveal>
      <ScrollReveal :delay="200">
        <div class="about-card">
          <div class="about-text">
            <p v-for="(p, i) in aboutData.paragraphs" :key="i" v-html="p"></p>
          </div>
          <div class="about-stats">
            <div
              v-for="stat in aboutData.stats"
              :key="stat.label"
              class="stat-item"
            >
              <span class="stat-number">{{ stat.number }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { aboutData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.about-section {
  padding: 60px 16px;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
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

/* Card - mobile first */
.about-card {
  background: white;
  border-radius: 20px;
  padding: 24px 20px;
  box-shadow: 0 8px 30px rgba(255, 105, 180, 0.06);
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.about-text p {
  margin-bottom: 10px;
  line-height: 1.7;
  color: #6b4d62;
  font-size: 0.9rem;
}
.about-text :deep(strong) {
  color: #e64997;
}

/* Stats - horizontal scroll on mobile */
.about-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.stat-item {
  background: #fff5f9;
  border-radius: 14px;
  padding: 14px 10px;
  text-align: center;
  transition: transform 0.3s ease;
}
.stat-item:active {
  transform: scale(0.95);
}
.stat-number {
  display: block;
  font-size: 1.3rem;
  font-weight: 700;
  color: #e64997;
}
.stat-label {
  font-size: 0.7rem;
  color: #8b6d80;
}

/* Tablet */
@media (min-width: 640px) {
  .about-section {
    padding: 70px 24px;
  }
  .section-title {
    font-size: 1.6rem;
    margin-bottom: 40px;
  }
  .about-card {
    padding: 32px;
    gap: 32px;
  }
  .about-text p {
    font-size: 0.95rem;
  }
  .about-stats {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Desktop */
@media (min-width: 768px) {
  .about-card {
    display: grid;
    grid-template-columns: 1fr 180px;
    gap: 36px;
    align-items: center;
    padding: 36px;
  }
  .about-stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .stat-item:hover {
    transform: scale(1.05);
    background: #ffe8f2;
  }
}

@media (min-width: 1024px) {
  .section-title {
    font-size: 1.8rem;
  }
  .about-text p {
    font-size: 1rem;
  }
}
</style>
