import type { CategoriesType, CategoryType } from "../types";
import { useDispatch } from "react-redux";
import { setChosenCategoryId } from "../state/reducers/categoriesSlice";

type CategoriesProps = {
  categories: CategoriesType;
};

export function Categories({ categories }: CategoriesProps) {
  const dispatch = useDispatch();

  return (
    <>
      {categories.data.length > 0 && (
        <ul className="catalog-categories nav justify-content-center">
          <li className="nav-item">
            <span
              onClick={() => dispatch(setChosenCategoryId(null))}
              className={
                categories.categoryId === null ? "nav-link active" : "nav-link"
              }>
              Все
            </span>
          </li>
          {categories.data.map((category: CategoryType) => (
            <li key={category.id} className="nav-item">
              <span
                className={
                  categories.categoryId === category.id
                    ? "nav-link active"
                    : "nav-link"
                }
                onClick={() => dispatch(setChosenCategoryId(category.id))}>
                {category.title}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
