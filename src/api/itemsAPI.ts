import axios from "axios";
import type {
  ItemType,
  CategoryType,
  TopSalesType,
  ItemDetailsType,
  OwnerType,
  CartItems,
} from "../types";

const BASE_URL = "https://ra16-diploma-1.onrender.com/api/";

export const fetchTopSales = async (): Promise<TopSalesType> => {
  const response = await axios.get(BASE_URL + "top-sales");
  return response.data;
};

export const fetchCategories = async (): Promise<CategoryType[]> => {
  const response = await axios.get(BASE_URL + "categories");
  return response.data;
};

export const fetchItems = async (offset: number): Promise<ItemType[]> => {
  const response = await axios.get(BASE_URL + `items?offset=${offset}`);
  return response.data;
};

export const fetchItemsByCategory = async (
  categoryId: number,
  offset: number,
): Promise<ItemType[]> => {
  const response = await axios.get(
    BASE_URL + `items?categoryId=${categoryId}&offset=${offset}`,
  );
  return response.data;
};

export const fetchSearchedItems = async (
  searchItem: string,
  offset: number,
): Promise<ItemType[]> => {
  const response = await axios.get(
    BASE_URL + `items?q=${searchItem}&offset=${offset}`,
  );
  return response.data;
};

export const fetchSearchedItemsByCategory = async (
  searchItem: string,
  categoryId: number,
  offset: number,
): Promise<ItemType[]> => {
  const response = await axios.get(
    BASE_URL +
      `items?q=${searchItem}&categoryId=${categoryId}&offset=${offset}`,
  );
  return response.data;
};

export const fetchItemDetails = async (
  id: string,
): Promise<ItemDetailsType> => {
  const response = await axios.get(BASE_URL + `items/${id}`);
  return response.data;
};

export const postOrder = async (
  owner: OwnerType,
  items: CartItems,
): Promise<unknown> => {
  const newOrder = { owner, items };
  const response = await axios.post(BASE_URL + "order", newOrder);
  return response.data;
};
