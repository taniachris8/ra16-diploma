import type { CategoriesType } from "../itemsTypes";


type CategoriesProps = {
  categories: CategoriesType;
  chosenCategoryId: number;
  setChosenCategoryId: React.Dispatch<React.SetStateAction<number>>;
  
};
export function Categories({
  categories,
  chosenCategoryId,
    setChosenCategoryId,
  
}: CategoriesProps) {


  return (
    <>
      {categories.length > 0 && (
        <ul className="catalog-categories nav justify-content-center">
          <li className="nav-item">
            <span
              onClick={() => setChosenCategoryId(0)}
              className={
                chosenCategoryId === 0 ? "nav-link active" : "nav-link"
              }>
              Все
            </span>
          </li>
          {categories.map((category) => (
            <li key={category.id} className="nav-item">
              <span
                className={
                  chosenCategoryId === category.id
                    ? "nav-link active"
                    : "nav-link"
                }
                onClick={
                    (() =>  setChosenCategoryId(category.id) )
                }>
                {category.title}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}