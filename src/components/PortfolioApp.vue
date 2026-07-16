<template>
  <div class="portfolio-container">
    <SparkleCanvas />
    <NavBar @scroll-to="scrollTo" />
    <main>
      <HeroSection @scroll-to="scrollTo" />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <FunFactsSection />
      <QuoteSection />
      <ContactSection />
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import SparkleCanvas from "./SparkleCanvas.vue";
import NavBar from "./NavBar.vue";
import HeroSection from "./HeroSection.vue";
import AboutSection from "./AboutSection.vue";
import SkillsSection from "./SkillsSection.vue";
import ExperienceSection from "./ExperienceSection.vue";
import FunFactsSection from "./FunFactsSection.vue";
import QuoteSection from "./QuoteSection.vue";
import ContactSection from "./ContactSection.vue";
import FooterSection from "./FooterSection.vue";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
</script>

<style>
/* Global styles */
.portfolio-container {
  font-family:
    "Poppins",
    "Segoe UI",
    system-ui,
    -apple-system,
    sans-serif;
  background: linear-gradient(
    180deg,
    #fff5f9 0%,
    #ffe8f2 30%,
    #fff5f9 60%,
    #ffe8f2 100%
  );
  color: #4a2040;
  overflow-x: hidden;
  position: relative;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Focus visible for accessibility */
.portfolio-container :focus-visible {
  outline: 2px solid #ff69b4;
  outline-offset: 2px;
  border-radius: 4px;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .portfolio-container *,
  .portfolio-container *::before,
  .portfolio-container *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
