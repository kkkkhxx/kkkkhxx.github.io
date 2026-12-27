<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-xl border border-portfolio-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
  >
    <!-- Image -->
    <div class="aspect-[4/3] w-full overflow-hidden bg-portfolio-surface">
      <img
        v-if="image"
        :src="image"
        :alt="imageAlt || title"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
      />

      <div
        v-else
        class="flex h-full items-center justify-center text-sm text-portfolio-muted"
      >
        No image available
      </div>
    </div>

    <!-- Content -->
    <div class="flex flex-1 flex-col p-5">
      <h3 class="mb-2 text-lg font-semibold leading-snug text-portfolio-ink">
        {{ title }}
      </h3>

      <p class="mb-5 line-clamp-4 text-sm leading-relaxed text-portfolio-muted">
        {{ description }}
      </p>

      <div class="mt-auto">
        <BaseButton v-if="to" :to="to" variant="outline" size="sm">
          {{ buttonText }}

          <template #icon-right>
            <span aria-hidden="true">→</span>
          </template>
        </BaseButton>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    default: "",
  },

  imageAlt: {
    type: String,
    default: "",
  },

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    default: "",
  },

  to: {
    type: String,
    default: "",
  },

  buttonText: {
    type: String,
    default: "View project",
  },
});
</script>
