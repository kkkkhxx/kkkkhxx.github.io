<template>
  <nav
    aria-label="Breadcrumb"
    class="w-full border-b border-portfolio-border bg-portfolio-surface"
  >
    <div class="mx-auto w-full max-w-7xl px-5 py-4 sm:px-8 lg:px-12">
      <ol class="flex flex-wrap items-center gap-2 text-sm">
        <li
          v-for="(item, index) in items"
          :key="index"
          class="flex items-center gap-2"
        >
          <!-- Separator -->
          <span
            v-if="index > 0"
            class="text-portfolio-muted"
            aria-hidden="true"
          >
            /
          </span>

          <!-- Link -->
          <NuxtLink
            v-if="item.to && index !== items.length - 1"
            :to="item.to"
            class="text-portfolio-muted hover:text-portfolio-ink"
          >
            {{ item.label }}
          </NuxtLink>

          <!-- Current -->
          <span
            v-else
            class="font-medium text-portfolio-ink"
            :aria-current="index === items.length - 1 ? 'page' : undefined"
          >
            {{ item.label }}
          </span>
        </li>
      </ol>
    </div>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [],
  },
});
</script>
