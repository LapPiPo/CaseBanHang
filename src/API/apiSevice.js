import axios from "axios";
import {URL_USERS} from "./URL";

export async function getUser(){
    let response = await axios.get(URL_USERS);
    return response.data;
}
export async function postUser(user){
    return await axios.post(URL_USERS, user);
}