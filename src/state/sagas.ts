import { all, call, put, takeLatest, select } from "redux-saga/effects";

import {
  startSearch,
  getItemsRequired,
  getItemsLoadMore,
  getItemsSuccess,
  getItemsFailure,
} from "./reducers/itemsSlice";
import {
  getCategoriesRequired,
  getCategoriesSuccess,
  getCategoriesFailure,
} from "./reducers/categoriesSlice";

import type { CategoryType, ItemType } from "../itemsTypes";

import {
  fetchCategories,
  fetchItems,
  fetchItemsByCategory,
  fetchSearchedItems,
  fetchSearchedItemsByCategory,
} from "../api/itemsAPI";

function* workGetItemsFetch() {
  const offset: number = yield select((state) => state.items.offset);
  const categoryId: number = yield select(
    (state) => state.categories.categoryId,
  );
  const searchTerm: string = yield select((state) => state.items.searchTerm);
  const isSearchActive: boolean = yield select(
    (state) => state.items.isSearchActive,
  );

  try {
    let data: ItemType[];

    if (isSearchActive) {
      data =
        categoryId === 0
          ? yield call(fetchSearchedItems, searchTerm, offset)
          : yield call(
              fetchSearchedItemsByCategory,
              searchTerm,
              categoryId,
              offset,
            );
    } else {
      data =
        categoryId === 0
          ? yield call(fetchItems, offset)
          : yield call(fetchItemsByCategory, categoryId, offset);
    }

    yield put(getItemsSuccess(data));
  } catch {
    yield put(getItemsFailure());
  }
}

function* itemsSaga() {
  yield takeLatest(
    [getItemsRequired.type, getItemsLoadMore.type, startSearch.type],
    workGetItemsFetch,
  );
}

function* workGetCategoriesFetch() {
  try {
    const data: CategoryType[] = yield call(fetchCategories);
    yield put(getCategoriesSuccess(data));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    yield put(getCategoriesFailure());
  }
}

function* categoriesSaga() {
  yield takeLatest(getCategoriesRequired.type, workGetCategoriesFetch);
}

export default function* rootSaga() {
  yield all([itemsSaga(), categoriesSaga()]);
}
