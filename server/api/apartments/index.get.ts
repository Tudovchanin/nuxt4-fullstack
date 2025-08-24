import { apartmentsDB } from "~~/server/db/apartments.db";

export default defineEventHandler((event) => {
  const query = getQuery(event);
  let hasMore = true;

  const roomsFilter =
    typeof query.rooms === "string" && query.rooms.length > 0
      ? query.rooms.split(",").map(Number)
      : [1, 2, 3, 4];

  const priceFrom = query["price-from"] ? Number(query["price-from"]) : 0;
  const priceTo = query["price-to"] ? Number(query["price-to"]) : Infinity;

  const areaFrom = query["area-from"] ? Number(query["area-from"]) : 0;
  const areaTo = query["area-to"] ? Number(query["area-to"]) : Infinity;
  
  let offset = query.offset ? Number(query.offset) : 0;
  let limit: number;

 

  const mode = query.mode || "offset";

  const filteredApartments = apartmentsDB.filter((apartment) => {
    return (
      roomsFilter.includes(apartment.rooms) &&
      apartment.price >= priceFrom &&
      apartment.price <= priceTo &&
      apartment.area >= areaFrom &&
      apartment.area <= areaTo
    );
  });

  let paginated;

  if (mode === "offset") {
    limit = query.limit ? Number(query.limit) : 20;
    paginated = filteredApartments.slice(offset, offset + limit);
  } else if (mode === "limit-increase") {
    if (offset === 0) {
      limit = 5;
    } else {
      limit = 5 + offset;
    }
    paginated = filteredApartments.slice(0, limit)
  } else {
    limit = query.limit ? Number(query.limit) : 20;
    paginated = filteredApartments.slice(offset, offset + limit);
  }

  hasMore = paginated.length !== filteredApartments.length;

  return {
    data: paginated,
    hasMore,
  };
});
