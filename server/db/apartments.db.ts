

import {
 
  MIN_PRICE,
  MAX_PRICE,
  MIN_AREA,
  MAX_AREA,
} from "~~/shared/constants";

function getRandomInt(min:number, max:number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


const roomsOptions = [1, 2, 3, 4];


export const apartmentsDB = Array.from({ length: 100 }, (_, i) => ({
  id: (i + 1).toString(),
  price: (Math.floor(getRandomInt(MIN_PRICE, MAX_PRICE)/1000)) * 1000,
  rooms: roomsOptions[getRandomInt(0, roomsOptions.length - 1)],
  apartment_number: getRandomInt(1, 300),
  floor: getRandomInt(1, 17),
  area: getRandomInt(MIN_AREA, MAX_AREA),
  img:'/images/layout-apartment.png'
}))