<template>
  <section id="portfolio" class="portfolio-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <Icon
            icon="ph:trophy-duotone"
            width="28"
            height="28"
            class="title-icon-left"
          />
          Prestasi & Pencapaian
          <Icon
            icon="ph:trophy-duotone"
            width="28"
            height="28"
            class="title-icon-right"
          />
        </h2>
      </ScrollReveal>
      <div class="portfolio-grid">
        <ScrollReveal
          v-for="(item, index) in achievementsData"
          :key="index"
          :delay="index * 120"
        >
          <div class="portfolio-card">
            <div class="portfolio-card-top">
              <div class="portfolio-badge">
                <Icon
                  :icon="item.badge"
                  width="36"
                  height="36"
                  :style="{ color: item.badgeColor }"
                />
              </div>
              <div class="portfolio-result" :class="item.resultClass">
                <Icon :icon="item.resultIcon" width="14" height="14" />
                {{ item.result }}
              </div>
            </div>
            <h3 class="portfolio-title">{{ item.title }}</h3>
            <p class="portfolio-event">{{ item.event }}</p>
            <p class="portfolio-desc">{{ item.desc }}</p>
            <div class="portfolio-tags">
              <span v-for="tag in item.tags" :key="tag" class="portfolio-tag">{{
                tag
              }}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { achievementsData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.portfolio-section {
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
  color: #f0c060;
  flex-shrink: 0;
}

/* Mobile first */
.portfolio-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.portfolio-card {
  background: white;
  border-radius: 20px;
  padding: 22px 18px;
  box-shadow: 0 6px 25px rgba(255, 105, 180, 0.05);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.portfolio-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #ffb8d4, #ff69b4, #ffb8d4);
}
.portfolio-card:active {
  transform: scale(0.98);
}
.portfolio-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}
.portfolio-badge {
  line-height: 1;
}
.portfolio-result {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 12px;
  border-radius: 16px;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
}
.portfolio-result.gold {
  background: #fef3d6;
  color: #b8860b;
}
.portfolio-result.silver {
  background: #f0f0f0;
  color: #666;
}
.portfolio-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #4a2040;
  margin-bottom: 2px;
}
.portfolio-event {
  font-size: 0.78rem;
  color: #ff69b4;
  font-weight: 500;
  margin-bottom: 10px;
}
.portfolio-desc {
  font-size: 0.85rem;
  color: #6b4d62;
  line-height: 1.5;
  margin-bottom: 14px;
}
.portfolio-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.portfolio-tag {
  background: #fff5f9;
  color: #e64997;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 500;
}

/* Tablet */
@media (min-width: 640px) {
  .portfolio-section {
    padding: 70px 24px;
  }
  .section-title {
    font-size: 1.6rem;
    margin-bottom: 40px;
  }
  .portfolio-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  .portfolio-card {
    padding: 28px 22px;
  }
}

/* Desktop */
@media (min-width: 768px) {
  .portfolio-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 40px rgba(255, 105, 180, 0.12);
  }
}

@media (min-width: 1024px) {
  .section-title {
    font-size: 1.8rem;
  }
}
</style>
