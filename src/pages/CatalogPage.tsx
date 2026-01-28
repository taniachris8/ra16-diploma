import { Catalog } from "../components/Catalog";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../state/store";
import { useEffect } from "react";
import { getCategoriesListRequired } from "../state/reducers/categoriesSlice";
import {
  getItemsListRequired,
  getItemsByCategoryRequired,
} from "../state/reducers/itemsSlice";

export function CatalogPage() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.items);
  const categories = useSelector((state: RootState) => state.categories);

  useEffect(() => {
    dispatch(getCategoriesListRequired());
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
      <Catalog items={items} categories={categories}>
        <form className="catalog-search-form form-inline">
          <input className="form-control" placeholder="Поиск" />
        </form>
      </Catalog>
    </>
  );
}
