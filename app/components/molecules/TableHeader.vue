<script setup lang="ts">
export type SortOrderTuple = ["asc", "desc", ""];

type TableHeaderProps = {
  nameTable?: string;
  stateSortColumn?: string[];
  translate?: Record<string, string>;
  activeSort?: {
    nameSort: string;
    order: SortOrderTuple;
  };
  currentOrder?: string;
  handleClickSort?: (nameSort: string) => void;
};

const props = defineProps<TableHeaderProps>();

const canRenderSortColumns = computed(() => {
  return (
    props.stateSortColumn?.length! > 0 &&
    props.translate !== undefined &&
    props.activeSort?.nameSort !== undefined &&
    props.currentOrder !== undefined &&
    typeof props.handleClickSort === "function"
  );
});
</script>
<template>
  <thead :class="`${props.nameTable}__head`">
    <tr :class="`${props.nameTable}__row ${props.nameTable}__row--title`">
      <slot name="append"></slot>
      <template v-if="canRenderSortColumns">
        <th
          v-for="columnName in props.stateSortColumn"
          :id="columnName"
          :class="`${props.nameTable}__cell ${props.nameTable}__cell--title ${props.nameTable}__column   ${props.nameTable}__${columnName}`"
        >
          <div
            @click="props.handleClickSort!(columnName)"
            class="sort-btn"
            :class="{
            [props.currentOrder!]: columnName === activeSort!.nameSort
          }"
          >
            <div>{{ props.translate![columnName] }}</div>
            <div class="sort-btn__container-img">
              <div class="sort-btn__img-up">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="6.857"
                  height="4"
                  fill="none"
                >
                  <path
                    fill="currentColor"
                    fill-rule="evenodd"
                    d="M2.823 3.747A.85.85 0 0 0 3.429 4c.229 0 .444-.09.605-.253L6.69.987a.583.583 0 0 0 0-.817.566.566 0 0 0-.808 0L3.429 2.725.975.17a.566.566 0 0 0-.807 0 .583.583 0 0 0 0 .817z"
                  />
                </svg>
              </div>
              <div class="sort-btn__img-down">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="6.857"
                  height="4"
                  fill="none"
                >
                  <path
                    fill="currentColor"
                    fill-rule="evenodd"
                    d="M2.823 3.747A.85.85 0 0 0 3.429 4c.229 0 .444-.09.605-.253L6.69.987a.583.583 0 0 0 0-.817.566.566 0 0 0-.808 0L3.429 2.725.975.17a.566.566 0 0 0-.807 0 .583.583 0 0 0 0 .817z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </th>
      </template>
      <slot name="prepend"></slot>
    </tr>
  </thead>
</template>

<style lang="scss" scoped>

.sort-btn {
  display: flex;
  cursor: pointer;
  user-select: none;
  

  &__container-img {
    padding-top: 3px;
    height: 20px;
    margin-left: 7px;
  }

  &__img-up {
    margin-bottom: 4px;
    line-height: 0;
    transform: rotate(-180deg);
    color: hsla(224, 68%, 13%, 0.2);
  }

  &__img-down {
    line-height: 0;
    color: hsla(224, 68%, 13%, 0.2);
  }

  &.asc {
    color: hsl(151, 49%, 48%);

    & .sort-btn__img-up {
      color: hsl(151, 49%, 48%);
    }

    & .sort-btn__img-down {
      color: hsla(224, 68%, 13%, 0.2);
    }
  }

  &.desc {
    color: hsl(151, 49%, 48%);

    & .sort-btn__img-down {
      color: hsl(151, 49%, 48%);
    }

    & .sort-btn__img-up {
      color: hsla(224, 68%, 13%, 0.2);
    }
  }
}

@media (hover:hover) {

  .sort-btn:hover {
    color: rgb(22, 159, 22);
  }
 
}
</style>
