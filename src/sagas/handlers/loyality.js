import { call, put } from "redux-saga/effects";
import { requestOrderHistory } from "../../api/loyalityAPI";
import { API } from "../../pages/utils/constants/APIConstants";
import { loyalityActions } from "../../store/Loyality-slice";
export function* handleFetchData(action) {
  console.log("handleFetchData in hanlde saga----", action);
  const { payload } = action;
  try {
    let response;
    switch (action.payload.method) {
      case API.ORDER_HISTORY:
        response = yield call(requestOrderHistory, payload);
        break;
      default:
        break;
    }
    console.log("response-------", response);
    const { data } = response;
    yield put(
      loyalityActions.setData({
        data,
        method: action.payload.method,
        type: action.payload.type,
      })
    );
  } catch (error) {
    console.log("error--------------------------", error);
    yield put(
      loyalityActions.setData({
        method: action.payload.method,
        type: action.payload.type,
        error: error,
      })
    );
  }
}
