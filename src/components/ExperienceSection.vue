<template>
  <section id="experience" class="experience-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <Icon
            icon="ph:briefcase-duotone"
            width="28"
            height="28"
            class="title-icon-left"
          />
          Pengalaman Kerja
          <Icon
            icon="ph:briefcase-duotone"
            width="28"
            height="28"
            class="title-icon-right"
          />
        </h2>
      </ScrollReveal>

      <!-- Mobile: simple cards -->
      <div class="experience-mobile">
        <ScrollReveal
          v-for="(exp, index) in experiencesData"
          :key="index"
          :delay="index * 150"
        >
          <div class="exp-card">
            <div class="exp-card-header">
              <Icon :icon="exp.icon" width="28" height="28" class="exp-icon" />
              <div>
                <span class="exp-date">{{ exp.date }}</span>
                <h3 class="exp-title">{{ exp.title }}</h3>
              </div>
            </div>
            <p class="exp-place">{{ exp.place }}</p>
            <p class="exp-desc">{{ exp.desc }}</p>
          </div>
        </ScrollReveal>
      </div>

      <!-- Desktop: timeline -->
      <div class="experience-desktop">
        <div class="timeline">
          <div class="timeline-line"></div>
          <ScrollReveal
            v-for="(exp, index) in experiencesData"
            :key="'tl-' + index"
            :delay="index * 200"
          >
            <div
              class="timeline-item"
              :class="index % 2 === 0 ? 'left' : 'right'"
            >
              <div class="timeline-dot">
                <Icon :icon="exp.icon" width="20" height="20" />
              </div>
              <div class="timeline-card">
                <span class="timeline-date">{{ exp.date }}</span>
                <h3 class="timeline-title">{{ exp.title }}</h3>
                <p class="timeline-place">{{ exp.place }}</p>
                <p class="timeline-desc">{{ exp.desc }}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { experiencesData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.experience-section {
  padding: 60px 16px;
  background: linear-gradient(180deg, #ffe8f2, #fff5f9);
}
.section-inner {
  max-width: 800px;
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

/* ========== MOBILE CARDS ========== */
.experience-mobile {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.exp-card {
  background: white;
  border-radius: 16px;
  padding: 20px 18px;
  box-shadow: 0 6px 20px rgba(255, 105, 180, 0.05);
  transition: all 0.3s ease;
}
.exp-card:active {
  transform: scale(0.98);
}
.exp-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}
.exp-icon {
  color: #e64997;
  flex-shrink: 0;
}
.exp-date {
  font-size: 0.75rem;
  color: #ff69b4;
  font-weight: 600;
}
.exp-title {
  font-size: 1rem;
  font-weight: 700;
  color: #4a2040;
}
.exp-place {
  font-size: 0.8rem;
  color: #8b6d80;
  margin-bottom: 6px;
  padding-left: 40px;
}
.exp-desc {
  font-size: 0.82rem;
  color: #6b4d62;
  line-height: 1.5;
  padding-left: 40px;
}

/* ========== DESKTOP TIMELINE ========== */
.experience-desktop {
  display: none;
}

/* Tablet+ */
@media (min-width: 640px) {
  .experience-section {
    padding: 70px 24px;
  }
  .section-title {
    font-size: 1.6rem;
    margin-bottom: 40px;
  }
}

/* Desktop */
@media (min-width: 768px) {
  .experience-mobile {
    display: none;
  }
  .experience-desktop {
    display: block;
  }

  .timeline {
    position: relative;
    padding: 20px 0;
  }
  .timeline-line {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, #ffb8d4, #ff69b4, #ffb8d4);
    transform: translateX(-50%);
    border-radius: 2px;
  }
  .timeline-item {
    position: relative;
    margin-bottom: 32px;
    width: 50%;
  }
  .timeline-item.left {
    left: 0;
    padding-right: 40px;
    text-align: right;
  }
  .timeline-item.right {
    left: 50%;
    padding-left: 40px;
  }
  .timeline-dot {
    position: absolute;
    top: 0;
    width: 40px;
    height: 40px;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 16px rgba(255, 105, 180, 0.15);
    z-index: 2;
    color: #e64997;
  }
  .timeline-item.left .timeline-dot {
    right: -20px;
  }
  .timeline-item.right .timeline-dot {
    left: -20px;
  }
  .timeline-card {
    background: white;
    border-radius: 14px;
    padding: 18px 20px;
    box-shadow: 0 6px 20px rgba(255, 105, 180, 0.05);
    transition: transform 0.3s ease;
  }
  .timeline-card:hover {
    transform: translateY(-3px);
  }
  .timeline-date {
    font-size: 0.75rem;
    color: #ff69b4;
    font-weight: 600;
  }
  .timeline-title {
    font-size: 1rem;
    font-weight: 700;
    color: #4a2040;
    margin: 2px 0;
  }
  .timeline-place {
    font-size: 0.8rem;
    color: #8b6d80;
    margin-bottom: 4px;
  }
  .timeline-desc {
    font-size: 0.82rem;
    color: #6b4d62;
    line-height: 1.5;
  }
}

@media (min-width: 1024px) {
  .section-title {
    font-size: 1.8rem;
  }
}
</style>
