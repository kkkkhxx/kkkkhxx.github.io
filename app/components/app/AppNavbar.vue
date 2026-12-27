<template>
  <header
    class="sticky top-0 z-50 border-b border-portfolio-border bg-white/95 backdrop-blur-md shadow-sm"
  >
    <nav
      class="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      aria-label="Main navigation"
    >
      <!-- Brand -->
      <NuxtLink to="/" class="flex items-center gap-2" @click="closeMenu">
        <img
          src="/images/logo.svg"
          alt=""
          class="h-8 w-8 rounded-full object-cover"
        />

        <span class="text-base tracking-tight text-black">
          HK's Portfolio
        </span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <div class="hidden items-center gap-8 md:flex">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium transition-colors hover:text-black"
          :class="isActive(item.to) ? 'text-black' : 'text-portfolio-muted'"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <!-- Mobile Toggle -->
      <button
        type="button"
        class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-portfolio-ink hover:bg-portfolio-surface md:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        @click="toggleMenu"
      >
        <svg
          v-if="!isMenuOpen"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>

        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile Navigation -->
    <div
      v-if="isMenuOpen"
      id="mobile-navigation"
      class="border-t border-portfolio-border bg-white px-5 py-4 md:hidden"
    >
      <div class="flex flex-col gap-2">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="rounded-lg px-4 py-3 text-sm font-medium transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-portfolio-surface text-black'
              : 'text-portfolio-muted hover:bg-portfolio-surface'
          "
          :aria-current="isActive(item.to) ? 'page' : undefined"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch } from "vue";

const route = useRoute();

const isMenuOpen = ref(false);

const navigation = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About Me",
    to: "/about-me",
  },
  {
    label: "Projects",
    to: "/projects",
  },
];

const isActive = (path) => {
  if (path === "/") {
    return route.path === "/";
  }

  return route.path === path || route.path.startsWith(`${path}/`);
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

watch(
  () => route.path,
  () => {
    closeMenu();
  },
);
</script>
