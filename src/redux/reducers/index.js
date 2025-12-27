import {combineReducers} from 'redux';
import authReducer from './authReducer';
import UIReducer from './UIReducer';
import productReducer from './productReducer';
import cartReducer from './cartReducer'


export default combineReducers({
  authReducer,
  UIReducer,
  productReducer,
  cartReducer,
});
