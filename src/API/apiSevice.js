import axios from "axios";
import {URL_PRODUCTS, URL_USERS} from "./URL";

//quản lý user
export async function getUser(){
    let response = await axios.get(URL_USERS);
    return response.data;
}
export async function postUser(user){
    return await axios.post(URL_USERS, user);
}
export async function putUser(id, product){
    return await axios.put(`${URL_USERS}/${id}`, product);
}
export async function deleteUser(id){
    return await axios.delete(`${URL_USERS}/${id}`);
}

//quản lý ản phẩm
export async function getProducts(){
    let response = await axios.get(URL_PRODUCTS);
    console.log("Dữ liệu nhận được từ API:", response.data)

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