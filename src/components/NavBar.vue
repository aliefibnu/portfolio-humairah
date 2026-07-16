<template>
  <nav class="fixed-nav" :class="{ scrolled: isScrolled }">
    <div class="nav-inner">
      <span class="nav-logo">👑 Humairah</span>
      <div class="nav-links">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="$emit('scroll-to', item.id)"
          class="nav-link"
        >
          {{ item.icon }} {{ item.label }}
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { navItems } from "../data/portfolioData.js";

defineEmits(["scroll-to"]);

const isScrolled = ref(false);

function handleScroll() {
  isScrolled.value = window.scrollY > 50;
}

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>

<style scoped>
.fixed-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 12px 0;
  transition: all 0.4s ease;
  background: transparent;
}
.fixed-nav.scrolled {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 4px 30px rgba(255, 105, 180, 0.1);
  padding: 8px 0;
}
.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.nav-logo {
  font-size: 1.2rem;
  font-weight: 700;
  color: #e64997;
  letter-spacing: 0.5px;
}
.nav-links {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.nav-link {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  color: #6b4d62;
  transition: all 0.3s ease;
  white-space: nowrap;
  font-weight: 500;
  font-family: inherit;
}
.nav-link:hover {
  background: #ffe8f2;
  color: #e64997;
  transform: translateY(-2px);
}
@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
}
</style>
