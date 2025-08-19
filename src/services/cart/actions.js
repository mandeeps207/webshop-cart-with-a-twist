import { LOAD_CART, ADD_PRODUCT, REMOVE_PRODUCT, CHANGE_PRODUCT_QUANTITY, ADD_CART, REMOVE_CART, UPDATE_CART_NAME, SELECT_CART, ADD_ITEM_TO_CART, REMOVE_ITEM_FROM_CART, UPDATE_CART_ITEM, GET_BAG } from './actionTypes';

export const loadCart = products => ({
  type: LOAD_CART,
  payload: products
});

export const addProduct = product => ({
  type: ADD_PRODUCT,
  payload: product
});

export const removeProduct = product => ({
  type: REMOVE_PRODUCT,
  payload: product
});

export const changeProductQuantity = product => ({
  type: CHANGE_PRODUCT_QUANTITY,
  payload: product
});

// Editing starts from here....
export const showCart = carts => ({
  type: GET_BAG,
  payload: carts
});

export const addCart = () => ({
  type: ADD_CART
});

export const removeCart = cart => ({
  type: REMOVE_CART,
  payload: cart
});

export const updateCartName = cart => ({
  type: UPDATE_CART_NAME,
  payload: cart
});

export const selectCart = cart => ({
  type: SELECT_CART,
  payload: cart
});

export const addItemToCart = item => ({
  type: ADD_ITEM_TO_CART,
  payload: item
});

export const updateCartItem = item => ({
  type: UPDATE_CART_ITEM,
  payload: item
});

export const removeItemFromCart = item => ({
  type: REMOVE_ITEM_FROM_CART,
  payload: item
});