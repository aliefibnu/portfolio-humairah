<template>
  <div class="portfolio-container" ref="containerRef">
    <!-- ==================== SPARKLE CANVAS ==================== -->
    <canvas ref="sparkleCanvas" class="sparkle-canvas"></canvas>

    <!-- ==================== NAVIGATION ==================== -->
    <nav class="fixed-nav" :class="{ scrolled: isScrolled }">
      <div class="nav-inner">
        <span class="nav-logo">👑 Humairah</span>
        <div class="nav-links">
          <button
            v-for="item in navItems"
            :key="item.id"
            @click="scrollTo(item.id)"
            class="nav-link"
          >
            {{ item.icon }} {{ item.label }}
          </button>
        </div>
      </div>
    </nav>

    <Hero
      :random-sparkle-style="randomSparkleStyle"
      :random-photo-sparkle-style="randomPhotoSparkleStyle"
    />

    <About />

    <Skills :skills="skills" />

    <PortfolioSection :achievements="achievements" />

    <!-- ==================== EXPERIENCE SECTION ==================== -->
    <section id="experience" class="section experience-section">
      <div class="section-inner" ref="expRef">
        <h2 class="section-title reveal">
          <span class="title-icon">💼</span> Pengalaman Kerja
          <span class="title-icon">💼</span>
        </h2>
        <div class="timeline">
          <div class="timeline-line"></div>
          <div
            v-for="(exp, index) in experiences"
            :key="index"
            class="timeline-item reveal"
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
        </div>
      </div>
    </section>

    <!-- ==================== FUN FACTS & HOBBIES ==================== -->
    <section id="funfacts" class="section funfacts-section">
      <div class="section-inner" ref="funRef">
        <h2 class="section-title reveal">
          <span class="title-icon">🎀</span> Fun Facts & Hobi
          <span class="title-icon">🎀</span>
        </h2>
        <div class="funfacts-grid">
          <div
            v-for="(fact, index) in funFacts"
            :key="index"
            class="funfact-card reveal"
            :style="{ transitionDelay: index * 100 + 'ms' }"
          >
            <span class="funfact-icon">{{ fact.icon }}</span>
            <h3 class="funfact-title">{{ fact.title }}</h3>
            <p class="funfact-desc">{{ fact.desc }}</p>
          </div>
        </div>
        <!-- Hobbies -->
        <div class="hobbies-section reveal">
          <h3 class="hobbies-title">🌸 Hal yang Aku Suka 🌸</h3>
          <div class="hobbies-cloud">
            <span
              v-for="(hobby, index) in hobbies"
              :key="index"
              class="hobby-tag"
              :style="{ animationDelay: index * 0.3 + 's' }"
            >
              {{ hobby }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== QUOTE SECTION ==================== -->
    <section class="section quote-section">
      <div class="section-inner reveal" ref="quoteRef">
        <div class="quote-card">
          <span class="quote-mark">"</span>
          <p class="quote-text">
            Setiap perempuan adalah putri di kerajaannya sendiri. Bermimpilah
            setinggi langit, dan biarkan hatimu yang memimpin jalan. ✨👑
          </p>
          <span class="quote-author">— Humairah</span>
        </div>
      </div>
    </section>

    <!-- ==================== CONTACT SECTION ==================== -->
    <section id="contact" class="section contact-section">
      <div class="section-inner" ref="contactRef">
        <h2 class="section-title reveal">
          <span class="title-icon">💌</span> Kirim Pesan
          <span class="title-icon">💌</span>
        </h2>
        <div class="contact-card reveal">
          <p class="contact-intro">
            Mau kenalan, kolaborasi, atau sekadar say hi? Jangan ragu ya! 💕
          </p>
          <div class="contact-links">
            <!-- WhatsApp -->
            <a
              :href="'https://wa.me/' + waNumber"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-link active"
            >
              <span class="contact-icon">💬</span>
              <span class="contact-label">WhatsApp</span>
              <span class="contact-value">+62 853-4884-7199</span>
              <span class="contact-badge">Aktif</span>
            </a>
            <!-- Instagram -->
            <div class="contact-link disabled">
              <span class="contact-icon">📸</span>
              <span class="contact-label">Instagram</span>
              <span class="contact-value">Segera diisi</span>
              <span class="contact-badge soon">Soon</span>
            </div>
            <!-- LinkedIn -->
            <div class="contact-link disabled">
              <span class="contact-icon">💼</span>
              <span class="contact-label">LinkedIn</span>
              <span class="contact-value">Segera diisi</span>
              <span class="contact-badge soon">Soon</span>
            </div>
            <!-- Email -->
            <div class="contact-link disabled">
              <span class="contact-icon">📧</span>
              <span class="contact-label">Email</span>
              <span class="contact-value">Segera diisi</span>
              <span class="contact-badge soon">Soon</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== FOOTER ==================== -->
    <footer class="footer">
      <div class="footer-inner">
        <p class="footer-text">
          Made with 💖 for Humairah — Putri Pelajar Kota Medan ✨👑
        </p>
        <p class="footer-sub">© 2024 Humairah. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import confetti from "canvas-confetti";
import { useScroll, useRafFn } from "@vueuse/core";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./sections/Hero.vue";
import About from "./sections/About.vue";
import Skills from "./sections/Skills.vue";

gsap.registerPlugin(ScrollTrigger);

// ==================== REFS ====================
const containerRef = ref(null);
const sparkleCanvas = ref(null);
const heroRef = ref(null);
const photoRef = ref(null);
const heroTextRef = ref(null);
const aboutRef = ref(null);
const skillsRef = ref(null);
const portfolioRef = ref(null);
const expRef = ref(null);
const funRef = ref(null);
const quoteRef = ref(null);
const contactRef = ref(null);

// ==================== DATA ====================
const navItems = [
  { id: "hero", label: "Home", icon: "🏠" },
  { id: "about", label: "About", icon: "🌸" },
  { id: "skills", label: "Skills", icon: "🪄" },
  { id: "portfolio", label: "Prestasi", icon: "🏆" },
  { id: "experience", label: "Experience", icon: "💼" },
  { id: "funfacts", label: "Fun", icon: "🎀" },
  { id: "contact", label: "Contact", icon: "💌" },
];

// Typewriter effect
const fullName = "Humairah";
const fullRole =
  "Photo & Video Editor | Story Teller | Putri Pelajar Kota Medan 2026 ✨👑";
const displayedName = ref("");
const displayedRole = ref("");
const isScrolled = ref(false);

// Stats
const stats = [
  { number: "2026", label: "Tahun Lulus" },
  { number: "2+", label: "Tahun Pengalaman" },
  { number: "2", label: "Lomba Diikuti" },
  { number: "5+", label: "Keahlian" },
];

// Skills
const skills = [
  {
    name: "CapCut",
    icon: "🎬",
    level: 85,
    desc: "Video editing mobile & desktop",
  },
  { name: "Canva", icon: "🎨", level: 80, desc: "Desain grafis & presentasi" },
  {
    name: "TikTok Studio",
    icon: "📱",
    level: 75,
    desc: "Content creation & editing",
  },
  {
    name: "Story Telling",
    icon: "📖",
    level: 90,
    desc: "Mendongeng & public speaking",
  },
  { name: "Negosiasi", icon: "🤝", level: 70, desc: "Komunikasi & negosiasi" },
];

// Achievements (Portfolio)
const achievements = [
  {
    badge: "👑",
    title: "Putri Pelajar Kota Medan",
    event: "Kota Medan, 2026",
    desc: "Terpilih sebagai Putri Pelajar Kota Medan, sebuah ajang penghargaan seperti Miss Award untuk pelajar berprestasi.",
    tags: ["Public Speaking", "Talent", "Prestasi"],
    result: "🏅 Peserta Terpilih",
    resultClass: "gold",
  },
  {
    badge: "📖",
    title: "Lomba Story Telling",
    event: "Tingkat Regional, 2025",
    desc: "Mengikuti lomba mendongeng dengan membawakan cerita dongeng kerajaan khas Indonesia.",
    tags: ["Story Telling", "Dongeng", "Performance"],
    result: "🌟 Finalis",
    resultClass: "silver",
  },
];

// Experiences
const experiences = [
  {
    icon: "🏪",
    date: "2024",
    title: "Kasir",
    place: "Toko Kelontong B",
    desc: "Melayani pelanggan, mengelola transaksi, dan menjaga inventaris toko selama 6 bulan.",
  },
  {
    icon: "🛒",
    date: "2023",
    title: "Kasir",
    place: "Toko Kelontong A",
    desc: "Pengalaman pertama di dunia retail, belajar melayani pelanggan dan mengelola keuangan toko selama 6 bulan.",
  },
];

// Fun facts
const funFacts = [
  {
    icon: "🎤",
    title: "Jago Public Speaking",
    desc: "Bisa ngomong di depan banyak orang tanpa grogi. Lidahnya emas!",
  },
  {
    icon: "💪",
    title: "Komitmen Tinggi",
    desc: "Pernah bantu ngerjain tugas yang harusnya dikerjakan 4 orang sekaligus!",
  },
  {
    icon: "👸",
    title: "Pencinta Dongeng",
    desc: "Suka banget baca dan dengerin cerita dongeng, apalagi yang tema kerajaan.",
  },
  {
    icon: "💄",
    title: "Makeup Enthusiast",
    desc: "Suka eksperimen sama makeup dan selalu tampil cute!",
  },
];

// Hobbies
const hobbies = [
  "🎨 Menggambar",
  "💄 Makeup",
  "🍳 Masak",
  "📖 Baca Dongeng",
  "🎧 Dengar Cerita",
  "📸 Foto",
  "🎬 Edit Video",
  "🌸 Jalan-jalan",
  "🐱 Kucing",
  "✨ Cantik-cantikan",
];

// WhatsApp
const waNumber = "6285348847199";

// ==================== SPARKLE EFFECT ====================
let sparkleAnimationId = null;
let sparkles = [];

class Sparkle {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random();
    this.fadeSpeed = Math.random() * 0.01 + 0.005;
    this.fading = Math.random() > 0.5;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.fading) {
      this.opacity -= this.fadeSpeed;
      if (this.opacity <= 0) {
        this.fading = false;
      }
    } else {
      this.opacity += this.fadeSpeed;
      if (this.opacity >= 1) {
        this.fading = true;
      }
    }

    // Wrap around
    if (this.x < 0) this.x = this.canvas.width;
    if (this.x > this.canvas.width) this.x = 0;
    if (this.y < 0) this.y = this.canvas.height;
    if (this.y > this.canvas.height) this.y = 0;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = "#ffb8d4";
    ctx.shadowColor = "#ff69b4";
    ctx.shadowBlur = 6;
    ctx.beginPath();
    // Draw star shape
    const spikes = 4;
    const outerRadius = this.size;
    const innerRadius = this.size / 2;
    const cx = this.x;
    const cy = this.y;
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;

    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(
        cx + Math.cos(rot) * outerRadius,
        cy + Math.sin(rot) * outerRadius,
      );
      rot += step;
      ctx.lineTo(
        cx + Math.cos(rot) * innerRadius,
        cy + Math.sin(rot) * innerRadius,
      );
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function initSparkles() {
  if (!sparkleCanvas.value) return;
  const canvas = sparkleCanvas.value;
  const ctx = canvas.getContext("2d");

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  sparkles = Array.from({ length: 60 }, () => new Sparkle(canvas));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparkles.forEach((s) => {
      s.update();
      s.draw(ctx);
    });
    sparkleAnimationId = requestAnimationFrame(animate);
  }
  animate();
}

// ==================== RANDOM STYLES ====================
function randomSparkleStyle() {
  const left = Math.random() * 100;
  const top = Math.random() * 100;
  const delay = Math.random() * 5;
  const size = Math.random() * 12 + 6;
  return {
    left: left + "%",
    top: top + "%",
    animationDelay: delay + "s",
    fontSize: size + "px",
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

// ==================== SCROLL ====================
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

// ==================== TYPEWRITER ====================
async function startTypewriter() {
  // Type name
  for (let i = 0; i < fullName.length; i++) {
    displayedName.value = fullName.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, 120));
  }
  await new Promise((r) => setTimeout(r, 800));

  // Type role
  for (let i = 0; i < fullRole.length; i++) {
    displayedRole.value = fullRole.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, 40));
  }

  // Confetti after typewriter done
  setTimeout(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ffb8d4", "#ff69b4", "#ffc0cb", "#ff1493", "#fff"],
    });
  }, 500);
}

// ==================== SCROLL REVEAL ====================
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
  );

  revealElements.forEach((el) => observer.observe(el));
}

// ==================== LIFECYCLE ====================
onMounted(async () => {
  await nextTick();
  initSparkles();
  startTypewriter();
  initScrollReveal();

  // Track scroll for nav
  window.addEventListener("scroll", () => {
    isScrolled.value = window.scrollY > 50;
  });

  // Initial confetti burst
  setTimeout(() => {
    confetti({
      particleCount: 50,
      spread: 100,
      origin: { y: 0.3, x: 0.5 },
      colors: ["#ffb8d4", "#ff69b4", "#ffc0cb", "#ff1493", "#ffd1e8"],
    });
  }, 1500);
});

onUnmounted(() => {
  if (sparkleAnimationId) cancelAnimationFrame(sparkleAnimationId);
});
</script>

<style scoped>
/* ==================== CSS VARIABLES ==================== */
:root {
  --pink-50: #fff5f9;
  --pink-100: #ffe8f2;
  --pink-200: #ffd1e8;
  --pink-300: #ffb8d4;
  --pink-400: #ff85b3;
  --pink-500: #ff69b4;
  --pink-600: #e64997;
  --pink-700: #c2317a;
  --pink-800: #a02a65;
  --text-dark: #4a2040;
  --text-medium: #6b4d62;
  --text-light: #8b6d80;
  --white: #ffffff;
  --gold: #f0c060;
  --gold-light: #fef3d6;
}

/* ==================== GLOBAL ==================== */
.portfolio-container {
  font-family:
    "Segoe UI",
    "Poppins",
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
  color: var(--text-dark);
  overflow-x: hidden;
  position: relative;
}

/* ==================== SPARKLE CANVAS ==================== */
.sparkle-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

/* ==================== NAVIGATION ==================== */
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
  color: var(--pink-600);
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
  color: var(--text-medium);
  transition: all 0.3s ease;
  white-space: nowrap;
  font-weight: 500;
}
.nav-link:hover {
  background: var(--pink-100);
  color: var(--pink-600);
  transform: translateY(-2px);
}

/* ==================== SECTIONS ==================== */
.section {
  position: relative;
  z-index: 2;
  padding: 80px 24px;
}
.section-inner {
  max-width: 1000px;
  margin: 0 auto;
}
.section-title {
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: var(--pink-700);
  margin-bottom: 48px;
  letter-spacing: 1px;
}
.title-icon {
  display: inline-block;
  animation: iconBounce 2s ease-in-out infinite;
}

/* ==================== HERO ==================== */
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 80px;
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

/* Sparkle dots */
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

/* Hero text */
.hero-text {
  text-align: left;
  max-width: 500px;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--pink-100);
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 0.9rem;
  color: var(--pink-700);
  font-weight: 500;
  margin-bottom: 16px;
}
.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--pink-500);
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
  color: var(--text-medium);
  font-weight: 500;
}
.hero-name-main {
  color: var(--pink-600);
  display: inline-block;
}
.typewriter-text {
  background: linear-gradient(45deg, var(--pink-600), var(--pink-500));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.cursor-blink {
  color: var(--pink-500);
  animation: blink 0.8s step-end infinite;
}
.hero-role {
  font-size: 1.1rem;
  color: var(--text-medium);
  margin-bottom: 8px;
  min-height: 1.5em;
}
.hero-subtitle {
  font-size: 0.95rem;
  color: var(--text-light);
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
}
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(255, 105, 180, 0.4);
}
.btn-secondary {
  background: white;
  color: var(--pink-600);
  border: 2px solid var(--pink-300);
  padding: 14px 28px;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-secondary:hover {
  background: var(--pink-50);
  transform: translateY(-3px);
  border-color: var(--pink-500);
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
  color: var(--text-light);
  margin-bottom: 4px;
}
.scroll-arrow {
  font-size: 1.5rem;
  color: var(--pink-400);
}

/* ==================== ABOUT ==================== */
.about-section {
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(5px);
}
.about-card {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(255, 105, 180, 0.08);
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: 40px;
  align-items: center;
}
.about-text p {
  margin-bottom: 12px;
  line-height: 1.8;
  color: var(--text-medium);
}
.about-text strong {
  color: var(--pink-600);
}
.about-stats {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.stat-item {
  background: var(--pink-50);
  border-radius: 16px;
  padding: 16px;
  text-align: center;
  transition: transform 0.3s ease;
}
.stat-item:hover {
  transform: scale(1.05);
  background: var(--pink-100);
}
.stat-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--pink-600);
}
.stat-label {
  font-size: 0.8rem;
  color: var(--text-light);
}

/* ==================== SKILLS ==================== */
.skills-section {
  background: linear-gradient(180deg, #fff5f9, #ffe8f2);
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
  color: var(--pink-600);
  opacity: 0;
}
.skill-name {
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 6px;
}
.skill-desc {
  font-size: 0.8rem;
  color: var(--text-light);
}

/* ==================== PORTFOLIO ==================== */
.portfolio-section {
  background: rgba(255, 255, 255, 0.5);
}
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
}
.portfolio-card {
  perspective: 1000px;
}
.portfolio-card-inner {
  background: white;
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 10px 35px rgba(255, 105, 180, 0.08);
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
}
.portfolio-card-inner::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #ffb8d4, #ff69b4, #ffb8d4);
}
.portfolio-card-inner:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 50px rgba(255, 105, 180, 0.15);
}
.portfolio-badge {
  font-size: 2.5rem;
  margin-bottom: 12px;
}
.portfolio-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 4px;
}
.portfolio-event {
  font-size: 0.85rem;
  color: var(--pink-500);
  font-weight: 500;
  margin-bottom: 12px;
}
.portfolio-desc {
  font-size: 0.9rem;
  color: var(--text-medium);
  line-height: 1.6;
  margin-bottom: 16px;
}
.portfolio-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}
.portfolio-tag {
  background: var(--pink-50);
  color: var(--pink-600);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}
.portfolio-result {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}
.portfolio-result.gold {
  background: var(--gold-light);
  color: #b8860b;
}
.portfolio-result.silver {
  background: #f0f0f0;
  color: #666;
}

/* ==================== EXPERIENCE ==================== */
.experience-section {
  background: linear-gradient(180deg, #ffe8f2, #fff5f9);
}
.timeline {
  position: relative;
  max-width: 700px;
  margin: 0 auto;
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
  color: var(--pink-500);
  font-weight: 600;
}
.timeline-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 4px 0;
}
.timeline-place {
  font-size: 0.85rem;
  color: var(--text-light);
  margin-bottom: 6px;
}
.timeline-desc {
  font-size: 0.85rem;
  color: var(--text-medium);
  line-height: 1.5;
}

/* ==================== FUN FACTS ==================== */
.funfacts-section {
  background: rgba(255, 255, 255, 0.5);
}
.funfacts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 48px;
}
.funfact-card {
  background: white;
  border-radius: 20px;
  padding: 28px 20px;
  text-align: center;
  box-shadow: 0 8px 30px rgba(255, 105, 180, 0.05);
  transition: all 0.4s ease;
}
.funfact-card:hover {
  transform: translateY(-6px) rotate(-2deg);
  box-shadow: 0 16px 40px rgba(255, 105, 180, 0.12);
}
.funfact-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 12px;
  animation: iconBounce 3s ease-in-out infinite;
}
.funfact-title {
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 8px;
}
.funfact-desc {
  font-size: 0.85rem;
  color: var(--text-light);
  line-height: 1.5;
}

/* Hobbies */
.hobbies-section {
  text-align: center;
}
.hobbies-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--pink-600);
  margin-bottom: 24px;
}
.hobbies-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  max-width: 600px;
  margin: 0 auto;
}
.hobby-tag {
  background: white;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-medium);
  box-shadow: 0 4px 15px rgba(255, 105, 180, 0.06);
  animation: hobbyFloat 4s ease-in-out infinite;
  transition: all 0.3s ease;
  cursor: default;
}
.hobby-tag:hover {
  background: var(--pink-100);
  color: var(--pink-600);
  transform: scale(1.1);
}

/* ==================== QUOTE ==================== */
.quote-section {
  padding: 60px 24px;
}
.quote-card {
  background: linear-gradient(135deg, #fff5f9, #ffe8f2);
  border-radius: 24px;
  padding: 48px 32px;
  text-align: center;
  position: relative;
  box-shadow: 0 10px 35px rgba(255, 105, 180, 0.08);
}
.quote-mark {
  font-size: 5rem;
  color: var(--pink-300);
  line-height: 1;
  display: block;
  margin-bottom: -20px;
  font-family: serif;
}
.quote-text {
  font-size: 1.2rem;
  color: var(--text-dark);
  line-height: 1.8;
  font-style: italic;
  max-width: 600px;
  margin: 0 auto 16px;
}
.quote-author {
  color: var(--pink-600);
  font-weight: 600;
}

/* ==================== CONTACT ==================== */
.contact-section {
  background: linear-gradient(180deg, #fff5f9, #ffe8f2);
  padding-bottom: 100px;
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
  color: var(--text-medium);
  margin-bottom: 32px;
}
.contact-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 450px;
  margin: 0 auto;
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
  color: var(--text-dark);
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

/* ==================== FOOTER ==================== */
.footer {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 32px 24px;
  background: var(--pink-700);
  color: white;
}
.footer-text {
  font-size: 0.95rem;
  margin-bottom: 4px;
}
.footer-sub {
  font-size: 0.75rem;
  opacity: 0.7;
}

/* ==================== REVEAL ANIMATION ==================== */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ==================== KEYFRAMES ==================== */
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

@keyframes iconBounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@keyframes hobbyFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

/* ==================== RESPONSIVE ==================== */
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
  .about-card {
    grid-template-columns: 1fr;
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
  .nav-links {
    display: none;
  }
  .section-title {
    font-size: 1.5rem;
  }
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
}
</style>
