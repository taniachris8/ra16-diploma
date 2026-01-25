import { Preloader } from "./Preloader";
import type { TopSalesType } from "../itemsTypes";
import { ItemCard } from "./ItemCard";

type TopSalesProps = {
  topSales: TopSalesType;
  topSalesLoader: boolean;
};

export function TopSales({ topSales, topSalesLoader }: TopSalesProps) {
  return (
    <>
      {topSales.length > 0 && (
        <section className="top-sales">
          <h2 className="text-center">Хиты продаж!</h2>
          {topSalesLoader && <Preloader />}
          {topSales.length !== 0 && (
            <div className="row">
              {topSales.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
