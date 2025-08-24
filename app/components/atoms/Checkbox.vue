<script setup lang="ts">
export type CheckboxProps = {
  value: string;
  id: string;
  bgColor?: string;
  textColor?: string;
  fontSize?: string;
  fontWeight?: string | number;
  fontFamily?: string;
  textAlign?: string;
  borderStyle?: string;
  hoverBgColor?: string;
  hoverTextColor?: string;
  borderRadius?: string;
  width?: string;
  height?: string;
  checkedBgColor?: string;
  checkedTextColor?: string;
  disabled?: boolean;
};

const props = defineProps<CheckboxProps>();
const model = defineModel();

const style = computed(() => ({
  "--width": props.width || "100%",
  "--height": props.height || "100%",
  "--bg-color": props.bgColor || "rgba(255, 255, 250, 1)",
  "--text-color": props.textColor || "inherit",
  "--font-size": props.fontSize || "inherit",
  "--font-weight":
    typeof props.fontWeight === "number"
      ? props.fontWeight.toString()
      : props.fontWeight || "normal",
  "--font-family": props.fontFamily || "inherit",
  "--text-align": props.textAlign || "center",
  "--border": props.borderStyle || "none",
  "--border-radius": props.borderRadius || "none",

  "--checked-bg-color": props.checkedBgColor || "hsl(151, 49%, 48%)",
  "--checked-text-color": props.checkedTextColor || "white",

  "--hover-bg": props.hoverBgColor || "black",
  "--hover-text": props.hoverTextColor || "white",
}));


</script>
<template>
  <div
    :style
    class="checkbox"
    :class="{ 'checkbox--disabled': props.disabled }"
  >
    <input
      class="checkbox__input"
      v-model="model"
      :id="props.id"
      :value="props.value"
      type="checkbox"
    />

    <label class="checkbox__label" :for="props.id">
      <slot></slot>
    </label>
  </div>
</template>

<style lang="scss" scoped>
.checkbox {
  display: inline-block;
  width: var(--width);
  height: var(--height);
  background-color: var(--bg-color);
  color: var(--text-color);
  font-size: var(--font-size);
  font-weight: var(--font-weight);
  font-family: var(--font-family);
  text-align: var(--text-align);
  border: var(--border);
  border-radius: var(--border-radius);

  &__label {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    background-color: var(--bg-color);
    border-radius: var(--border-radius);
    cursor: pointer;
    user-select: none;
    transition: box-shadow 0.2s, background-color 0.3s, color 0.3s;
  }

  &__input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;

    &:checked + .checkbox__label {
      background-color: var(--checked-bg-color);
      color: var(--checked-text-color);
      box-shadow: 0 0 20px 0 var(--checked-bg-color);
    }
    @media (hover: hover) {
      &:not(:checked) + .checkbox__label:hover {
        background-color: var(--checked-bg-color);
        color: var(--checked-text-color);
        opacity: 0.7;
      }
    }
  }


  &--disabled {
    opacity: 0.5;
    pointer-events: none;
  }

}
</style>
