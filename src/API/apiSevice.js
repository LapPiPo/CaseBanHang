import axios from "axios";
import {URL_ORDER, URL_ORDERS, URL_PRODUCTS, URL_USERS} from "./URL";

//quản lý user
export async function getUser(){
    let response = await axios.get(URL_USERS);
    return response.data;
}
export async function postUser(user){
    return await axios.post(URL_USERS, user);
}
export async function putUser(id, user){
    return await axios.put(`${URL_USERS}/${id}`, user);
}
export async function deleteUser(id){
    return await axios.delete(`${URL_USERS}/${id}`);
}

//quản lý ản phẩm
export async function getProducts(){
    let response = await axios.get(URL_PRODUCTS);
    return response.data;
}
export async function postProducts(product){
    return await axios.post(URL_PRODUCTS, product);
}
export async function putProducts(id, product){
    return await axios.put(`${URL_PRODUCTS}/${id}`, product);
}
export async function deleteProducts(id){
    return await axios.delete(`${URL_PRODUCTS}/${id}`);
}

//quản lý đơn hàng
export async function getOrder(){
    let response = await axios.get(URL_ORDERS);
    return response.data;
}
export async function postOrder(order){
    return await axios.post(URL_ORDERS, order);
}
export async function putOrder(id, order){
    return await axios.put(`${URL_ORDERS}/${id}`, order);
}
export async function deleteOrder(id){
    return await axios.delete(`${URL_ORDERS}/${id}`);
}