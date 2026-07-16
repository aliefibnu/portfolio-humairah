<template>
  <canvas ref="canvasRef" class="sparkle-canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Sparkle } from "../utils/sparkle.js";

const canvasRef = ref(null);
let animationId = null;
let sparkles = [];

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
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
    animationId = requestAnimationFrame(animate);
  }
  animate();
});

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId);
});
</script>

<style scoped>
.sparkle-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
</style>
