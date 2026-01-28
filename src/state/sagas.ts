import { all, call, put, takeLatest, select } from "redux-saga/effects";

import {
  getItemsListRequired,
  getItemsListLoadMore,
  getItemsListSuccess,
  getItemsListFailure,
  getItemsByCategoryRequired,
  getItemsByCategoryLoadMore,
  getItemsByCategorySuccess,
  getItemsByCategoryFailure,
} from "./reducers/itemsSlice";
import {
  getCategoriesListRequired,
  getCategoriesListSuccess,
  getCategoriesListFailure,
} from "./reducers/categoriesSlice";

import type { CategoryType, ItemType } from "../itemsTypes";

import {
  fetchCategories,
  fetchItems,
  fetchItemsByCategory,
} from "../api/itemsAPI";

function* workGetItemsFetch() {
  const offset: number = yield select((state) => state.items.offset);
  const categoryId: number = yield select(
    (state) => state.categories.categoryId,
  );
  
  try {
    const data: ItemType[] =
      categoryId === 0
        ? yield call(fetchItems, offset)
        : yield call(fetchItemsByCategory, categoryId, offset);

    yield put(
      categoryId === 0
        ? getItemsListSuccess(data)
        : getItemsByCategorySuccess(data),
    );
  } catch {
    yield put(
      categoryId === 0 ? getItemsListFailure() : getItemsByCategoryFailure(),
    );
  }
}

function* itemsSaga() {
  yield takeLatest(
    [
      getItemsListRequired.type,
      getItemsListLoadMore.type,
      getItemsByCategoryRequired.type,
      getItemsByCategoryLoadMore.type,
    ],
    workGetItemsFetch,
  );
}

function* workGetCategoriesFetch() {
  try {
    const data: CategoryType[] = yield call(fetchCategories);
    yield put(getCategoriesListSuccess(data));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    yield put(getCategoriesListFailure());
  }
}

function* categoriesSaga() {
  yield takeLatest(getCategoriesListRequired.type, workGetCategoriesFetch);
}

export default function* rootSaga() {
  yield all([itemsSaga(), categoriesSaga()]);
}
