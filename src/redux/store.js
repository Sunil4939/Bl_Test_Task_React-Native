import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import reducers from './reducers'; // Ensure correct import
import rootSaga from './sagas';
import { SagaActions } from './sagas/SagaActions';

const sagaMiddleware = createSagaMiddleware();

const rootReducer = (state, action) => {
  if (action.type === SagaActions.LOGOUT) {
    // state = undefined; // Clear the entire state

    return {
      // homeReducer: state.homeReducer,
      // Set other parts to undefined to clear them
    };
  }
  return reducers(state, action);
};

/* create a middleware with default middleware and saga middleware */
const store = configureStore({
  reducer: rootReducer, // Ensure this is not undefined
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false, serializableCheck: false, }).concat(sagaMiddleware),
});

/* run the saga middleware with root saga */
sagaMiddleware.run(rootSaga);

export { store };
