import type { Apartment, ApartmentsResponse } from "~~/shared/types";
import { LIMIT, URL_API } from "~~/shared/constants";


export const useApartments = defineStore("apartments.store", () => {
  const apartments = ref<Apartment[]>([]);
  const hasMoreApartments = ref(true);

  const load = ref(false);

  const getApartments = async (
    offset: string,
    rooms: string[] = [],
    priceRange: [string, string] | [] = [],
    areaRange: [string, string] | [] = []
  ): Promise<ApartmentsResponse> => {
    try {
      load.value = true;
      const params = new URLSearchParams();

      if (rooms.length > 0) {
        params.set("rooms", rooms.toString());
      }

      if (priceRange.length > 0 && priceRange[0] && priceRange[1]) {
        params.set("price-from", priceRange[0]);
        params.set("price-to", priceRange[1]);
      }

      if (areaRange.length > 0 && areaRange[0] && areaRange[1]) {
        params.set("area-from", areaRange[0]);
        params.set("area-to", areaRange[1]);
      }

      params.set("offset", offset.toString());
      params.set("limit", LIMIT.toString());
      params.set("mode", "limit-increase");

      const url = URL_API + "?" + params;

      const response: ApartmentsResponse = await $fetch(url);
      apartments.value = response.data;
      hasMoreApartments.value = response.hasMore;
      return response;
    } catch (error) {
      console.error("Ошибка при загрузке квартир:", error);
      throw error;
    } finally {
      load.value = false;
    }
  };

  return {
    getApartments,
    apartments,
    hasMoreApartments,
    load
  };
});
