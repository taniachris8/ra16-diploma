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

import type { CategoryType, ItemType } from "../types";

import {
  fetchCategories,
  fetchItems,
  fetchItemsByCategory,
  fetchSearchedItems,
  fetchSearchedItemsByCategory,
} from "../api/itemsAPI";

import { getErrorMessage } from "../utils/getErrorMessage";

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
        categoryId === null
          ? yield call(fetchSearchedItems, searchTerm, offset)
          : yield call(
              fetchSearchedItemsByCategory,
              searchTerm,
              categoryId,
              offset,
            );
    } else {
      data =
        categoryId === null
          ? yield call(fetchItems, offset)
          : yield call(fetchItemsByCategory, categoryId, offset);
    }

    yield put(getItemsSuccess(data));
  } catch (error) {
    yield put(getItemsFailure(getErrorMessage(error)));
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
  } catch (error) {
    yield put(getCategoriesFailure(getErrorMessage(error)));
  }
}

function* categoriesSaga() {
  yield takeLatest(getCategoriesRequired.type, workGetCategoriesFetch);
}

export default function* rootSaga() {
  yield all([itemsSaga(), categoriesSaga()]);
}
