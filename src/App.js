import {Routes, Route} from "react-router-dom";
import Register from "./Main/Register/Register";
import Login from "./Main/Login/Login";
import Home from "./Main/home/Home";
import ListProducts from "./Main/home/ListProducts";
import CartPage from "./Main/User/CartPage";


function App() {
  return (
   <>
       <Routes>
           <Route path="login" element={<Login />} />
           <Route path="register" element={<Register/>} />
           <Route path="/" element={<Home/>}>
             <Route index element={<ListProducts />} />
             <Route path={'cart-page/:id'} element={<CartPage />} />
           </Route>
       </Routes>

   </>
  );
}

export default App;
