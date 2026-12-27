<template>
  <div class="flex min-h-screen flex-col bg-white">
    <AppNavbar />

    <main class="flex-1">
      <slot />
    </main>

    <AppFooter variant="dark" />
  </div>

  <!-- Back to Top -->
  <BaseBackToTop />
</template>
