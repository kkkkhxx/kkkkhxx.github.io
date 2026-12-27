<template>
  <footer
    :class="
      variant === 'dark'
        ? 'bg-portfolio-footer text-white'
        : 'border-t border-portfolio-border bg-white text-portfolio-ink'
    "
  >
    <div
      class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12 lg:py-16"
    >
      <!-- Brand -->
      <div class="lg:col-span-3">
        <NuxtLink to="/" class="mb-3 inline-flex items-center gap-2">
          <img
            src="/images/logo.svg"
            alt=""
            class="h-8 w-8 rounded-full object-cover"
          />

          <span class="text-base tracking-tight"> HK's Portfolio </span>
        </NuxtLink>

        <p class="max-w-sm text-sm leading-relaxed" :class="mutedTextClass">
          UX/UI Designer & Front-end Developer passionate about creating
          thoughtful digital experiences.
        </p>

        <!-- Social Links -->
        <div class="mt-8 flex items-center gap-5">
          <!-- GitHub -->
          <a
            href="https://github.com/kkkkhxx"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="transition-opacity hover:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.95.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.16 1.18A11 11 0 0 1 12 6.42c.98 0 1.96.13 2.88.39 2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.14v3.18c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
          </a>

          <!-- Email -->
          <a
            href="mailto:thanyarat.wut.work@gmail.com"
            aria-label="Email"
            class="transition-opacity hover:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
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
          </a>

          <!-- Phone -->
          <a
            href="tel:+66909964010"
            aria-label="Call 090-996-4010"
            title="090-996-4010"
            class="transition-opacity hover:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.04 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.68A2 2 0 0 1 22 16.92z"
              />
            </svg>
          </a>
        </div>
      </div>

      <!-- Learn More -->
      <div>
        <ul class="space-y-3">
          <li v-for="item in learnMoreLinks" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="text-sm transition-colors hover:opacity-70"
              :class="mutedTextClass"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom -->
    <div
      class="border-t px-5 py-5 text-center text-xs sm:px-8"
      :class="
        variant === 'dark'
          ? 'border-white/10 text-gray-400'
          : 'border-portfolio-border text-portfolio-muted'
      "
    >
      © {{ currentYear }} HK's Portfolio. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  variant: {
    type: String,
    default: "dark",
  },
});

const currentYear = new Date().getFullYear();

const mutedTextClass = computed(() =>
  props.variant === "dark" ? "text-gray-400" : "text-portfolio-muted",
);

const learnMoreLinks = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About Me",
    to: "/about",
  },
  {
    label: "Projects",
    to: "/projects",
  },
];
</script>
