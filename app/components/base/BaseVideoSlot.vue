<template>
  <div
    class="overflow-hidden rounded-xl border border-portfolio-border bg-portfolio-surface"
  >
    <!-- YouTube Video -->
    <div v-if="video?.id" class="relative aspect-video w-full bg-black">
      <iframe
        :src="`https://www.youtube-nocookie.com/embed/${video.id}`"
        :title="video.title || 'Project Video'"
        class="absolute inset-0 h-full w-full border-0"
        allow="
          accelerometer;
          autoplay;
          clipboard-write;
          encrypted-media;
          gyroscope;
          picture-in-picture;
          web-share;
        "
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>

    <!-- Placeholder -->
    <div
      v-else
      class="flex min-h-64 flex-col items-center justify-center px-6 text-center md:min-h-80"
    >
      <span class="text-3xl text-portfolio-muted/40" aria-hidden="true">
        ▧
      </span>

      <p class="mt-4 text-sm font-semibold text-portfolio-ink">
        {{ video?.title || "Interactive Prototype Demo" }}
      </p>

      <p
        v-if="video?.hint"
        class="mt-2 max-w-sm text-xs leading-6 text-portfolio-muted"
      >
        {{ video.hint }}
      </p>

      <p class="mt-3 text-xs text-portfolio-muted">
        Video placeholder — add a YouTube Video ID in projects.js
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  video: {
    type: Object,
    required: true,
  },
});
</script>
