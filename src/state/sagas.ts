import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  getItemsListRequired,
  getItemsListSuccess,
  getItemsListFailure,
} from "./reducers/itemsSlice";
import {
  getCategoriesListRequired,
  getCategoriesListSuccess,
  getCategoriesListFailure,
} from "./reducers/categoriesSlice";

import type{ CategoriesType, ItemsType } from "../itemsTypes";

import { fetchCategories, fetchItems } from "../api/itemsAPI";

function* workGetItemsListFetch() {
  try {
    const data: ItemsType = yield call(fetchItems);
    yield put(getItemsListSuccess(data));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    yield put(getItemsListFailure());
  }
}
function* itemsSaga() {
  yield takeLatest(getItemsListRequired.type, workGetItemsListFetch);
}

function* workGetCategoriesFetch() {
  try {
    const data: CategoriesType = yield call(fetchCategories);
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
