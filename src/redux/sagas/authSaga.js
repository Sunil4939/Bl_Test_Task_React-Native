import { takeLatest, call, put } from 'redux-saga/effects';
import { SagaActions } from './SagaActions';
import { callApiService } from '../../services/ApiInstance';
import { saveToken, saveUserData } from '../reducers/authReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showLoader } from '../reducers/UIReducer';
import Toast from 'react-native-toast-message';
import { asyncKeys } from '../../config';

// signup api
export function* signupApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.SIGNUP_USER,
    action?.payload,
  );
  if (data?.isSucceded) {
    yield call(
      AsyncStorage.setItem,
      asyncKeys.USER_DATA,
      JSON.stringify(data?.results),
    );
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
    yield put(showLoader(false));
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });

    yield put(showLoader(false));
  }
}

// send otp signup api
export function* sendOtpSignupApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.SEND_OTP_SIGNUP,
    action?.payload,
  );

  if (data?.isSucceded) {
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
    yield put(showLoader(false));
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });

    yield put(showLoader(false));
  }
}

// update fcm token api
export function* updateFcmTokenApi(action) {
  // yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.UPDATE_FCM_TOKEN,
    action?.payload,
  );

  if (data?.isSucceded) {
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
    yield put(showLoader(false));
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });

    yield put(showLoader(false));
  }
}

// login api
export function* loginApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.LOGIN_USER,
    action.payload,
  );

  if (data?.isSucceded) {
    if (
      action?.payload?.faceIdCode &&
      data?.results?.user?.activeStatus == 'Accepted'
    ) {
      yield call(
        AsyncStorage.setItem,
        asyncKeys.USER_TOKEN,
        data?.results?.token,
      );
      yield call(
        AsyncStorage.setItem,
        asyncKeys.USER_DATA,
        JSON.stringify(data?.results),
      );

      yield put(saveUserData(data?.results));
      yield put(saveToken(data?.results?.token));
    } else if (data?.results?.user?.activeStatus == 'Pending') {
      Toast.show({
        type: 'error',
        text1: 'Admin has not approved yet.',
      });
    }

    yield put(showLoader(false));
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

// send otp api
export function* sendOtpApi(action) {
  yield put(showLoader(true));

  const data = yield call(callApiService, SagaActions.SEND_OTP, action.payload);

  if (data?.isSucceded) {
    Toast.show({
      type: 'success',
      text1: data?.message,
    });
    yield put(showLoader(false));
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

// logout api
export function* logoutApi(action) {
  if (action?.payload?.showLoad != false) {
    yield put(showLoader(true));
  }

  if (action?.payload?.local != true) {
    const data = yield call(
      callApiService,
      SagaActions.LOGOUT_USER,
      action.payload,
    );

    if (data?.isSucceded) {
      yield call(AsyncStorage.removeItem, asyncKeys.USER_TOKEN);
      yield call(AsyncStorage.removeItem, asyncKeys.USER_DATA);

      yield put({
        type: SagaActions.LOGOUT,
        payload: {},
      });

      yield put(showLoader(false));
      action?.callback &&
        action?.callback(null, {
          ...data,
          status: data?.status,
          success: true,
        });
    } else {
      action?.callback &&
        action?.callback(true, {
          success: false,
          message: data?.message,
          status: data?.status,
        });
      Toast.show({
        type: 'error',
        text1: data?.message,
      });
      yield put(showLoader(false));
    }
  } else {
    yield call(AsyncStorage.removeItem, asyncKeys.USER_TOKEN);
    yield call(AsyncStorage.removeItem, asyncKeys.USER_DATA);

    yield put({
      type: SagaActions.LOGOUT,
      payload: {},
    });
    action?.callback && action?.callback(null, { success: true });
    yield put(showLoader(false));
  }
}

// verify otp signup
export function* verifyOtpSignupApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.VERIFY_OTP_SIGNUP,
    action.payload,
  );

  if (data?.isSucceded) {
    yield call(
      AsyncStorage.setItem,
      asyncKeys.USER_TOKEN,
      data?.results?.token,
    );
    yield call(
      AsyncStorage.setItem,
      asyncKeys.USER_DATA,
      JSON.stringify(data?.results),
    );

    yield put(saveUserData(data?.results));
    yield put(saveToken(data?.results?.token));
    yield put(showLoader(false));
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

// verify otp
export function* verifyOtpApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.VERIFY_OTP,
    action.payload,
  );

  if (data?.isSucceded) {
    yield call(
      AsyncStorage.setItem,
      asyncKeys.USER_TOKEN,
      data?.results?.token,
    );
    yield call(
      AsyncStorage.setItem,
      asyncKeys.USER_DATA,
      JSON.stringify(data?.results),
    );

    yield put(saveUserData(data?.results));
    yield put(saveToken(data?.results?.token));
    // }
    yield put(showLoader(false));
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

// get user profile api
export function* getUserDataApi(action) {
  action?.loading && action?.loading(true);

  const data = yield call(
    callApiService,
    SagaActions.USER_DATA,
    action?.payload,
  );

  // console.log("USER_DATA res: ", data?.results?.user);
  if (data.isSucceded) {
    action?.loading && action?.loading(false);
    yield put(saveUserData(data?.results));
  } else {
    action?.loading && action?.loading(false);
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(saveUserData(null));
  }
}

// send mobile otp api
export function* sendMobileOtpApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.SEND_MOBILE_OTP,
    action.payload,
  );

  if (data?.isSucceded) {
    Toast.show({
      type: 'success',
      text1: data?.message,
    });
    yield put(showLoader(false));
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

// verify mobile otp
export function* verifyMobileOtpApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.VERIFY_MOBILE_OTP,
    action.payload,
  );

  if (data?.isSucceded) {
    yield put({ type: SagaActions.USER_DATA, payload: {} });
    yield put(showLoader(false));
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

// upload attachment otp
export function* uploadAttachmentApi(action) {
  yield put(showLoader(true));

  const data = yield call(
    callApiService,
    SagaActions.UPLOAD_ATTACHMENT,
    action.payload,
  );

  if (data?.isSucceded) {
    if(action?.payload?.images?.type != "video/mp4"){
      yield put(showLoader(false));
    }
    action?.callback &&
      action?.callback(null, { ...data, success: true, status: data?.status });
  } else {
    action?.callback &&
      action?.callback(true, {
        success: false,
        message: data?.message,
        status: data?.status,
      });
    Toast.show({
      type: 'error',
      text1: data?.message,
    });
    yield put(showLoader(false));
  }
}

/**
 * Watch api function
 */
export function* watchLoginApi() {
  yield takeLatest(SagaActions.LOGIN_USER, loginApi);
}

export function* watchLogoutApi() {
  yield takeLatest(SagaActions.LOGOUT_USER, logoutApi);
}

export function* watchSignupApi() {
  yield takeLatest(SagaActions.SIGNUP_USER, signupApi);
}

export function* watchGetUserDataApi() {
  yield takeLatest(SagaActions.USER_DATA, getUserDataApi);
}

export function* watchVerifyOtpApi() {
  yield takeLatest(SagaActions.VERIFY_OTP, verifyOtpApi);
}

export function* watchSendOtpApi() {
  yield takeLatest(SagaActions.SEND_OTP, sendOtpApi);
}

export function* watchSendOtpSignupApi() {
  yield takeLatest(SagaActions.SEND_OTP_SIGNUP, sendOtpSignupApi);
}

export function* watchVerifyOtpSignupApi() {
  yield takeLatest(SagaActions.VERIFY_OTP_SIGNUP, verifyOtpSignupApi);
}
export function* watchSendMobileOtpApi() {
  yield takeLatest(SagaActions.SEND_MOBILE_OTP, sendMobileOtpApi);
}
export function* watchVerifyMobileOtpApi() {
  yield takeLatest(SagaActions.VERIFY_MOBILE_OTP, verifyMobileOtpApi);
}
export function* watchUploadAttachmentApi() {
  yield takeLatest(SagaActions.UPLOAD_ATTACHMENT, uploadAttachmentApi);
}

export function* watchUpdateFcmTokenApi() {
  yield takeLatest(SagaActions.UPDATE_FCM_TOKEN, updateFcmTokenApi);
}