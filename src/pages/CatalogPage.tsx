import { Catalog } from "../components/Catalog";

export function CatalogPage() {
  return (
    <>
      <Catalog> <form className="catalog-search-form form-inline">
              <input className="form-control" placeholder="Поиск"/>
            </form></Catalog>
      
    </>
  );
}
