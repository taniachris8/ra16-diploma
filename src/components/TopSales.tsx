import { Preloader } from "./Preloader";

export function TopSales() { 
    return (
      <>
        <section className="top-sales">
          <h2 className="text-center">Хиты продаж!</h2>
          <Preloader/>
        </section>
      </>
    );
}