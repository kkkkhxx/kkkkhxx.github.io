<template>
  <section
    class="mx-auto max-w-6xl px-5 pb-2 pt-16 text-center sm:px-8 md:pb-10 md:pt-24"
  >
    <!-- Date -->
    <p class="text-sm text-portfolio-muted">
      {{ detail.date }}
    </p>

    <!-- Project Title -->
    <h1
      class="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl"
    >
      {{ project.title }}
    </h1>

    <!-- Subtitle -->
    <p class="mt-5 text-sm text-portfolio-muted md:text-base">
      {{ detail.subtitle }}
    </p>

    <!-- Cover Image -->
    <div class="mx-auto mt-12 max-w-5xl md:mt-16">
      <img
        :src="detail.cover"
        :alt="`${project.title} cover`"
        class="h-auto w-full object-contain"
      />
    </div>

    <!-- Project Information -->
    <div
      class="mt-10 grid gap-5 border-y border-portfolio-border py-6 text-left sm:grid-cols-3"
    >
      <!-- Role -->
      <div>
        <p class="text-xs text-portfolio-muted">Role</p>
        <p class="mt-2 text-sm font-semibold">
          {{ detail.role }}
        </p>
      </div>

      <!-- Company -->
      <div>
        <p class="text-xs text-portfolio-muted">Company</p>
        <p class="mt-2 text-sm font-semibold">
          {{ detail.organization }}
        </p>
      </div>

      <!-- Timeline -->
      <div>
        <p class="text-xs text-portfolio-muted">Timeline</p>
        <p class="mt-2 text-sm font-semibold">
          {{ detail.date }}
        </p>
      </div>

      <!-- Tools & Technologies -->
      <div class="sm:col-span-3">
        <p class="text-xs text-portfolio-muted">Tools & Technologies</p>

        <div class="mt-2 flex flex-wrap gap-3">
          <span
            v-for="tool in project.tools"
            :key="tool"
            class="whitespace-nowrap rounded-full border border-portfolio-border px-2 py-1 text-sm"
          >
            {{ tool }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
  detail: {
    type: Object,
    required: true,
  },
});
</script>
