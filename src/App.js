import {Routes, Route} from "react-router-dom";
import Register from "./Main/Register/Register";
import Login from "./Main/Login/Login";
import Home from "./Main/home/Home";
import ListProducts from "./Main/home/ListProducts";
import CartPage from "./Main/User/CartPage";
import AddProduct from "./Main/Products/AddProduct";
import ProductDetailPage from "./Main/Products/ProductDetailPage";
import EditProductPage from "./Main/Products/EditProducts";


function App() {
  return (
   <>
       <Routes>
           <Route path="login" element={<Login />} />
           <Route path="register" element={<Register/>} />
           <Route path="/" element={<Home/>}>
             <Route index element={<ListProducts />}/>
             <Route path={'cart-page/:id'} element={<CartPage />}/>
             <Route path={'add-product'} element={<AddProduct />}/>
             <Route path={'detail-product/:id'} element={<ProductDetailPage/>}/>
             <Route path={'edit-product/:id'} element={<EditProductPage/>}/>
           </Route>
       </Routes>

   </>
  );
}

export default App;
