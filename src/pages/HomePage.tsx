import { useState, useEffect } from "react";
import { TopSales } from "../components/TopSales";
import { Catalog } from "../components/Catalog";

import type { TopSalesType } from "../itemsTypes";
import { fetchTopSales } from "../api/itemsAPI";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../state/store";
import {
  getItemsListRequired,
  getItemsByCategoryRequired,
} from "../state/reducers/itemsSlice";
import { getCategoriesListRequired } from "../state/reducers/categoriesSlice";

export function HomePage() {
  const dispatch = useDispatch();
  const [topSales, setTopSales] = useState<TopSalesType>([]);
  const [topSalesLoader, setTopSalesLoader] = useState(false);

  const items = useSelector((state: RootState) => state.items);
  const categories = useSelector((state: RootState) => state.categories);

  const loadTopSales = async () => {
    try {
      setTopSalesLoader(true);
      const topSales = await fetchTopSales();
      if (topSales.length === 0) return;
      setTopSales(topSales);
    } catch (err: unknown) {
      if (err instanceof Error) {
        //  setError(err.message);
        console.log(err.message);
      } else {
        console.log("Unknown error");
        //  setError("Unknown error");
      }
    } finally {
      setTopSalesLoader(false);
    }
  };

  useEffect(() => {
    dispatch(getCategoriesListRequired());
    loadTopSales();
  }, [dispatch]);

  useEffect(() => {
    if (categories.status === "succeeded") {
      if (categories.categoryId === 0) {
        dispatch(getItemsListRequired());
      } else {
        dispatch(getItemsByCategoryRequired());
      }
    }
  }, [categories.categoryId, categories.status, dispatch]);

  return (
    <>
      <TopSales topSales={topSales} topSalesLoader={topSalesLoader} />
      <Catalog items={items} categories={categories}  />
    </>
  );
}
