<template>
  <section id="contact" class="contact-section">
    <div class="section-inner">
      <ScrollReveal>
        <h2 class="section-title">
          <Icon
            icon="ph:envelope-duotone"
            width="28"
            height="28"
            class="title-icon-left"
          />
          Kirim Pesan
          <Icon
            icon="ph:envelope-duotone"
            width="28"
            height="28"
            class="title-icon-right"
          />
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
                <Icon
                  :icon="link.icon"
                  width="28"
                  height="28"
                  class="contact-icon"
                />
                <div class="contact-info">
                  <span class="contact-label">{{ link.label }}</span>
                  <span class="contact-value">{{ link.value }}</span>
                </div>
                <span class="contact-badge">{{ link.badge }}</span>
              </a>
              <div v-else class="contact-link disabled">
                <Icon
                  :icon="link.icon"
                  width="28"
                  height="28"
                  class="contact-icon"
                />
                <div class="contact-info">
                  <span class="contact-label">{{ link.label }}</span>
                  <span class="contact-value">{{ link.value }}</span>
                </div>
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
import { Icon } from "@iconify/vue";
import { contactData } from "../data/portfolioData.js";
import ScrollReveal from "./ScrollReveal.vue";
</script>

<style scoped>
.contact-section {
  padding: 60px 16px 80px;
  background: linear-gradient(180deg, #fff5f9, #ffe8f2);
}
.section-inner {
  max-width: 550px;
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
.contact-card {
  background: white;
  border-radius: 20px;
  padding: 24px 18px;
  box-shadow: 0 8px 30px rgba(255, 105, 180, 0.06);
  text-align: center;
}
.contact-intro {
  font-size: 0.9rem;
  color: #6b4d62;
  margin-bottom: 24px;
  line-height: 1.5;
}
.contact-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Link items */
.contact-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  text-decoration: none;
  transition: all 0.25s ease;
  text-align: left;
}
.contact-link.active {
  background: #e8f5e9;
  color: #4a2040;
  cursor: pointer;
}
.contact-link.active:active {
  transform: scale(0.98);
}
.contact-link.disabled {
  background: #f5f5f5;
  color: #b0b0b0;
  cursor: not-allowed;
  opacity: 0.7;
}
.contact-icon {
  color: inherit;
  flex-shrink: 0;
}
.contact-link.active .contact-icon {
  color: #25d366;
}
.contact-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.contact-label {
  font-weight: 600;
  font-size: 0.85rem;
}
.contact-value {
  font-size: 0.78rem;
  opacity: 0.8;
}
.contact-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.68rem;
  font-weight: 600;
  flex-shrink: 0;
}
.contact-link.active .contact-badge {
  background: #25d366;
  color: white;
}
.contact-badge.soon {
  background: #e0e0e0;
  color: #888;
}

/* Tablet */
@media (min-width: 640px) {
  .contact-section {
    padding: 70px 24px 90px;
  }
  .section-title {
    font-size: 1.6rem;
    margin-bottom: 40px;
  }
  .contact-card {
    padding: 32px 28px;
    border-radius: 24px;
  }
}

/* Desktop */
@media (min-width: 768px) {
  .contact-link.active:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 200, 0, 0.12);
  }
}

@media (min-width: 1024px) {
  .section-title {
    font-size: 1.8rem;
  }
}
</style>
