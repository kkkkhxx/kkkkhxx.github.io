<template>
  <div>
    <!-- ====================================== -->
    <!-- PROJECTS SECTION -->
    <!-- ====================================== -->
    <section
      class="mx-auto w-full max-w-7xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-20 lg:px-12 lg:pt-24"
    >
      <!-- Page Heading -->
      <div class="mb-12 md:mb-16">
        <h2 class="mb-12 text-start text-3xl font-bold tracking-tight text-black md:text-4xl">Projects</h2>
      </div>

      <!-- Projects Grid -->
      <div
        v-if="projects.length"
        class="flex flex-wrap justify-start gap-6 md:gap-8"
      >
        <div
          v-for="project in projects"
          :key="project.slug"
          class="w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
        >
          <BaseCard
            :title="project.title"
            :description="project.description"
            :image="project.image"
            :to="project.to"
            class="h-full"
          />
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-portfolio-border bg-portfolio-surface px-6 text-center"
      >
        <h2 class="text-xl font-semibold text-portfolio-ink">
          No projects yet
        </h2>

        <p class="mt-2 text-sm text-portfolio-muted">
          New projects will be added soon.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { projects } from "~/data/projects";

definePageMeta({
  layout: "default",
});
</script>
