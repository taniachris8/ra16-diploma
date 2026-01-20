import { Preloader } from "./Preloader";

export function Catalog() { 
    return (
      <>
        <section className="top-sales">
          <h2 className="text-center">Каталог</h2>
          <Preloader />
        </section>
      </>
    );
}