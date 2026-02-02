import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../state/store";
import {
  getItemsLoadMore,
  getItemsRequired,
} from "../state/reducers/itemsSlice";
import { getCategoriesRequired } from "../state/reducers/categoriesSlice";
import { Preloader } from "./Preloader";
import { ItemCard } from "./ItemCard";
import { Categories } from "./Categories";

type CatalogProps = {
  children?: React.ReactNode;
};

export function Catalog({ children }: CatalogProps) {
  const dispatch = useDispatch();

  const items = useSelector((state: RootState) => state.items);
  const categories = useSelector((state: RootState) => state.categories);
  const isSearchActive = useSelector(
    (state: RootState) => state.items.isSearchActive,
  );

  const loadMore = () => {
    dispatch(getItemsLoadMore());
  };

  useEffect(() => {
    dispatch(getCategoriesRequired());
  }, [dispatch]);

  useEffect(() => {
    if (categories.status !== "succeeded") return;
    dispatch(getItemsRequired());
  }, [categories.categoryId, categories.status, dispatch]);

  return (
    <>
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {children}
        {categories.error && (
          <p className="error-message">{categories.error}</p>
        )}
        {items.error && (
          <p className="error-message">{items.error}</p>
        )}
        {categories.data.length > 0 && !categories.error && !items.error && (
          <Categories categories={categories} />
        )}
        {isSearchActive &&
          items.status === "succeeded" &&
          items.data.length === 0 && (
            <p className="warning-message">
              По вашему запросу ничего не найдено
            </p>
          )}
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
