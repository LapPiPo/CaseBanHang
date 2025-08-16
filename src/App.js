import {Routes, Route} from "react-router-dom";
import Register from "./Main/Register/Register";
import Login from "./Main/Login/Login";
import Home from "./Main/home/Home";
import Products from "./Main/Products/Products";
import ListProducts from "./Main/home/ListProducts";


function App() {
  return (
   <>
       <Routes>
           <Route path="login" element={<Login />} />
           <Route path="register" element={<Register/>} />
           <Route path="/" element={<Home/>}>
             <Route path="main" element={<Products />} />
             <Route index element={<ListProducts />} />
           </Route>
       </Routes>

   </>
  );
}

export default App;
