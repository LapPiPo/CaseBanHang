import axios from "axios";
import {URL_PRODUCTS, URL_USERS} from "./URL";

export async function getUser(){
    let response = await axios.get(URL_USERS);
    return response.data;
}
export async function postUser(user){
    return await axios.post(URL_USERS, user);
}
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