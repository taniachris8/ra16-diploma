import { useState, useEffect } from "react";
import { TopSales } from "../components/TopSales";
import { Catalog } from "../components/Catalog";

import type { TopSalesType } from "../itemsTypes";
import {
  fetchItemsByCategory,
  fetchMoreItems,
  fetchMoreItemsByCategory,
  fetchTopSales,
} from "../api/itemsAPI";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../state/store";
import { getItemsListRequired } from "../state/reducers/itemsSlice";
import { getCategoriesListRequired } from "../state/reducers/categoriesSlice";

export function HomePage() {
  const [topSales, setTopSales] = useState<TopSalesType>([]);
  const [topSalesLoader, setTopSalesLoader] = useState(false);

  //  const [items, setItems] = useState<ItemsType>([]);
  //     const [itemsLoader, setItemsLoader] = useState(false);
     
  const [chosenCategoryId, setChosenCategoryId] = useState(0);
  const [showLoadMoreBtn, setShowLoadMoreBtn] = useState(true);
  const [showMoreLoader, setShowMoreLoader] = useState(false);

  const dispatch = useDispatch();

  const items = useSelector((state: RootState) => state.items);
  const categories = useSelector((state: RootState) => state.categories)
  
  //  const loadItems = async () => {
  //    try {
  //      setItemsLoader(true);
  //      const items = await fetchItems();
  //      setItems(items);
  //    } catch (err: unknown) {
  //      if (err instanceof Error) {
  //        //  setError(err.message);
  //        console.log(err.message);
  //      } else {
  //        console.log("Unknown error");
  //        //  setError("Unknown error");
  //      }
  //    } finally {
  //      setItemsLoader(false);
  //    }
  //  };

  //  const loadCategories = async () => {
  //    try {
  //      setCategoriesLoader(true);
  //      const categories = await fetchCategories();
  //      setCategories(categories);
  //    } catch (err: unknown) {
  //      if (err instanceof Error) {
  //        //  setError(err.message);
  //        console.log(err.message);
  //      } else {
  //        console.log("Unknown error");
  //        //  setError("Unknown error");
  //      }
  //    } finally {
  //      setCategoriesLoader(false);
  //    }
  //  };

   const loadItemsByCategory = async (id: number) => {
     try {
       setItemsLoader(true);
       const items = await fetchItemsByCategory(id);
       setItems(items);
     } catch (err: unknown) {
       if (err instanceof Error) {
         //  setError(err.message);
         console.log(err.message);
       } else {
         console.log("Unknown error");
         //  setError("Unknown error");
       }
     } finally {
       setItemsLoader(false);
     }
   };

   const loadMoreItems = async () => {
     try {
       setShowMoreLoader(true);
       const offset = items.length;

       const additionalItems =
         chosenCategoryId === 0
           ? await fetchMoreItems(offset)
           : await fetchMoreItemsByCategory(chosenCategoryId, offset);

       if (additionalItems.length === 0 || additionalItems.length < 6) {
         setShowLoadMoreBtn(false);
       }

       if (additionalItems.length > 0) {
         setItems((prev) => [...prev, ...additionalItems]);
       }
     } catch (err: unknown) {
       if (err instanceof Error) {
         //  setError(err.message);
         console.log(err.message);
       } else {
         console.log("Unknown error");
         //  setError("Unknown error");
       }
     } finally {
       setShowMoreLoader(false);
     }
   };

   useEffect(() => {
     dispatch(getItemsListRequired())
     dispatch(getCategoriesListRequired())
     loadTopSales();
      loadTopSales();
   }, []);

   useEffect(() => {
     if (chosenCategoryId > 0) {
       loadItemsByCategory(chosenCategoryId);
     }
     if (chosenCategoryId === 0) {
       dispatch(getItemsListRequired());
     }
   }, [chosenCategoryId, dispatch]);

  const loadTopSales = async () => {
      try {
        setTopSalesLoader(true);
        const topSales = await fetchTopSales();
        console.log("topSales.length", topSales.length);
        if (topSales.length === 0) return;
        setTopSales(topSales);
      } catch (err: unknown) {
        if (err instanceof Error) {
          //  setError(err.message);
          console.log(err.message);
        } else {
          console.log("Unknown error");
          //  setError("Unknown error");
        }
      } finally {
        setTopSalesLoader(false);
      }
    };

  return (
    <>
      <TopSales topSales={topSales} topSalesLoader={topSalesLoader} />
      <Catalog
        items={items.data}
        status={items.status}
        categories={categories.data}
        categoriesStatus={ categories.status}
        chosenCategoryId={chosenCategoryId}
        setChosenCategoryId={setChosenCategoryId}
        loadMoreItems={loadMoreItems}
        showLoadMoreBtn={showLoadMoreBtn}
        showMoreLoader={showMoreLoader}
      />
    </>
  );
}
