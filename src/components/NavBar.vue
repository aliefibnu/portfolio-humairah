<template>
  <nav
    class="fixed-nav"
    :class="{ scrolled: isScrolled, 'menu-open': mobileMenuOpen }"
  >
    <div class="nav-inner">
      <span class="nav-logo">
        <Icon icon="ph:crown-fill" width="20" height="20" class="logo-icon" />
        Humairah
      </span>

      <!-- Desktop Links -->
      <div class="nav-links desktop">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="scrollToSection(item.id)"
          class="nav-link"
        >
          <Icon :icon="item.icon" width="16" height="16" />
          {{ item.label }}
        </button>
      </div>

      <!-- Mobile Toggle -->
      <button
        class="mobile-toggle"
        @click="mobileMenuOpen = !mobileMenuOpen"
        aria-label="Toggle menu"
      >
        <Icon
          :icon="mobileMenuOpen ? 'ph:x-bold' : 'ph:list-bold'"
          width="24"
          height="24"
        />
      </button>
    </div>

    <!-- Mobile Links -->
    <Transition name="slide">
      <div v-if="mobileMenuOpen" class="nav-links mobile">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="
            scrollToSection(item.id);
            mobileMenuOpen = false;
          "
          class="nav-link"
        >
          <Icon :icon="item.icon" width="18" height="18" />
          {{ item.label }}
        </button>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Icon } from "@iconify/vue";
import { navItems } from "../data/portfolioData.js";

const emit = defineEmits(["scroll-to"]);
const isScrolled = ref(false);
const mobileMenuOpen = ref(false);

function scrollToSection(id) {
  emit("scroll-to", id);
}

function handleScroll() {
  isScrolled.value = window.scrollY > 50;
}

function handleClickOutside(e) {
  if (!e.target.closest(".fixed-nav")) {
    mobileMenuOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
  document.addEventListener("click", handleClickOutside);
});
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
.fixed-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 10px 0;
  transition: all 0.3s ease;
  background: transparent;
}
.fixed-nav.scrolled {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 2px 20px rgba(255, 105, 180, 0.08);
  padding: 6px 0;
}
.fixed-nav.menu-open {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
}
.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.nav-logo {
  font-size: 1.1rem;
  font-weight: 700;
  color: #e64997;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.logo-icon {
  color: #f0c060;
}

/* Desktop */
.nav-links.desktop {
  display: flex;
  gap: 2px;
}
.nav-link {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 0.82rem;
  color: #6b4d62;
  transition: all 0.25s ease;
  white-space: nowrap;
  font-weight: 500;
  font-family: inherit;
  display: flex;
  align-items: center;
  gap: 5px;
}
.nav-link:hover {
  background: #ffe8f2;
  color: #e64997;
  transform: translateY(-1px);
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #e64997;
  padding: 6px;
}

/* Mobile Menu */
.nav-links.mobile {
  display: flex;
  flex-direction: column;
  padding: 12px 20px 20px;
  gap: 4px;
  background: rgba(255, 255, 255, 0.98);
  border-bottom: 1px solid #ffe8f2;
}
.nav-links.mobile .nav-link {
  padding: 12px 16px;
  font-size: 0.9rem;
  justify-content: flex-start;
  border-radius: 12px;
}

/* Slide Transition */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 768px) {
  .nav-links.desktop {
    display: none;
  }
  .mobile-toggle {
    display: block;
  }
}
</style>
