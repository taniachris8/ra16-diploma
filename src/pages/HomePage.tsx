import { useState, useEffect } from "react";
import { fetchTopSales } from "../api/itemsAPI";
import { TopSales } from "../components/TopSales";
import { Catalog } from "../components/Catalog";
import type { TopSalesType } from "../itemsTypes";

export function HomePage() {
  const [topSales, setTopSales] = useState<TopSalesType>([]);
  const [topSalesLoader, setTopSalesLoader] = useState(false);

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
    loadTopSales();
  }, []);

  return (
    <>
      <TopSales topSales={topSales} topSalesLoader={topSalesLoader} />
      <Catalog />
    </>
  );
}
