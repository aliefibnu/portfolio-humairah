<template>
  <section id="hero" class="hero-section">
    <div class="hero-content">
      <!-- Floating elements - fewer on mobile -->
      <div class="floating-flower flower-1">✦</div>
      <div class="floating-flower flower-2">✧</div>
      <div class="floating-flower flower-3">✿</div>
      <div class="floating-flower flower-4">❋</div>

      <!-- Sparkle dots - fewer -->
      <div
        v-for="i in 12"
        :key="'sparkle-' + i"
        class="sparkle-dot"
        :style="randomSparkleStyle()"
      ></div>

      <div class="hero-grid">
        <!-- Photo -->
        <div class="hero-photo-wrapper">
          <div class="photo-frame">
            <div class="photo-crown">
              <Icon
                icon="ph:crown-fill"
                width="32"
                height="32"
                color="#f0c060"
              />
            </div>
            <img :src="heroData.photoPath" alt="Humairah" class="hero-photo" />
          </div>
        </div>

        <!-- Text -->
        <div class="hero-text">
          <div class="hero-badge">
            <Icon icon="ph:sparkle-fill" width="14" height="14" />
            Welcome to my kingdom
          </div>
          <h1 class="hero-name">
            <span class="hero-greeting">{{ heroData.greeting }}</span>
            <span class="hero-name-main">
              <span class="typewriter-text">{{ displayedName }}</span>
              <span class="cursor-blink" v-if="isTypingName">|</span>
            </span>
          </h1>
          <p class="hero-role">
            {{ displayedRole }}
            <span class="cursor-blink" v-if="isTypingRole && !isTypingName"
              >|</span
            >
          </p>
          <p class="hero-subtitle">{{ heroData.subtitle }}</p>
          <div class="hero-buttons">
            <button @click="$emit('scroll-to', 'contact')" class="btn-primary">
              <Icon icon="ph:envelope-fill" width="18" height="18" />
              Kenalan Yuk!
            </button>
            <button
              @click="$emit('scroll-to', 'portfolio')"
              class="btn-secondary"
            >
              <Icon icon="ph:trophy-fill" width="18" height="18" />
              Lihat Prestasi
            </button>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-indicator" @click="$emit('scroll-to', 'about')">
        <span class="scroll-text">scroll pelan-pelan yaa</span>
        <Icon
          icon="ph:caret-down-bold"
          width="20"
          height="20"
          class="scroll-arrow-icon"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { Icon } from "@iconify/vue";
import confetti from "canvas-confetti";
import { heroData } from "../data/portfolioData.js";

defineEmits(["scroll-to"]);

const displayedName = ref("");
const displayedRole = ref("");
const isTypingName = ref(true);
const isTypingRole = ref(false);

function randomSparkleStyle() {
  return {
    left: Math.random() * 100 + "%",
    top: Math.random() * 100 + "%",
    animationDelay: Math.random() * 5 + "s",
    width: Math.random() * 8 + 3 + "px",
    height: Math.random() * 8 + 3 + "px",
  };
}

async function startTypewriter() {
  // Type name
  isTypingName.value = true;
  for (let i = 0; i < heroData.name.length; i++) {
    displayedName.value = heroData.name.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, 120));
  }
  isTypingName.value = false;
  await new Promise((r) => setTimeout(r, 600));

  // Type role
  isTypingRole.value = true;
  for (let i = 0; i < heroData.fullRole.length; i++) {
    displayedRole.value = heroData.fullRole.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, 35));
  }
  isTypingRole.value = false;

  // Confetti
  setTimeout(() => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.5 },
      colors: ["#ffb8d4", "#ff69b4", "#ffc0cb", "#ff1493", "#fff"],
      disableForReducedMotion: true,
    });
  }, 400);
}

onMounted(() => {
  startTypewriter();
  // Initial small confetti
  setTimeout(() => {
    confetti({
      particleCount: 30,
      spread: 80,
      origin: { y: 0.2, x: 0.5 },
      colors: ["#ffb8d4", "#ff69b4", "#ffd1e8"],
      disableForReducedMotion: true,
    });
  }, 1200);
});
</script>

<style scoped>
.hero-section {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 70px 20px 40px;
  position: relative;
  overflow: hidden;
}
.hero-content {
  text-align: center;
  position: relative;
  width: 100%;
  max-width: 1000px;
}

/* Floating */
.floating-flower {
  position: absolute;
  font-size: 1.5rem;
  opacity: 0.3;
  pointer-events: none;
  animation: floatFlower 6s ease-in-out infinite;
  color: #ffb8d4;
}
.flower-1 {
  top: 8%;
  left: 5%;
  animation-delay: 0s;
  font-size: 1.8rem;
}
.flower-2 {
  top: 15%;
  right: 8%;
  animation-delay: 1.5s;
  font-size: 1.4rem;
}
.flower-3 {
  bottom: 25%;
  left: 3%;
  animation-delay: 3s;
  font-size: 1.3rem;
}
.flower-4 {
  bottom: 20%;
  right: 5%;
  animation-delay: 0.8s;
  font-size: 1.6rem;
}

.sparkle-dot {
  position: absolute;
  pointer-events: none;
  background: #ffb8d4;
  border-radius: 50%;
  animation: sparkleFloat 3s ease-in-out infinite;
  opacity: 0.5;
}

/* Grid - mobile first */
.hero-grid {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
}

/* Photo - mobile first */
.hero-photo-wrapper {
  position: relative;
}
.photo-frame {
  position: relative;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  padding: 6px;
  background: linear-gradient(45deg, #ffb8d4, #ff69b4, #ffb8d4, #ff85b3);
  background-size: 300% 300%;
  animation: gradientShift 4s ease infinite;
  box-shadow:
    0 0 30px rgba(255, 105, 180, 0.25),
    0 0 60px rgba(255, 105, 180, 0.1);
}
.photo-crown {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  animation: crownBounce 2s ease-in-out infinite;
}
.hero-photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid white;
}

/* Text - mobile first */
.hero-text {
  text-align: center;
  max-width: 100%;
  padding: 0 10px;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffe8f2;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  color: #c2317a;
  font-weight: 500;
  margin-bottom: 14px;
}
.hero-name {
  font-size: 1.8rem;
  font-weight: 800;
  margin-bottom: 6px;
  line-height: 1.3;
}
.hero-greeting {
  display: block;
  font-size: 1rem;
  color: #6b4d62;
  font-weight: 500;
}
.hero-name-main {
  color: #e64997;
  display: inline-block;
}
.typewriter-text {
  background: linear-gradient(45deg, #e64997, #ff69b4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.cursor-blink {
  color: #ff69b4;
  animation: blink 0.8s step-end infinite;
  font-weight: 300;
}
.hero-role {
  font-size: 0.85rem;
  color: #6b4d62;
  margin-bottom: 6px;
  min-height: 1.4em;
  line-height: 1.5;
}
.hero-subtitle {
  font-size: 0.85rem;
  color: #8b6d80;
  margin-bottom: 20px;
  line-height: 1.5;
}
.hero-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
}

/* Buttons */
.btn-primary,
.btn-secondary {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px 22px;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
  border: none;
}
.btn-primary {
  background: linear-gradient(135deg, #ff69b4, #ff85b3);
  color: white;
  box-shadow: 0 6px 20px rgba(255, 105, 180, 0.25);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(255, 105, 180, 0.35);
}
.btn-secondary {
  background: white;
  color: #e64997;
  border: 1.5px solid #ffb8d4;
}
.btn-secondary:hover {
  background: #fff5f9;
  transform: translateY(-2px);
}

/* Scroll indicator */
.scroll-indicator {
  position: absolute;
  bottom: -60px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  animation: scrollHint 2s ease-in-out infinite;
}
.scroll-text {
  font-size: 0.7rem;
  color: #8b6d80;
  margin-bottom: 2px;
}
.scroll-arrow-icon {
  color: #ff85b3;
}

/* Keyframes */
@keyframes floatFlower {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-15px) rotate(5deg);
  }
}
@keyframes sparkleFloat {
  0%,
  100% {
    transform: translateY(0) scale(0.8);
    opacity: 0.2;
  }
  50% {
    transform: translateY(-10px) scale(1.3);
    opacity: 0.7;
  }
}
@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
@keyframes crownBounce {
  0%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(-6px);
  }
}
@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
@keyframes scrollHint {
  0%,
  100% {
    opacity: 0.5;
    transform: translateX(-50%) translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateX(-50%) translateY(6px);
  }
}

/* Tablet & Desktop */
@media (min-width: 640px) {
  .hero-grid {
    flex-direction: row;
    gap: 50px;
  }
  .hero-text {
    text-align: left;
    max-width: 450px;
    padding: 0;
  }
  .hero-buttons {
    justify-content: flex-start;
  }
  .hero-name {
    font-size: 2.5rem;
  }
  .photo-frame {
    width: 220px;
    height: 220px;
  }
}
@media (min-width: 1024px) {
  .hero-name {
    font-size: 2.8rem;
  }
  .photo-frame {
    width: 250px;
    height: 250px;
  }
  .hero-role {
    font-size: 1rem;
  }
  .hero-subtitle {
    font-size: 0.95rem;
  }
}
</style>
