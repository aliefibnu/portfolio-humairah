<template>
  <section id="experience" class="experience-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <span class="title-icon">💼</span> Pengalaman Kerja
          <span class="title-icon">💼</span>
        </h2>
      </ScrollReveal>
      <div class="timeline">
        <div class="timeline-line"></div>
        <ScrollReveal
          v-for="(exp, index) in experiencesData"
          :key="index"
          :delay="index * 200"
        >
          <div
            class="timeline-item"
            :class="index % 2 === 0 ? 'left' : 'right'"
          >
            <div class="timeline-dot">
              <span>{{ exp.icon }}</span>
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
  </section>
</template>

<script setup>
import { experiencesData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.experience-section {
  padding: 80px 24px;
  background: linear-gradient(180deg, #ffe8f2, #fff5f9);
}
.section-inner {
  max-width: 700px;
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
  margin-bottom: 40px;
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
  width: 44px;
  height: 44px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(255, 105, 180, 0.2);
  z-index: 2;
  font-size: 1.2rem;
}
.timeline-item.left .timeline-dot {
  right: -22px;
}
.timeline-item.right .timeline-dot {
  left: -22px;
}
.timeline-card {
  background: white;
  border-radius: 16px;
  padding: 20px 24px;
  box-shadow: 0 8px 25px rgba(255, 105, 180, 0.06);
  transition: transform 0.3s ease;
}
.timeline-card:hover {
  transform: translateY(-4px);
}
.timeline-date {
  font-size: 0.8rem;
  color: #ff69b4;
  font-weight: 600;
}
.timeline-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #4a2040;
  margin: 4px 0;
}
.timeline-place {
  font-size: 0.85rem;
  color: #8b6d80;
  margin-bottom: 6px;
}
.timeline-desc {
  font-size: 0.85rem;
  color: #6b4d62;
  line-height: 1.5;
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
  .timeline-line {
    left: 22px;
  }
  .timeline-item.left,
  .timeline-item.right {
    left: 0;
    width: 100%;
    padding-left: 60px;
    padding-right: 0;
    text-align: left;
  }
  .timeline-item.left .timeline-dot,
  .timeline-item.right .timeline-dot {
    left: 0;
    right: auto;
  }
}
</style>
