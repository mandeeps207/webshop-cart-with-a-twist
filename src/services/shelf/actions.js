import { FETCH_PRODUCTS } from './actionTypes';
import axios from 'axios';
import { productsAPI } from '../util';
export const fetchProducts = (favs, addToSort, removeFromSort, selected, availables, filters, callback) => dispatch => {
  return axios
    .get(productsAPI)
    .then(res => {
      let { products } = res.data;
      let filteredProduct = [];
      let filterType = {};
      let tags = [];
      products.forEach(product => {
        if( Array.isArray(product.tags) ){
          product.tags.forEach(tag => {
            if( !tags.includes(tag) && !availables.includes(tag) ){
              tags.push(tag);
            }
          });
        }
      });
      if( favs.length > 0 && !availables.includes("favs") ){
        tags.push("favs");
      } else if(favs.length === 0) {
        removeFromSort("favs");
      }
      tags.forEach(elem => {
        addToSort(elem);
      });
      if( selected.length > 0 ){
        products = products.filter(product => {
          let isAddable = false;
          if( Array.isArray(product.tags) ){
            product.tags.forEach(tag =>{
              if( selected.includes(tag) ){
                isAddable = true;
              }
            });
          }
          if( selected.includes("favs") && favs.length > 0 ){
            favs.forEach(item => {
              if( item.id === product.id ){
                isAddable = true;
              }
            })
          }
          if( isAddable ){
            return product;
          }
          return false;
        });
      }
      if( filters === "name" ){
        products.forEach((product, index) => {
          filterType[product.title] = index;
        });
        Object.keys(filterType).sort().forEach(value => {
          products.forEach(item => {
            if(item.title === value){
              filteredProduct.push(item);
            }
          });
        });
      }
      else if( filters === "lowToHigh" ){
        filteredProduct = products.sort((a, b) => {return a.price - b.price});
      }
      else if( filters === "highToLow" ){
        filteredProduct = products.sort((a, b) => {return b.price - a.price});
      }
      else{
        products.forEach((product, index) => {
          filterType[product.style] = index;
        });
        Object.keys(filterType).sort().forEach(value => {
          products.forEach(item => {
            if(item.style === value){
              filteredProduct.push(item);
            }
          });
        });
      }
      if (!!callback) {
        callback();
      }
      return dispatch({
        type: FETCH_PRODUCTS,
        payload: filteredProduct
      });
    })
    .catch(err => {
      console.log('Could not fetch products. Try again later.');
    });
};