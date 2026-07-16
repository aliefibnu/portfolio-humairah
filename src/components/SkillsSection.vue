<template>
  <section id="skills" class="skills-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <span class="title-icon">🪄</span> Keahlianku
          <span class="title-icon">🪄</span>
        </h2>
      </ScrollReveal>
      <div class="skills-grid">
        <ScrollReveal
          v-for="(skill, index) in skillsData"
          :key="skill.name"
          :delay="index * 100"
        >
          <div class="skill-card">
            <div class="skill-icon-wrapper">
              <span class="skill-icon">{{ skill.icon }}</span>
              <div class="skill-level-ring">
                <svg viewBox="0 0 36 36" class="circular-chart">
                  <path
                    class="circle-bg"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    class="circle-fill"
                    :stroke-dasharray="skill.level + ', 100'"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    :class="'color-' + (index % 4)"
                  />
                </svg>
                <span class="skill-percentage">{{ skill.level }}%</span>
              </div>
            </div>
            <h3 class="skill-name">{{ skill.name }}</h3>
            <p class="skill-desc">{{ skill.desc }}</p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script setup>
import { skillsData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.skills-section {
  padding: 80px 24px;
  background: linear-gradient(180deg, #fff5f9, #ffe8f2);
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
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
}
.skill-card {
  background: white;
  border-radius: 20px;
  padding: 28px 20px;
  text-align: center;
  box-shadow: 0 8px 30px rgba(255, 105, 180, 0.06);
  transition: all 0.4s ease;
}
.skill-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 40px rgba(255, 105, 180, 0.15);
}
.skill-icon-wrapper {
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
}
.skill-icon {
  font-size: 2rem;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
}
.skill-level-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.circular-chart {
  width: 100%;
  height: 100%;
}
.circle-bg {
  fill: none;
  stroke: #ffe8f2;
  stroke-width: 2.8;
}
.circle-fill {
  fill: none;
  stroke-width: 2.8;
  stroke-linecap: round;
  transition: stroke-dasharray 1s ease;
}
.color-0 {
  stroke: #ff69b4;
}
.color-1 {
  stroke: #ff85b3;
}
.color-2 {
  stroke: #ffb8d4;
}
.color-3 {
  stroke: #e64997;
}
.skill-percentage {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 0.7rem;
  font-weight: 700;
  color: #e64997;
  opacity: 0;
}
.skill-name {
  font-weight: 600;
  color: #4a2040;
  margin-bottom: 6px;
}
.skill-desc {
  font-size: 0.8rem;
  color: #8b6d80;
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
}
</style>
