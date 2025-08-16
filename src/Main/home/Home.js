import Header from "../Header/Header";
import {Outlet} from "react-router-dom";
import {useEffect, useState} from "react";

export default function Home(){
    const [currentUser, setCurrentUser] = useState(null);
    useEffect(()=>{
        const saveUser = localStorage.getItem("currentUser");
        if(saveUser){
        setCurrentUser(JSON.parse(saveUser));}
        else{setCurrentUser(null)}
    },[])

    function handleLogOut(){
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
    }

    return (
        <>
            <Header currentUser={currentUser} onLogOut={handleLogOut}/>
            <Outlet context={{ currentUser, setCurrentUser }}/>
        </>
    )
}