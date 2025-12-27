import { SagaActions } from '../redux/sagas/SagaActions';
import ApiUrls from './ApiUrls';

export const ApiCalls = ({ apiType }) => {
  let requestType = '';
  let requestUrl = '';

  switch (apiType) {
    // ================ GET REQUEST =================
    case SagaActions.GET_ALL_PRODUCTS:
      requestType = 'GET';
      requestUrl = ApiUrls.GET_ALL_PRODUCTS_URL;
      break;

    case SagaActions.USER_DATA:
      requestType = 'GET';
      requestUrl = ApiUrls.USER_DATA_URL;
      break;
    case SagaActions.LOGOUT_USER:
      requestType = 'GET';
      requestUrl = ApiUrls.LOGOUT_USER_URL;
      break;

    /* ==================== POST REQUESTS ====================  */

    case SagaActions.SIGNUP_USER:
      requestType = 'POST';
      requestUrl = ApiUrls.SIGNUP_USER_URL;
      break;

    case SagaActions.LOGIN_USER:
      requestType = 'POST';
      requestUrl = ApiUrls.LOGIN_URL;
      break;

    // =================== PUT REQUESTS ====================


    // ================== PATCH REQUESTS ====================



    /* ==================== DELETE REQUESTS ====================  */


    default:
      requestType = '';
      requestUrl = '';
      break;
  }
  return { requestType, requestUrl };
};
