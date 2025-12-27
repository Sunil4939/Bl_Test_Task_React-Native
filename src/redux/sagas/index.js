import { all, fork } from 'redux-saga/effects';
// import {
//   watchGetUserDataApi,
//   watchLoginApi,
//   watchLogoutApi,
//   watchSendMobileOtpApi,
//   watchSendOtpApi,
//   watchSendOtpSignupApi,
//   watchSignupApi,
//   watchUpdateFcmTokenApi,
//   watchUploadAttachmentApi,
//   watchVerifyMobileOtpApi,
//   watchVerifyOtpApi,
//   watchVerifyOtpSignupApi,
// } from './authSaga';
import {watchGetAllProductsApi} from './productSaga'

export default function* rootSaga() {
  return yield all([
    // fork(watchLoginApi),
    // fork(watchSignupApi),
    // fork(watchLogoutApi),
    // fork(watchVerifyOtpApi),
    // fork(watchSendOtpApi),
    // fork(watchSendMobileOtpApi),
    // fork(watchVerifyMobileOtpApi),
    // fork(watchGetUserDataApi),
    // fork(watchSendOtpSignupApi),
    // fork(watchVerifyOtpSignupApi),
    fork(watchGetAllProductsApi),
  ]);
}
