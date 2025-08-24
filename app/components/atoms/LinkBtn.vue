<script setup lang="ts">
export type LinkBtnProps = {
  tag?: "a" | "NuxtLink" | "button" | "div";
  bgColor?: string;
  textColor?: string;
  fontSize?: string;
  fontWeight?: string | number;
  fontFamily?: string;
  borderStyle?: string;
  hoverBgColor?: string;
  hoverTextColor?: string;
  disabled?: boolean;

  roundBtn?: {
    diameter: string;
  };
};

const props = defineProps<LinkBtnProps>();

const tag = computed(() => {
  if (props.tag === "NuxtLink") {
    return resolveComponent("NuxtLink");
  }
  return props.tag || "button";
});

const style = computed(() => ({
  "--bg-color": props.bgColor || "transparent",
  "--text-color": props.textColor || "hsl(224, 68%, 13%)",
  "--font-size": props.fontSize || "inherit",
  "--font-weight":
    typeof props.fontWeight === "number"
      ? props.fontWeight.toString()
      : props.fontWeight || "normal",
  "--font-family": props.fontFamily || "inherit",
  "--border": props.borderStyle || "solid 1px rgba(11, 23, 57, 0.2)",

  "--hover-bg": props.hoverBgColor || "black",
  "--hover-text": props.hoverTextColor || "white",

  "--diameter": props.roundBtn?.diameter || "40px",
}));
</script>
<template>
  <component
    :style
    class="link-btn"
    :class="{ 'link-btn--round': roundBtn }"
    :is="tag"
    :disabled="props.disabled"
  >
    <slot></slot>
  </component>
</template>

<style lang="scss" scoped>
.link-btn {
  display: inline-flex;
  padding: 0.63em 1.5em;
  border-radius: 1.56em;
  transition: background-color ease-in 0.3s, color ease-out 0.3s;
  cursor: pointer;

  background-color: var(--bg-color);
  color: var(--text-color);
  font-size: var(--font-size);
  font-weight: var(--font-weight);
  font-family: var(--font-family);
  text-align: var(--text-align);
  border: var(--border);

  &--round {
    justify-content: center;
    align-items: center;
    padding: 0;
    width: var(--diameter);
    height: var(--diameter);
    border-radius: 50%;
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
  }
}

@media (hover: hover) {
  .link-btn:not(:disabled):hover {
    background-color: var(--hover-bg);
    color: var(--hover-text);
  }
}

.link-btn:active {
  transform: scale(0.99);
}
</style>
