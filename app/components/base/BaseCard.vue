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

          <template #icon-left>
            <svg
              class="w-4 h-4 text-gray-800 dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-width="2"
                d="M21 12c0 1.2-4.03 6-9 6s-9-4.8-9-6c0-1.2 4.03-6 9-6s9 4.8 9 6Z"
              />
              <path
                stroke="currentColor"
                stroke-width="2"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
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
