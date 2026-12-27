<template>
  <!-- ====================================== -->
  <!-- ABOUT ME SECTION -->
  <!-- ====================================== -->
  <section
    class="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 md:py-20 lg:px-12"
  >
    <div class="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-10">
      <!-- About Content -->
      <div>
        <h2
          class="mb-12 text-start text-3xl font-bold tracking-tight text-black md:text-4xl"
        >
          About Me
        </h2>

        <p
          class="max-w-xl text-sm leading-relaxed text-portfolio-muted md:text-base"
        >
          I am a Digital Science and Technology student at Mahidol University
          with a passion for UX/UI design and front-end development.

          <br /><br />

          I enjoy transforming complex ideas into intuitive, user-friendly
          digital experiences. My experience includes designing interactive
          prototypes, developing responsive web applications, and collaborating
          on real-world software projects.

          <br /><br />

          I am always eager to explore new technologies, improve my skills, and
          create meaningful solutions through thoughtful design and development.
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
</template>

<script setup></script>
