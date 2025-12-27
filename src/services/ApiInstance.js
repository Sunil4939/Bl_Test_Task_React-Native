import AsyncStorage from '@react-native-async-storage/async-storage';
import Axios from 'axios';
import {SagaActions} from '../redux/sagas/SagaActions';
import {ApiCalls} from './ApiCalls';
import {asyncKeys, routes} from '../config';
import {store} from '../redux/store';
import {goToLogin} from '../utils/NavigationRef';

const handleLogout = async () => {
  try {
    await AsyncStorage.clear();
    store.dispatch({
      type: SagaActions.LOGOUT_USER,
      payload: {local: true, showLoad: false},
    });
    goToLogin(routes.WELCOME);
  } catch (error) {
    console.log('Error during logout:', error);
  }
};

const httpPostRequest = async ({apiUrl, jsonBody, apiType}) => {
  let data;

  let contentType = apiType == SagaActions.EDIT_PROFILE ? 'multipart/form-data' : 'application/json';

  if (contentType == 'multipart/form-data') {
    data = PrepareFormData(jsonBody);
  } else {
    data = jsonBody;
  }

  const token = (await AsyncStorage.getItem(asyncKeys.USER_TOKEN)) || '';

  const response = await Axios.post(apiUrl, data, {
    headers: {
      Accept: 'application/json',
      'Content-Type': contentType,
      'x-auth-token-user': token,
      // 'x-buyer-language': language,
      'x-user-role': 'Normal',
    },
  })
    .then(response => {
      console.log('response?.data : ', response?.data);
      response = {
        ...response?.data,
        isSucceded: response?.data?.error == false ? true : false,
        status: response?.status,
      };

      return response;
    })
    .catch(error => {
      console.log('post api err : ', error);
      error = error?.response?.data
        ? {
            ...error?.response?.data,
            status: error?.status,
            message: error?.response?.data?.message || 'Server Error',
            isSucceded: false,
          }
        : {
            message: error?.message || 'Server Error',
            status: error?.status,
            isSucceded: false,
          };

      if (error?.status == 401) {
        handleLogout();
      }

      return error;
    });
  return response;
};

const httpPutRequest = async ({apiUrl, jsonBody, apiType}) => {
  let data;
  let contentType =
    apiType == SagaActions.EDIT_PROFILE
      ? 'multipart/form-data'
      : 'application/json';

  if (contentType == 'multipart/form-data') {
    data = PrepareFormData(jsonBody);
  } else {
    data = jsonBody;
  }

  const token = (await AsyncStorage.getItem(asyncKeys.USER_TOKEN)) || '';

  const response = await Axios.put(apiUrl, data, {
    headers: {
      Accept: 'application/json',
      'Content-Type': contentType,
      'x-auth-token-user': token,
      // 'x-buyer-language': language,
      'x-user-role': 'Normal',
    },
  })
    .then(response => {
      // console.log('put api res : ', response?.data)
      response = {
        ...response?.data,
        isSucceded: response?.data?.error == false ? true : false,
        status: response?.status,
      };

      return response;
    })
    .catch(error => {
      console.log('put api error : ', error);
      error = error?.response?.data
        ? {
            ...error?.response?.data,
            status: error?.status,
            message: error?.response?.data?.message || 'Server Error',
            isSucceded: false,
          }
        : {
            message: error?.message || 'Server Error',
            status: error?.status,
            isSucceded: false,
          };

      if (error?.status == 401) {
        handleLogout();
      }

      return error;
    });
  return response;
};

const httpPatchRequest = async ({apiUrl, jsonBody, apiType}) => {
  let data;
  let contentType =
    apiType == SagaActions.EDIT_PROFILE
      ? 'multipart/form-data'
      : 'application/json';

  if (contentType == 'multipart/form-data') {
    data = PrepareFormData(jsonBody);
  } else {
    data = jsonBody;
  }

  const token = (await AsyncStorage.getItem(asyncKeys.USER_TOKEN)) || '';

  console.log('patch request token: ', apiUrl, jsonBody );

  const response = await Axios.patch(apiUrl, data, {
    headers: {
      Accept: 'application/json',
      'Content-Type': contentType,
      'x-auth-token-user': token,
      // 'x-buyer-language': language,
      'x-user-role': 'Normal',
    },
  })
    .then(response => {
      response = {
        ...response?.data,
        isSucceded: response?.data?.error == false ? true : false,
        status: response?.status,
      };

      return response;
    })
    .catch(error => {
      error = error?.response?.data
        ? {
            ...error?.response?.data,
            status: error?.status,
            message: error?.response?.data?.message || 'Server Error',
            isSucceded: false,
          }
        : {
            message: error?.message || 'Server Error',
            status: error?.status,
            isSucceded: false,
          };
      console.log('patch req err : ', error);
      if (error?.status == 401) {
        handleLogout();
      }

      return error;
    });
  return response;
};

const httpDeleteRequest = async ({apiUrl, jsonBody, apiType}) => {
  const token = (await AsyncStorage.getItem(asyncKeys.USER_TOKEN)) || '';

  // console.log("delete request token: ", token)
  const response = await Axios.delete(apiUrl, {
    data: jsonBody,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'x-auth-token-user': token,
      'x-user-role': 'Normal',
    },
  })
    .then(response => {
      response = {
        ...response?.data,
        isSucceded: response?.data?.error == false ? true : false,
        status: response?.status,
      };

      return response;
    })
    .catch(error => {
      error = error?.response?.data
        ? {
            ...error?.response?.data,
            status: error?.status,
            message: error?.response?.data?.message || 'Server Error',
            isSucceded: false,
          }
        : {
            message: error?.message || 'Server Error',
            status: error?.status,
            isSucceded: false,
          };

          console.log('delete api err : ', error);

      if (error?.status == 401) {
        handleLogout();
      }

      return error;
    });
  return response;
};

const httpGetRequest = async ({apiUrl, jsonBody}) => {
  const token = (await AsyncStorage.getItem(asyncKeys.USER_TOKEN)) || '';

  console.log('get request token: ', apiUrl, token);

  const response = await Axios.get(apiUrl, {
    // params: jsonBody,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'x-auth-token-user': token,
      // 'x-buyer-language': language,
      'x-user-role': 'Normal',
    },
  })
    .then(response => {
      response = {
        ...response?.data,
        isSucceded: response?.data?.error == false ? true : false,
        status: response?.status,
      };

      return response;
    })
    .catch(error => {
      console.log('get api error: ', error);
      error = error?.response?.data
        ? {
            ...error?.response?.data,
            status: error?.status,
            message: error?.response?.data?.message || 'Server Error',
            isSucceded: false,
          }
        : {
            message: error?.message || 'Server Error',
            status: error?.status,
            isSucceded: false,
          };

      if (error?.status == 401 || error?.status == 403) {
        handleLogout();
      }

      return error;
    });
  return response;
};

export const callApiService = async (apiType, jsonBody) => {
  const request = ApiCalls({apiType});
  let apiUrl = request.requestUrl;
  console.log(apiUrl);

  const extraUriStr = jsonBody?.uri ? `${jsonBody.uri}` : null;
  console.log('extraUriStr', extraUriStr);
  apiUrl = extraUriStr ? `${apiUrl}${extraUriStr}` : apiUrl;

  if (request.requestType === 'POST') {

    console.log('Post', jsonBody, apiType);
    const req = await httpPostRequest({apiUrl, jsonBody, apiType});
    return req;
  }
  if (request.requestType === 'PUT') {
    console.log('httpPutRequest : ');
    const req = await httpPutRequest({apiUrl, jsonBody, apiType});
    return req;
  }

  if (request.requestType === 'GET') {
    // console.log('Get ', apiUrl);
    const req = await httpGetRequest({apiUrl, jsonBody, apiType});
    return req;
  }

  if (request.requestType === 'PATCH') {
    console.log('PATCH ', apiUrl);
    const req = await httpPatchRequest({apiUrl, jsonBody, apiType});
    return req;
  }

  if (request.requestType === 'DELETE') {
    console.log('DELETE ', apiUrl);
    const req = await httpDeleteRequest({apiUrl, jsonBody, apiType});
    return req;
  }

  return {message: 'error'};
};

const PrepareFormData = body => {
  try {
    const formData = new FormData();
    if (typeof body === 'object') {
      Object.keys(body).forEach(key => {
        if (Array.isArray(body[key])) {
          body[key].forEach(element => {
            formData.append(`${key}`, element);
          });
        } else {
          if (
            body[key] === null ||
            body[key] === undefined ||
            body[key] === ''
          ) {
            // Skip empty values
          } else {
            formData.append(key, body[key]);
          }
        }
      });

      console.log('formData:', formData);
      return formData;
    }
  } catch (error) {
    console.log(error);
  }
  return null;
};
