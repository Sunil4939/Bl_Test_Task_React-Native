import { takeLatest, call, put, select } from "redux-saga/effects";
import { SagaActions } from "./SagaActions";
import { callApiService } from "../../services/ApiInstance";
import { showLoader } from "../reducers/UIReducer";
import Toast from "react-native-toast-message";
import { saveGetAllProducts } from "../reducers/productReducer";


// get all products api
export function* getAllProductsApi(action) {
    action?.loading && action?.loading(true);

    const data = yield call(
        callApiService,
        SagaActions.GET_ALL_PRODUCTS,
        action.payload
    );
    if (data?.status == 200) {
        if (data?.skip > 1) {
            const oldData = yield select(state => state.productReducer.getAllProducts);

            const updatedData = data?.products?.[0] ? { ...data, products: [...oldData?.products, ...data?.products] } : { ...data, products: oldData?.products }

            yield put(saveGetAllProducts(updatedData));
        } else {
            yield put(saveGetAllProducts(data));
        }
        action?.loading && action?.loading(false);
        action?.callback && action?.callback(null, { ...data, success: true, status: data?.status });
    } else {
        action?.callback && action?.callback(true, { success: false, message: data?.message, status: data?.status });
        action?.loading && action?.loading(false);
        yield put(saveGetAllProducts(null));
        Toast.show({
            type: 'error',
            text1: data?.message,
        })
    }
}



export function* watchGetAllProductsApi() {
  yield takeLatest(SagaActions.GET_ALL_PRODUCTS, getAllProductsApi);
}