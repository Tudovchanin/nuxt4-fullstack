
export type Apartment = {
  id: string;
  price: number;
  rooms: number;
  floor: number;
  apartment_number: number;
  area: number;
  img: string;
}

export type ApartmentsResponse = {
  data: Apartment[];
  hasMore: boolean;
};