
export const sorting = <T>(
  data: T[],
  sortKey: keyof T,
  order: "asc" | "desc" = "asc"
): T[] => {
  return [...data].sort((a: T, b: T) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (typeof valA !== "number" || typeof valB !== "number") {
      throw new Error("Значения для сортировки должны иметь тип number");
    }
    return order === "asc" ? valA - valB : valB - valA;
  });
};