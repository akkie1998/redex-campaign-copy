import { takeEvery } from "redux-saga/effects";
import { loyalityActions } from "../store/Loyality-slice";
import { handleFetchData } from "../sagas/handlers/loyality";

export function* watcherSaga() {
  console.log("watcher saga call-----");
  yield takeEvery(loyalityActions.fetchData.type, handleFetchData);
}
