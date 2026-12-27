<template>
  <div v-if="project">
    <BaseBreadcrumb :items="breadcrumbs" />

    <!-- 01 / HERO -->
    <section
      class="mx-auto max-w-6xl px-5 pb-2 pt-16 text-center sm:px-8 md:pb-10 md:pt-24"
    >
      <p class="text-sm text-portfolio-muted">{{ detail.date }}</p>
      <h1
        class="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl"
      >
        {{ project.title }}
      </h1>
      <p class="mt-5 text-sm text-portfolio-muted md:text-base">
        {{ detail.subtitle }}
      </p>
      <div class="mx-auto mt-12 max-w-5xl md:mt-16">
        <img
          :src="detail.cover"
          :alt="`${project.title} cover`"
          class="h-auto w-full object-contain"
        />
      </div>
      <div
        class="mt-10 grid gap-5 border-y border-portfolio-border py-6 text-left sm:grid-cols-3"
      >
        <!-- Role -->
        <div>
          <p class="text-xs text-portfolio-muted">Role</p>
          <p class="mt-2 text-sm font-semibold">{{ detail.role }}</p>
        </div>

        <!-- Company -->
        <div>
          <p class="text-xs text-portfolio-muted">Company</p>
          <p class="mt-2 text-sm font-semibold">{{ detail.organization }}</p>
        </div>

        <!-- Timeline -->
        <div>
          <p class="text-xs text-portfolio-muted">Timeline</p>
          <p class="mt-2 text-sm font-semibold">{{ detail.date }}</p>
        </div>

        <!-- Tools & Technologies -->
        <div class="sm:col-span-3">
          <p class="text-xs text-portfolio-muted">Tools & Technologies</p>

          <div class="mt-2 flex flex-wrap gap-3">
            <span
              v-for="tool in detail.tools"
              :key="tool"
              class="whitespace-nowrap rounded-full border border-portfolio-border px-2 py-1 text-sm"
            >
              {{ tool }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <main class="mx-auto max-w-5xl px-5 pb-24 sm:px-8 md:pb-32">
      <!-- 02 / ABOUT -->
      <section class="py-12 md:py-20">
        <SectionTitle number="01" title="About Project" />
        <div class="max-w-3xl space-y-4">
          <p
            v-for="(text, i) in detail.about"
            :key="i"
            class="text-sm leading-8 text-portfolio-muted md:text-base"
          >
            {{ text }}
          </p>
        </div>
        <h3 class="mt-10 text-lg font-semibold">Who uses the system?</h3>
        <div class="mt-4 flex flex-wrap gap-3">
          <span
            v-for="actor in detail.actors"
            :key="actor"
            class="rounded-full border border-portfolio-border px-4 py-2 text-sm"
            >{{ actor }}</span
          >
        </div>
        <BaseImageSlot class="mt-10 p-4" :image="detail.gallery.overview" />
      </section>

      <!-- 03 / PROBLEM -->
      <section class="border-t border-portfolio-border py-12 md:py-20">
        <SectionTitle number="02" title="Problem Statement" />
        <p
          class="mb-8 max-w-3xl text-sm leading-8 text-portfolio-muted md:text-base"
        >
          The previous application process relied on manual document preparation
          and verification. Entrepreneurs submitted product details and
          supporting documents for review before they could proceed to label
          printing.
        </p>
        <div class="grid gap-4 sm:grid-cols-2">
          <article
            v-for="(item, i) in detail.problems"
            :key="item.title"
            class="rounded-xl border border-portfolio-border p-6"
          >
            <span class="text-xs text-portfolio-muted">{{ pad(i + 1) }}</span>
            <h3 class="mt-4 text-lg font-semibold">{{ item.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-portfolio-muted">
              {{ item.description }}
            </p>
          </article>
        </div>
        <BaseImageSlot class="mt-8 p-4" :image="detail.gallery.painPoints" />
      </section>

      <!-- 04 / OBJECTIVES -->
      <section class="border-t border-portfolio-border py-12 md:py-20">
        <SectionTitle number="03" title="Project Objectives" />
        <p
          class="mb-8 max-w-3xl text-sm leading-8 text-portfolio-muted md:text-base"
        >
          The goal was to transition the label application process to a
          centralized digital platform.
        </p>
        <div
          v-for="(objective, i) in detail.objectives"
          :key="i"
          class="flex gap-6 border-b border-portfolio-border py-6 last:border-b-0"
        >
          <span class="shrink-0 text-sm font-semibold text-portfolio-muted">{{
            pad(i + 1)
          }}</span>
          <p class="text-lg font-medium leading-relaxed md:text-xl">
            {{ objective }}
          </p>
        </div>
      </section>

      <!-- 05 / RESPONSIBILITIES -->
      <section class="border-t border-portfolio-border py-12 md:py-20">
        <SectionTitle number="04" title="My Role & Responsibilities" />
        <p
          class="mb-8 max-w-3xl text-sm leading-8 text-portfolio-muted md:text-base"
        >
          During my internship at Course Square, I contributed to interface
          design, interactive prototyping, and assigned front-end development
          tasks.
        </p>
        <div class="grid gap-5 md:grid-cols-2">
          <article
            v-for="role in detail.responsibilities"
            :key="role.title"
            class="rounded-xl border border-portfolio-border p-6 md:p-8"
          >
            <h3 class="text-xl font-semibold">{{ role.title }}</h3>
            <ul
              class="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-portfolio-muted"
            >
              <li v-for="item in role.items" :key="item">{{ item }}</li>
            </ul>
          </article>
        </div>
        <BaseImageSlot class="mt-10 p-4" :image="detail.gallery.prototype" />
      </section>

      <!-- 06 / CHALLENGES -->
      <section class="border-t border-portfolio-border py-12 md:py-20">
        <SectionTitle number="05" title="Design Challenges" />
        <div class="grid gap-6 md:grid-cols-3 md:gap-0">
          <article
            v-for="(item, i) in detail.challenges"
            :key="item.title"
            class="border-t border-portfolio-border pt-6 md:border-l md:border-t-0 md:px-6 md:pt-0"
            :class="i === 0 ? 'md:border-l-0 md:pl-0' : ''"
          >
            <h3 class="text-lg font-semibold">{{ item.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-portfolio-muted">
              {{ item.description }}
            </p>
          </article>
        </div>
      </section>

      <!-- 07 / SOLUTIONS -->
      <section class="border-t border-portfolio-border py-12 md:py-20">
        <SectionTitle number="06" title="Key Design Solutions" />
        <div class="space-y-12">
          <article
            v-for="(solution, i) in detail.solutions"
            :key="solution.title"
            class="grid gap-6 md:grid-cols-[1fr_1.25fr] md:gap-10"
          >
            <div>
              <span class="text-xs font-medium text-portfolio-muted"
                >Solution {{ pad(i + 1) }}</span
              >
              <h3 class="mt-3 text-xl font-semibold">{{ solution.title }}</h3>
              <p class="mt-3 text-sm leading-7 text-portfolio-muted">
                {{ solution.description }}
              </p>
            </div>
            <BaseImageSlot :image="solutionImages[i]" compact />
          </article>
        </div>
      </section>

      <!-- ====================================== -->
      <!-- 07 / USER FLOW -->
      <section class="border-t border-portfolio-border py-12 md:py-20">
        <SectionTitle number="07" title="User Flow" />

        <!-- User Flow Overview -->
        <p
          class="max-w-3xl text-sm leading-8 text-portfolio-muted md:text-base"
        >
          {{ detail.userflow.description }}
        </p>

        <!-- User Flow Steps -->
        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(step, i) in detail.userflow.steps"
            :key="step"
            class="flex items-center gap-4 rounded-xl border border-portfolio-border p-5"
          >
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-portfolio-surface text-sm font-semibold"
            >
              {{ pad(i + 1) }}
            </span>

            <p class="text-sm font-medium">
              {{ step }}
            </p>
          </div>
        </div>

        <!-- ====================================== -->
        <!-- EXAMPLE USER FLOW -->
        <!-- ====================================== -->
        <div class="mt-16 md:mt-24">
          <!-- Section Header -->
          <div class="mb-10">
            <p
              class="mb-3 text-xs font-medium uppercase tracking-widest text-portfolio-muted"
            >
              A Closer Look at the Workflow
            </p>

            <h3 class="text-2xl font-bold tracking-tight md:text-3xl">
              {{ detail.userflow.example.title }}
            </h3>

            <p
              class="mt-5 max-w-3xl text-sm leading-8 text-portfolio-muted md:text-base"
            >
              {{ detail.userflow.example.description }}
            </p>

            <p
              class="mt-4 max-w-3xl text-sm leading-8 text-portfolio-muted md:text-base"
            >
              {{ detail.userflow.example.overview }}
            </p>
          </div>

          <!-- ====================================== -->
          <!-- USER FLOW DIAGRAM -->
          <!-- ====================================== -->
          <div>
            <div class="mb-5 flex items-center gap-3">
              <h4 class="text-lg font-semibold">User Flow Diagram</h4>
            </div>
            <BaseImageSlot class="p-4" :image="detail.userflow.example.image" />
          </div>

          <!-- ====================================== -->
          <!-- INTERACTIVE PROTOTYPE DEMO -->
          <!-- ====================================== -->
          <div class="mt-12 md:mt-16">
            <div class="mb-5 flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-full bg-portfolio-surface text-xs font-semibold"
              >
                02
              </span>

              <h4 class="text-lg font-semibold">Interactive Prototype Demo</h4>
            </div>

            <BaseVideoSlot :video="detail.userflow.example.video" />
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, defineComponent, h } from "vue";
import { projects } from "~/data/projects.js";

definePageMeta({ layout: "default" });

const project = projects.find(
  (item) => item.slug === "energy-saving-label-no-5",
);
const detail = project.detail;
const breadcrumbs = [
  { label: "Projects", to: "/projects" },
  { label: project.title },
];
const pad = (n) => String(n).padStart(2, "0");
const solutionImages = computed(() => [
  detail.gallery.tabs,
  detail.gallery.roles,
  detail.gallery.quota,
]);

// Inline display helpers keep this project page independent of other project UIs.
const SectionTitle = defineComponent({
  props: { number: String, title: String },
  setup(props) {
    return () =>
      h("div", { class: "mb-7 flex items-baseline gap-4" }, [
        h(
          "span",
          { class: "text-xs font-semibold text-portfolio-muted" },
          props.number,
        ),
        h(
          "h2",
          { class: "text-2xl font-bold tracking-tight text-black md:text-3xl" },
          props.title,
        ),
      ]);
  },
});

useSeoMeta({
  title: "Energy Saving Label No. 5 System | HK's Portfolio",
  description:
    "UX/UI design and front-end development for the Energy Saving Label No. 5 application management system at Course Square.",
  ogTitle: "Energy Saving Label No. 5 System",
  ogDescription:
    "A digital platform for Thailand's Energy Saving Label No. 5 application process.",
  ogType: "article",
});
</script>
