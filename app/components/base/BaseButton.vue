<template>
  <component
    :is="componentType"
    v-bind="componentProps"
    :type="componentType === 'button' ? type : undefined"
    :disabled="componentType === 'button' ? disabled || loading : undefined"
    :aria-disabled="disabled || loading ? 'true' : undefined"
    :class="[
      'inline-flex items-center justify-center gap-2 rounded-lg border font-medium',
      'transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
      'motion-reduce:transition-none',

      variantClasses,
      sizeClasses,

      block ? 'w-full' : '',
      disabled || loading ? 'pointer-events-none opacity-50' : '',
    ]"
  >
    <svg
      v-if="loading"
      class="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      />

      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>

    <slot name="icon-left" />

    <span>
      <slot />
    </span>

    <slot name="icon-right" />
  </component>
</template>

<script setup>
import { computed, resolveComponent } from "vue";

const props = defineProps({
  variant: {
    type: String,
    default: "primary",
  },

  size: {
    type: String,
    default: "md",
  },

  to: {
    type: String,
    default: null,
  },

  href: {
    type: String,
    default: null,
  },

  target: {
    type: String,
    default: null,
  },

  type: {
    type: String,
    default: "button",
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  loading: {
    type: Boolean,
    default: false,
  },

  block: {
    type: Boolean,
    default: false,
  },
});

const componentType = computed(() => {
  if (props.to) return resolveComponent("NuxtLink");
  if (props.href) return "a";

  return "button";
});

const componentProps = computed(() => {
  if (props.to) {
    return {
      to: props.to,
      tabindex: props.disabled || props.loading ? -1 : undefined,
    };
  }

  if (props.href) {
    return {
      href: props.disabled || props.loading ? undefined : props.href,
      target: props.target,
      rel: props.target === "_blank" ? "noopener noreferrer" : undefined,
      tabindex: props.disabled || props.loading ? -1 : undefined,
    };
  }

  return {};
});

const variantClasses = computed(() => {
  const variants = {
    primary:
      "border-portfolio-primary bg-portfolio-primary text-white hover:bg-black",

    secondary:
      "border-portfolio-border bg-portfolio-surface text-portfolio-ink hover:bg-gray-100",

    outline:
      "border-portfolio-border bg-white text-portfolio-primary hover:bg-portfolio-surface",

    ghost:
      "border-transparent bg-transparent text-portfolio-ink hover:bg-portfolio-surface",
  };

  return variants[props.variant] || variants.primary;
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: "min-h-9 px-3 py-1.5 text-xs",
    md: "min-h-10 px-4 py-2 text-sm",
    lg: "min-h-12 px-6 py-3 text-base",
  };

  return sizes[props.size] || sizes.md;
});
</script>
