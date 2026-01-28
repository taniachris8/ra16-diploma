import { Preloader } from "./Preloader";
import type { ItemsType, CategoriesType } from "../itemsTypes";
import { ItemCard } from "./ItemCard";
import { Categories } from "./Categories";
import { useDispatch } from "react-redux";
import {
  getItemsListLoadMore,
  getItemsByCategoryLoadMore,
} from "../state/reducers/itemsSlice";

type CatalogProps = {
  items: ItemsType;
  categories: CategoriesType;
  children?: React.ReactNode;
};

export function Catalog({ children, items, categories }: CatalogProps) {
  const dispatch = useDispatch();

  const loadMore = () => {
    if (categories.categoryId === 0) {
      dispatch(getItemsListLoadMore());
    } else {
      dispatch(getItemsByCategoryLoadMore());
    }
  };

  return (
    <>
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {children}
        {categories.data.length > 0 && <Categories categories={categories} />}
        {items.status === "loading" && <Preloader />}
        {items.data.length > 0 && (
          <div className="row">
            {items.data.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
        {items.data.length === 0 || items.data.length < 6 ? null : (
          <div className="text-center">
            <button onClick={loadMore} className="btn btn-outline-primary">
              Загрузить ещё
            </button>
          </div>
        )}
      </section>
    </>
  );
}
