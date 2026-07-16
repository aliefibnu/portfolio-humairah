<template>
  <section id="portfolio" class="portfolio-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <span class="title-icon">🏆</span> Prestasi & Pencapaian
          <span class="title-icon">🏆</span>
        </h2>
      </ScrollReveal>
      <div class="portfolio-grid">
        <ScrollReveal
          v-for="(item, index) in achievementsData"
          :key="index"
          :delay="index * 150"
        >
          <div class="portfolio-card">
            <div class="portfolio-badge">{{ item.badge }}</div>
            <h3 class="portfolio-title">{{ item.title }}</h3>
            <p class="portfolio-event">{{ item.event }}</p>
            <p class="portfolio-desc">{{ item.desc }}</p>
            <div class="portfolio-tags">
              <span v-for="tag in item.tags" :key="tag" class="portfolio-tag">{{
                tag
              }}</span>
            </div>
            <div class="portfolio-result" :class="item.resultClass">
              {{ item.result }}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script setup>
import { achievementsData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.portfolio-section {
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
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
}
.portfolio-card {
  background: white;
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 10px 35px rgba(255, 105, 180, 0.08);
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
}
.portfolio-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #ffb8d4, #ff69b4, #ffb8d4);
}
.portfolio-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 50px rgba(255, 105, 180, 0.15);
}
.portfolio-badge {
  font-size: 2.5rem;
  margin-bottom: 12px;
}
.portfolio-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #4a2040;
  margin-bottom: 4px;
}
.portfolio-event {
  font-size: 0.85rem;
  color: #ff69b4;
  font-weight: 500;
  margin-bottom: 12px;
}
.portfolio-desc {
  font-size: 0.9rem;
  color: #6b4d62;
  line-height: 1.6;
  margin-bottom: 16px;
}
.portfolio-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}
.portfolio-tag {
  background: #fff5f9;
  color: #e64997;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}
.portfolio-result {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}
.portfolio-result.gold {
  background: #fef3d6;
  color: #b8860b;
}
.portfolio-result.silver {
  background: #f0f0f0;
  color: #666;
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
@media (max-width: 768px) {
  .section-title {
    font-size: 1.5rem;
  }
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
}
</style>
