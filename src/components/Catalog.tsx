import { Preloader } from "./Preloader";
import type { ItemsType, CategoriesType } from "../itemsTypes";
import { ItemCard } from "./ItemCard";
import { Categories } from "./Categories";


type CatalogProps = {
  items: ItemsType;
  status: string;
  categories: CategoriesType;
  categoriesStatus: string;
  chosenCategoryId: number;
  setChosenCategoryId: React.Dispatch<React.SetStateAction<number>>;
  loadMoreItems: () => Promise<void>;
  showLoadMoreBtn: boolean;
  showMoreLoader: boolean;
  children?: React.ReactNode;
};

export function Catalog({
  children,
  items,
  status,
  categories,
  categoriesStatus,
  chosenCategoryId,
  setChosenCategoryId,
  loadMoreItems,
  showLoadMoreBtn,
  showMoreLoader,
}: CatalogProps) {
  return (
    <>
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {children}
        {categoriesStatus === "loading" && <Preloader />}
        {categories && (
          <Categories
            categories={categories}
            chosenCategoryId={chosenCategoryId}
            setChosenCategoryId={setChosenCategoryId}
          />
        )}
        {status === "loading" && <Preloader />}
        {items.length > 0 && (
          <div className="row">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
        {showMoreLoader && <Preloader />}
        {!showLoadMoreBtn ? null : (
          <div className="text-center">
            <button onClick={loadMoreItems} className="btn btn-outline-primary">
              Загрузить ещё
            </button>
          </div>
        )}
      </section>
    </>
  );
}
