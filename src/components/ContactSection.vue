<template>
  <section id="contact" class="contact-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <span class="title-icon">💌</span> Kirim Pesan
          <span class="title-icon">💌</span>
        </h2>
      </ScrollReveal>
      <ScrollReveal :delay="200">
        <div class="contact-card">
          <p class="contact-intro">{{ contactData.intro }}</p>
          <div class="contact-links">
            <template v-for="(link, index) in contactData.links" :key="index">
              <a
                v-if="link.active"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-link active"
              >
                <span class="contact-icon">{{ link.icon }}</span>
                <span class="contact-label">{{ link.label }}</span>
                <span class="contact-value">{{ link.value }}</span>
                <span class="contact-badge">{{ link.badge }}</span>
              </a>
              <div v-else class="contact-link disabled">
                <span class="contact-icon">{{ link.icon }}</span>
                <span class="contact-label">{{ link.label }}</span>
                <span class="contact-value">{{ link.value }}</span>
                <span class="contact-badge soon">{{ link.badge }}</span>
              </div>
            </template>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script setup>
import { contactData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.contact-section {
  padding: 80px 24px 100px;
  background: linear-gradient(180deg, #fff5f9, #ffe8f2);
}
.section-inner {
  max-width: 600px;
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
.contact-card {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(255, 105, 180, 0.08);
  text-align: center;
}
.contact-intro {
  font-size: 1.05rem;
  color: #6b4d62;
  margin-bottom: 32px;
}
.contact-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.contact-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  border-radius: 16px;
  text-decoration: none;
  transition: all 0.3s ease;
}
.contact-link.active {
  background: linear-gradient(135deg, #dcf8c6, #e8f5e9);
  color: #4a2040;
  cursor: pointer;
}
.contact-link.active:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 200, 0, 0.15);
}
.contact-link.disabled {
  background: #f5f5f5;
  color: #b0b0b0;
  cursor: not-allowed;
  opacity: 0.7;
}
.contact-icon {
  font-size: 1.8rem;
}
.contact-label {
  font-weight: 600;
  font-size: 0.9rem;
  min-width: 80px;
  text-align: left;
}
.contact-value {
  flex: 1;
  font-size: 0.85rem;
  text-align: left;
}
.contact-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
}
.contact-link.active .contact-badge {
  background: #25d366;
  color: white;
}
.contact-badge.soon {
  background: #e0e0e0;
  color: #888;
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
