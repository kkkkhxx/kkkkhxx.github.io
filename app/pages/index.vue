<template>
  <div>
    <!-- ====================================== -->
    <!-- HERO SECTION -->
    <!-- ====================================== -->
    <section
      class="mx-auto w-full max-w-7xl px-5 pt-12 text-center sm:px-8 md:pt-16 lg:px-12"
    >
      <h1
        class="text-[clamp(3.5rem,12vw,10rem)] font-extrabold leading-[0.95] tracking-[-0.07em] text-black"
      >
        PORTFOLIO
      </h1>

      <!-- Hero Character -->
      <div
        class="mx-auto mt-4 h-[160px] w-full max-w-[650px] overflow-hidden sm:h-[200px] md:h-[220px]"
      >
        <img
          src="/images/hero.gif"
          alt="Illustration of Heangkung"
          class="h-full w-full object-cover object-[center_68%]"
        />
      </div>

      <!-- Caption -->
      <p
        class="mt-4 text-base font-normal tracking-wide text-portfolio-muted md:text-lg"
      >
        2023 - 2026 By Heangkung
      </p>

      <!-- Hero Buttons -->
      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        <BaseButton
          variant="primary"
          href="mailto:thanyarat.wut.work@gmail.com"
        >
          <template #icon-left>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 6 10 7 10-7" />
            </svg>
          </template>

          Get in touch
        </BaseButton>

        <BaseButton
          variant="outline"
          href="https://drive.google.com/file/d/15oci-bgi-xZ0TO4JSCNKcbKYevm4san5/view?usp=drive_link"
          target="_blank"
        >
          <template #icon-left>
            <!-- Download Icon -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 17v3h14v-3" />
            </svg>
          </template>

          CV File (.pdf)
        </BaseButton>
      </div>
    </section>

    <!-- ====================================== -->
    <!-- SKILLS SECTION - INFINITE MARQUEE -->
    <!-- ====================================== -->
    <section class="w-full overflow-hidden py-20 md:py-24" aria-label="Skills">
      <div class="group relative mx-auto w-full max-w-5xl overflow-hidden">
        <!-- Fade Left -->
        <div
          class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-32"
        />

        <!-- Fade Right -->
        <div
          class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-32"
        />

        <!-- Marquee Track -->
        <div
          class="flex w-max animate-[marquee_25s_linear_infinite] items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          <!-- Original Skills -->
          <div class="flex shrink-0 items-center gap-4 pr-4">
            <span
              v-for="skill in skills"
              :key="skill.name"
              class="inline-flex shrink-0 items-center gap-2 rounded-full border border-portfolio-border bg-white px-4 py-2 text-xs font-medium text-portfolio-ink shadow-sm"
            >
              <component
                :is="skill.icon"
                :size="14"
                :stroke-width="1.8"
                aria-hidden="true"
              />

              {{ skill.name }}
            </span>
          </div>

          <!-- Duplicate Skills for Seamless Loop -->
          <div class="flex shrink-0 items-center gap-4 pr-4" aria-hidden="true">
            <span
              v-for="skill in skills"
              :key="`duplicate-${skill.name}`"
              class="inline-flex shrink-0 items-center gap-2 rounded-full border border-portfolio-border bg-white px-4 py-2 text-xs font-medium text-portfolio-ink shadow-sm"
            >
              <component
                :is="skill.icon"
                :size="14"
                :stroke-width="1.8"
                aria-hidden="true"
              />

              {{ skill.name }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================== -->
    <!-- ABOUT ME SECTION -->
    <!-- ====================================== -->
    <section
      class="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 md:py-20 lg:px-12"
    >
      <div
        class="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-10"
      >
        <!-- About Content -->
        <div>
          <h2
            class="mb-6 text-4xl font-bold leading-tight tracking-tight text-black sm:text-5xl"
          >
            Hi, I am Thanyarat
            <br class="hidden lg:block" />
            (Heangkung)
          </h2>

          <p
            class="max-w-xl text-sm leading-relaxed text-portfolio-muted md:text-base"
          >
            I am a Digital Science and Technology student at Mahidol University
            with a passion for UX/UI design and front-end development.

            <br /><br />

            I enjoy transforming complex ideas into intuitive, user-friendly
            digital experiences. My experience includes designing interactive
            prototypes, developing responsive web applications, and
            collaborating on real-world software projects.

            <br /><br />

            I am always eager to explore new technologies, improve my skills,
            and create meaningful solutions through thoughtful design and
            development.
          </p>
        </div>

        <!-- Profile Image -->
        <div class="flex justify-center md:justify-center">
          <div
            class="aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-xl bg-portfolio-surface"
          >
            <img
              src="/images/me.jpeg"
              alt="Portrait of Thanyarat (Heangkung)"
              loading="lazy"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- ====================================== -->
    <!-- RECENT PROJECTS SECTION -->
    <!-- ====================================== -->
    <section
      class="mx-auto w-full max-w-7xl px-5 pb-28 pt-12 sm:px-8 md:pb-36 md:pt-20 lg:px-12"
    >
      <!-- Section Title -->
      <h2
        class="mb-12 text-center text-3xl font-bold tracking-tight text-black md:text-4xl"
      >
        Recent Projects
      </h2>

      <!-- Project Grid -->
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <BaseCard
          v-for="project in featuredProjects"
          :key="project.id"
          :image="project.image"
          :title="project.title"
          :description="project.description"
          :to="project.to"
          button-text="View project"
        />
      </div>

      <!-- View All Projects -->
      <div class="mt-12 flex justify-center">
        <BaseButton variant="outline" to="/projects">
          View all projects

          <template #icon-right>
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
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 12H5m14 0-4 4m4-4-4-4"
              />
            </svg>
          </template>
        </BaseButton>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { projects } from "~/data/projects.js";
import {
  PanelsTopLeft,
  Figma,
  Palette,
  CodeXml,
  ClipboardCheck,
  GitBranch,
  Clapperboard,
} from "lucide-vue-next";

definePageMeta({
  layout: "default",
});

useSeoMeta({
  title: "HK's Portfolio",
  description:
    "Portfolio of Thanyarat (Heangkung), UX/UI Designer and Front-end Developer.",
  ogTitle: "HK's Portfolio",
  ogDescription:
    "Explore UX/UI design and front-end development projects by Thanyarat (Heangkung).",
  ogType: "website",
});

const skills = [
  {
    name: "UX/UI Design",
    icon: PanelsTopLeft,
  },
  {
    name: "Prototyping",
    icon: Figma,
  },
  {
    name: "Graphic Design",
    icon: Palette,
  },
  {
    name: "Front-End Development",
    icon: CodeXml,
  },
  {
    name: "E2E Test Case",
    icon: ClipboardCheck,
  },
  {
    name: "Git",
    icon: GitBranch,
  },
  {
    name: "Video Editing",
    icon: Clapperboard,
  },
];

const featuredProjects = computed(() =>
  projects.filter((project) => project.featured).slice(0, 3),
);
</script>
