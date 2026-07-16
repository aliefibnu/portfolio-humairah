<template>
  <section id="hero" class="hero-section">
    <div class="hero-content">
      <!-- Floating flowers -->
      <div class="floating-flower flower-1">🌸</div>
      <div class="floating-flower flower-2">🌷</div>
      <div class="floating-flower flower-3">🪷</div>
      <div class="floating-flower flower-4">🌺</div>
      <div class="floating-flower flower-5">💮</div>
      <div class="floating-flower flower-6">🌼</div>
      <div class="floating-flower flower-7">🩷</div>
      <div class="floating-flower flower-8">✨</div>

      <!-- Sparkle dots -->
      <div
        v-for="i in 20"
        :key="'sparkle-' + i"
        class="sparkle-dot"
        :style="randomSparkleStyle()"
      >
        ✨
      </div>

      <div class="hero-grid">
        <!-- Photo -->
        <div class="hero-photo-wrapper">
          <div class="photo-frame">
            <div class="photo-crown">👑</div>
            <img :src="heroData.photoPath" alt="Humairah" class="hero-photo" />
          </div>
          <div class="photo-sparkles">
            <span
              v-for="i in 8"
              :key="'ps-' + i"
              class="photo-sparkle"
              :style="randomPhotoSparkleStyle()"
              >✨</span
            >
          </div>
        </div>

        <!-- Text -->
        <div class="hero-text">
          <div class="hero-badge">
            <span class="badge-dot"></span> Welcome to my kingdom 👑
          </div>
          <h1 class="hero-name">
            <span class="hero-greeting">{{ heroData.greeting }}</span>
            <span class="hero-name-main">
              <span class="typewriter-text">{{ displayedName }}</span>
              <span class="cursor-blink">|</span>
            </span>
          </h1>
          <p class="hero-role">{{ displayedRole }}</p>
          <p class="hero-subtitle">{{ heroData.subtitle }}</p>
          <div class="hero-buttons">
            <button @click="$emit('scroll-to', 'contact')" class="btn-primary">
              💌 Kenalan Yuk!
            </button>
            <button
              @click="$emit('scroll-to', 'portfolio')"
              class="btn-secondary"
            >
              🌟 Lihat Prestasiku
            </button>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-indicator" @click="$emit('scroll-to', 'about')">
        <span class="scroll-text">scroll pelan-pelan yaa</span>
        <span class="scroll-arrow">˅</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import confetti from "canvas-confetti";
import { heroData } from "../data/portfolioData.js";

defineEmits(["scroll-to"]);

const displayedName = ref("");
const displayedRole = ref("");

function randomSparkleStyle() {
  return {
    left: Math.random() * 100 + "%",
    top: Math.random() * 100 + "%",
    animationDelay: Math.random() * 5 + "s",
    fontSize: Math.random() * 12 + 6 + "px",
  };
}

function randomPhotoSparkleStyle() {
  const angle = Math.random() * 360;
  const distance = Math.random() * 60 + 30;
  const delay = Math.random() * 3;
  return {
    "--angle": angle + "deg",
    "--distance": distance + "px",
    animationDelay: delay + "s",
  };
}

async function startTypewriter() {
  for (let i = 0; i < heroData.name.length; i++) {
    displayedName.value = heroData.name.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, 120));
  }
  await new Promise((r) => setTimeout(r, 800));

  for (let i = 0; i < heroData.fullRole.length; i++) {
    displayedRole.value = heroData.fullRole.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, 40));
  }

  setTimeout(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ffb8d4", "#ff69b4", "#ffc0cb", "#ff1493", "#fff"],
    });
  }, 500);
}

onMounted(() => {
  startTypewriter();
  setTimeout(() => {
    confetti({
      particleCount: 50,
      spread: 100,
      origin: { y: 0.3, x: 0.5 },
      colors: ["#ffb8d4", "#ff69b4", "#ffc0cb", "#ff1493", "#ffd1e8"],
    });
  }, 1500);
});
</script>

<style scoped>
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 24px;
  position: relative;
}
.hero-content {
  text-align: center;
  position: relative;
}

/* Floating flowers */
.floating-flower {
  position: absolute;
  font-size: 2rem;
  opacity: 0.6;
  pointer-events: none;
  animation: floatFlower 6s ease-in-out infinite;
}
.flower-1 {
  top: 5%;
  left: 5%;
  animation-delay: 0s;
  font-size: 2.5rem;
}
.flower-2 {
  top: 10%;
  right: 8%;
  animation-delay: 1s;
  font-size: 2rem;
}
.flower-3 {
  bottom: 20%;
  left: 3%;
  animation-delay: 2s;
  font-size: 1.8rem;
}
.flower-4 {
  bottom: 15%;
  right: 5%;
  animation-delay: 0.5s;
  font-size: 2.2rem;
}
.flower-5 {
  top: 40%;
  left: 2%;
  animation-delay: 3s;
  font-size: 1.5rem;
}
.flower-6 {
  top: 35%;
  right: 3%;
  animation-delay: 1.5s;
  font-size: 1.6rem;
}
.flower-7 {
  bottom: 35%;
  left: 8%;
  animation-delay: 2.5s;
  font-size: 1.4rem;
}
.flower-8 {
  top: 50%;
  right: 2%;
  animation-delay: 0.8s;
  font-size: 1.7rem;
}

.sparkle-dot {
  position: absolute;
  pointer-events: none;
  animation: sparkleFloat 3s ease-in-out infinite;
  opacity: 0.7;
}

/* Hero grid */
.hero-grid {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  flex-wrap: wrap;
}

/* Photo */
.hero-photo-wrapper {
  position: relative;
}
.photo-frame {
  position: relative;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  padding: 8px;
  background: linear-gradient(45deg, #ffb8d4, #ff69b4, #ffb8d4, #ff85b3);
  background-size: 300% 300%;
  animation: gradientShift 4s ease infinite;
  box-shadow:
    0 0 40px rgba(255, 105, 180, 0.3),
    0 0 80px rgba(255, 105, 180, 0.15);
}
.photo-crown {
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 2rem;
  z-index: 3;
  animation: crownBounce 2s ease-in-out infinite;
}
.hero-photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid white;
}
.photo-sparkles {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
}
.photo-sparkle {
  position: absolute;
  font-size: 1rem;
  animation: photoSparkleOrbit 3s linear infinite;
}

/* Hero text */
.hero-text {
  text-align: left;
  max-width: 500px;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ffe8f2;
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 0.9rem;
  color: #c2317a;
  font-weight: 500;
  margin-bottom: 16px;
}
.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff69b4;
  animation: pulse 2s ease-in-out infinite;
}
.hero-name {
  font-size: 2.8rem;
  font-weight: 800;
  margin-bottom: 8px;
  line-height: 1.3;
}
.hero-greeting {
  display: block;
  font-size: 1.2rem;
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
}
.hero-role {
  font-size: 1.1rem;
  color: #6b4d62;
  margin-bottom: 8px;
  min-height: 1.5em;
}
.hero-subtitle {
  font-size: 0.95rem;
  color: #8b6d80;
  margin-bottom: 24px;
  line-height: 1.6;
}
.hero-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.btn-primary {
  background: linear-gradient(135deg, #ff69b4, #ff85b3);
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(255, 105, 180, 0.3);
  font-family: inherit;
}
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(255, 105, 180, 0.4);
}
.btn-secondary {
  background: white;
  color: #e64997;
  border: 2px solid #ffb8d4;
  padding: 14px 28px;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
}
.btn-secondary:hover {
  background: #fff5f9;
  transform: translateY(-3px);
  border-color: #ff69b4;
}

/* Scroll indicator */
.scroll-indicator {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  animation: scrollHint 2s ease-in-out infinite;
}
.scroll-text {
  font-size: 0.75rem;
  color: #8b6d80;
  margin-bottom: 4px;
}
.scroll-arrow {
  font-size: 1.5rem;
  color: #ff85b3;
}

/* Keyframes */
@keyframes floatFlower {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  25% {
    transform: translateY(-20px) rotate(5deg);
  }
  50% {
    transform: translateY(-10px) rotate(-3deg);
  }
  75% {
    transform: translateY(-25px) rotate(2deg);
  }
}
@keyframes sparkleFloat {
  0%,
  100% {
    transform: translateY(0) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-15px) scale(1.5);
    opacity: 0.8;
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
    transform: translateX(-50%) translateY(-8px);
  }
}
@keyframes photoSparkleOrbit {
  0% {
    transform: rotate(var(--angle)) translateX(var(--distance)) scale(0);
    opacity: 0;
  }
  20% {
    transform: rotate(var(--angle)) translateX(var(--distance)) scale(1);
    opacity: 1;
  }
  80% {
    transform: rotate(calc(var(--angle) + 360deg)) translateX(var(--distance))
      scale(1);
    opacity: 1;
  }
  100% {
    transform: rotate(calc(var(--angle) + 360deg)) translateX(var(--distance))
      scale(0);
    opacity: 0;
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
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
@keyframes scrollHint {
  0%,
  100% {
    opacity: 0.6;
    transform: translateX(-50%) translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateX(-50%) translateY(10px);
  }
}

@media (max-width: 768px) {
  .hero-grid {
    flex-direction: column;
    gap: 30px;
  }
  .hero-text {
    text-align: center;
  }
  .hero-buttons {
    justify-content: center;
  }
  .hero-name {
    font-size: 2rem;
  }
}
</style>
