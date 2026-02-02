import { useState, useEffect } from "react";
import { fetchTopSales } from "../api/itemsAPI";
import { TopSales } from "../components/TopSales";
import { Catalog } from "../components/Catalog";
import type { TopSalesType } from "../types";
import { getErrorMessage } from "../utils/getErrorMessage";

export function HomePage() {
  const [topSales, setTopSales] = useState<TopSalesType>([]);
  const [topSalesLoader, setTopSalesLoader] = useState(false);
  const [error, setError] = useState("");

  const loadTopSales = async () => {
    try {
      setTopSalesLoader(true);
      const topSales = await fetchTopSales();
      if (topSales.length === 0) return;
      setTopSales(topSales);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setTopSalesLoader(false);
    }
  };

  useEffect(() => {
    loadTopSales();
  }, []);

  return (
    <>
      {error ? (
        <p className="error-message">{error}</p>
      ) : (
        <>
          <TopSales topSales={topSales} topSalesLoader={topSalesLoader} />
          <Catalog />
        </>
      )}
    </>
  );
}
