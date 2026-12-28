<template>
  <figure
    class="overflow-hidden rounded-xl border border-portfolio-border bg-portfolio-surface"
  >
    <!-- Image -->
    <img
      v-if="image?.src"
      :src="image.src"
      :alt="image.label || 'Project image'"
      loading="lazy"
      class="h-auto w-full object-contain p-4"
    />

    <!-- Placeholder -->
    <div
      v-else
      class="flex flex-col items-center justify-center px-6 text-center"
      :class="compact ? 'min-h-56' : 'min-h-64 md:min-h-80'"
    >
      <span class="text-3xl text-portfolio-muted/40" aria-hidden="true">
        ▧
      </span>

      <p class="mt-4 text-sm font-semibold text-portfolio-ink">
        {{ image?.label || "Project Image" }}
      </p>

      <p
        v-if="image?.hint"
        class="mt-2 max-w-sm text-xs leading-6 text-portfolio-muted"
      >
        {{ image.hint }}
      </p>

      <p class="mt-3 text-xs text-portfolio-muted">
        Image placeholder — add a file path in projects.js
      </p>
    </div>
  </figure>
</template>

<script setup>
defineProps({
  image: {
    type: Object,
    required: true,
  },

  compact: {
    type: Boolean,
    default: false,
  },
});
</script>
