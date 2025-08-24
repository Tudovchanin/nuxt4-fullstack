<script setup lang="ts">
import Slider from "@vueform/slider";
import "@vueform/slider/themes/default.css";

import type { SortOrderTuple } from "~/components/molecules/TableHeader.vue";

import type { ApartmentsResponse, Apartment } from "#imports";
import {
  LIMIT,
  MIN_PRICE,
  MAX_PRICE,
  STEP_PRICE,
  MIN_AREA,
  MAX_AREA,
  STEP_AREA,
} from "~~/shared/constants";
import { sorting } from "~~/shared/utils/sort.utils";
import { AtomsCheckbox, MoleculesTableHeader } from "#components";

const route = useRoute();
const router = useRouter();
const storeApartments = useApartments();

const offset = ref(route.query.offset || "0");
const selectedRooms = ref<string[]>([]);
const priceRange = ref<[number, number]>([MIN_PRICE, MAX_PRICE]);
const areaRange = ref<[number, number]>([MIN_AREA, MAX_AREA]);
const hiddenResetFilter = ref(true);

const { data: dataApartments } = await useAsyncData<ApartmentsResponse>(
  "apartments",
  () => storeApartments.getApartments(offset.value as string)
);

const updateRangeQuery = (
  newVal: [number, number],
  minVal: number,
  maxVal: number,
  queryFrom: string,
  queryTo: string
) => {
  const query = { ...route.query };
  if (newVal[0] !== minVal || newVal[1] !== maxVal) {
    query[queryFrom] = newVal[0].toString();
    query[queryTo] = newVal[1].toString();
  } else {
    delete query[queryTo];
    delete query[queryFrom];
  }
  router.replace({ query });
};

watch(
  () => route.query,
  async (newQuery) => {
    const offset = newQuery.offset || "0";

    const rooms = newQuery.rooms ? newQuery.rooms.toString().split(",") : [];
    let queryPriceRange: [string, string] | [] = [];
    let queryAreaRange: [string, string] | [] = [];

    if (newQuery["price-from"] && newQuery["price-to"]) {
      queryPriceRange = [
        newQuery["price-from"] as string,
        newQuery["price-to"] as string,
      ];
      priceRange.value = [
        Number(queryPriceRange[0]),
        Number(queryPriceRange[1]),
      ];
    } else {
      priceRange.value = [MIN_PRICE, MAX_PRICE];
    }

    if (newQuery["area-from"] && newQuery["area-to"]) {
      queryAreaRange = [
        newQuery["area-from"] as string,
        newQuery["area-to"] as string,
      ];
      areaRange.value = [Number(queryAreaRange[0]), Number(queryAreaRange[1])];
    } else {
      areaRange.value = [MIN_AREA, MAX_AREA];
    }

    selectedRooms.value = rooms;

    dataApartments.value = await storeApartments.getApartments(
      offset as string,
      rooms,
      queryPriceRange,
      queryAreaRange
    );
    console.log("запрос пошел из watch");

    const hasAnyFilter =
      rooms.length > 0 ||
      (!!newQuery["price-from"] && !!newQuery["price-to"]) ||
      (!!newQuery["area-from"] && !!newQuery["area-to"]);

    hiddenResetFilter.value = !hasAnyFilter;
  },
  { immediate: true }
);

watch(
  () => selectedRooms.value,
  (newVal) => {
    const query = { ...route.query };

    if (newVal.length) {
      query.rooms = newVal.toString();
    } else {
      delete query.rooms;
    }

    router.replace({ query });
  }
);

watch(
  () => priceRange.value,
  (newVal) => {
    updateRangeQuery(newVal, MIN_PRICE, MAX_PRICE, "price-from", "price-to");
  }
);

watch(
  () => areaRange.value,
  (newVal) => {
    updateRangeQuery(newVal, MIN_AREA, MAX_AREA, "area-from", "area-to");
  }
);

const resetFilters = () => {
  const query = { ...route.query };

  delete query.rooms;
  delete query["price-from"];
  delete query["price-to"];
  delete query["area-from"];
  delete query["area-to"];

  router.replace({ query });
};

const handleLoadMore = async () => {
  offset.value = route.query.offset || "0";
  const newOffset = Number(offset.value) + LIMIT;

  router.replace({
    query: {
      ...route.query,
      offset: newOffset,
    },
  });
};

// сортировка
const stateSortColumn = ref(["area", "floor", "price"]);
const TRANSLATE: Record<string, string> = {
  area: "S, м²",
  floor: "Этаж",
  price: "Цена, ₽",
};

const activeSort = ref({
  nameSort: "default",
  order: ["asc", "desc", ""] as SortOrderTuple,
});

const sortedApartments = computed(() => {
  if (!dataApartments.value) return [];
  if (activeSort.value.nameSort === "default") return dataApartments.value.data;

  return sorting(
    dataApartments.value.data,
    activeSort.value.nameSort as keyof Apartment,
    activeSort.value.order[countClick.value] as "asc" | "desc"
  );
});

const countClick = ref(2);
const currentOrder = computed(
  () => activeSort.value.order[countClick.value] ?? ""
);
const handleClickSort = (sortNameValue: string) => {
  activeSort.value.nameSort !== sortNameValue
    ? (countClick.value = 0)
    : (countClick.value =
      (countClick.value + 1) % activeSort.value.order.length);

  activeSort.value.order[countClick.value] === ""
    ? (activeSort.value.nameSort = "default")
    : (activeSort.value.nameSort = sortNameValue);
};

// скролл вверх

const showScrollTop = ref(false);

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 100;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div class="content">

    <div class="content__left">
      <h1 class="content__title title">Квартиры</h1>
      <table class="content__table table">
        <MoleculesTableHeader
          nameTable="table"
          :stateSortColumn
          :translate="TRANSLATE"
          :activeSort
          :currentOrder
          :handleClickSort
        >
          <template #append>
            <th class="table__cell table__cell--title table__column-1">
              Планировка
            </th>
            <th class="table__cell table__cell--title table__column-2">
              Квартира
            </th>
          </template>
</MoleculesTableHeader>

<tbody class="table__body">
  <tr v-for="apartment in sortedApartments" class="table__row">
    <td class="table__cell table__column-1">
      <img :src="apartment.img" alt="Планировка квартиры №104" class="apartments-table__image" />
    </td>
    <td class="table__cell table__column-2">
      {{ apartment.rooms }}-комнатная №{{ apartment.apartment_number }}
    </td>
    <td class="table__cell table__column">{{ apartment.area }}</td>
    <td class="table__cell table__column">
      {{ apartment.floor }} <span class="opacity-50">из 17</span>
    </td>
    <td class="table__cell table__column">{{ apartment.price }}</td>
  </tr>
</tbody>
</table>

<AtomsLinkBtn v-show="storeApartments.hasMoreApartments" @click="handleLoadMore">Загрузить еще</AtomsLinkBtn>
</div>
<div class="content__right">
  <form @submit.prevent class="content__filter filter" :class="{'content__filter--load': storeApartments.load}">

    <div class="filter__checkbox">
      <AtomsCheckbox v-model="selectedRooms" value="1" id="k1" width="44px" height="44px" borderRadius="50%">
        1k
      </AtomsCheckbox>
      <AtomsCheckbox v-model="selectedRooms" value="2" id="k2" width="44px" height="44px" borderRadius="50%">
        2k
      </AtomsCheckbox>
      <AtomsCheckbox v-model="selectedRooms" value="3" id="k3" width="44px" height="44px" borderRadius="50%">
        3k
      </AtomsCheckbox>
      <AtomsCheckbox v-model="selectedRooms" value="4" id="k4" width="44px" height="44px" borderRadius="50%">
        4k
      </AtomsCheckbox>
    </div>
    <div class="filter__container-slider slider-range">
      <div class="slider-range__title">Стоимость квартиры, ₽</div>
      <div class="filter__range-value slider-range__value">
        <span class="slider-range__value-item"><span class="opacity-50">от </span>{{
          priceRange[0].toLocaleString("ru-RU") }}</span>
        <span><span class="opacity-50">до </span>{{ priceRange[1].toLocaleString("ru-RU") }}</span>
      </div>
      <Slider v-model="priceRange" :min="MIN_PRICE" :max="MAX_PRICE" :step="STEP_PRICE" :tooltips="false" />
    </div>
    <div class="filter__container-slider slider-range">
      <div class="slider-range__title">Площадь, м²</div>
      <div class="slider-range__value">
        <span class="slider-range__value-item"><span class="opacity-50">от </span>{{ areaRange[0] }}</span>
        <span><span class="opacity-50">до </span>{{ areaRange[1] }}</span>
      </div>
      <Slider v-model="areaRange" :min="MIN_AREA" :max="MAX_AREA" :step="STEP_AREA" :tooltips="false" />
    </div>
    <button @click="resetFilters" type="button" class="filter__reset"
      :class="{ 'filter__reset--hidden': hiddenResetFilter }">
      Сбросить параметры
      <span aria-hidden="true" class="filter__reset-icon"><svg viewBox="0 0 8 8" xmlns="http://www.w3.org/2000/svg"
          width="8" height="8" fill="none">
          <path
            d="M3.99996 5.22229L1.37727 7.84498C1.12213 8.10013 0.641687 8.03336 0.304183 7.69586C-0.0333213 7.35836 -0.100086 6.87792 0.15506 6.62277L2.77775 4.00008L0.155017 1.37735C-0.100129 1.1222 -0.0333645 0.641762 0.30414 0.304258C0.641644 -0.0332461 1.12208 -0.100011 1.37723 0.155135L3.99996 2.77787L6.62282 0.155017C6.87796 -0.100129 7.3584 -0.0333648 7.6959 0.30414C8.03341 0.641644 8.10017 1.12208 7.84503 1.37723L5.22217 4.00008L7.84498 6.62289C8.10013 6.87804 8.03336 7.35847 7.69586 7.69598C7.35836 8.03348 6.87792 8.10025 6.62277 7.8451L3.99996 5.22229Z"
            fill="rgb(11,23,57)" fill-rule="evenodd" />
        </svg>
      </span>
    </button>
  </form>

  <Transition name="fade">
    <div v-show="showScrollTop" @click="scrollToTop" class="content__scroll-top">
      <AtomsLinkBtn :roundBtn="{
              diameter: '40px',
            }" hoverBgColor="rgba(149, 208, 161, 0.6)" bgColor="#95D0A1" borderStyle="none"><svg width="10" height="15"
          viewBox="0 0 10 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 14.0032L5 2.00317M5 2.00317L9.00063 6.00317M5 2.00317L0.999365 6.00317" stroke="white"
            stroke-width="2" stroke-linecap="round" />
        </svg>
      </AtomsLinkBtn>
    </div>
  </Transition>
</div>
  </div>
</template>

<style lang="scss" scoped>
.content {
  display: flex;
  justify-content: space-between;
  gap: 26px;

  @media (max-width: 900px) {
    flex-direction: column-reverse;
  }

  &__title {
    margin-bottom: 48px;

    @media (max-width: 1400px) {
      margin-bottom: 24px;
    }
  }

  &__table {
    margin-bottom: 50px;

    @media (max-width: 1400px) {
      width: 53vw;
      margin-bottom: 24px;
    }

    @media (max-width: 900px) {
      width: calc(100vw - 40px);
    }
  }

  &__filter {
    min-width: 399px;
    padding: 40px;

    @media (max-width: 1200px) {
      min-width: 318px;
      padding: 20px 19px;
    }

    @media (max-width: 900px) {
      max-width: 400px;
      min-width: initial;
    }

    &--load {
      opacity: 0.5;
      pointer-events: none;
    }
  }

  &__scroll-top {
    position: fixed;
    z-index: 100;
    right: 32px;
    bottom: 32px;
  }
}

</style>
