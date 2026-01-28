import axios from "axios";
import type { ItemsType, CategoryType, TopSalesType } from "../itemsTypes";

const BASE_URL = "https://ra16-diploma-1.onrender.com/api/";

export const fetchTopSales = async (): Promise<TopSalesType> => {
  const response = await axios.get(BASE_URL + "top-sales");
  return response.data;
};

export const fetchCategories = async (): Promise<CategoryType[]> => {
  const response = await axios.get(BASE_URL + "categories");
  return response.data;
};

export const fetchItems = async (offset: number): Promise<ItemsType> => {
  const response = await axios.get(BASE_URL + `items?offset=${offset}`);
  return response.data;
};

export const fetchItemsByCategory = async (
  categoryId: number, offset: number
): Promise<ItemsType> => {
  const response = await axios.get(
    BASE_URL + `items?categoryId=${categoryId}&offset=${offset}`,
  );
  return response.data;
};

// export const fetchMoreItems = async (offset: number): Promise<ItemsType> => {
//   const response = await axios.get(BASE_URL + `items?offset=${offset}`);
//   return response.data;
// };

// export const fetchMoreItemsByCategory = async (
//     categoryId: number,
//     offset: number
// ): Promise<ItemsType> => {
//   const response = await axios.get(BASE_URL + `items?categoryId=${categoryId}&offset=${offset}`);
//   return response.data;
// };