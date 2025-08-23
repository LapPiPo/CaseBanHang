import {Routes, Route} from "react-router-dom";
import Register from "./Main/Register/Register";
import Login from "./Main/Login/Login";
import Home from "./Main/home/Home";
import ListProducts from "./Main/home/ListProducts";
import CartPage from "./Main/User/CartPage";
import AddProduct from "./Main/Admin/AddProduct";
import ProductDetailPage from "./Main/home/ProductDetailPage";
import EditProductPage from "./Main/Admin/EditProducts";
import EditUser from "./Main/User/EditUser";
import InfomationOrdersEdit from "./Main/User/InfomationOrdersEdit";
import Orders from "./Main/User/Orders";
import OrdersAdmin from "./Main/Admin/OrdersAdmin";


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
             <Route path={'edit-user/:id'} element={<EditUser/>}/>
             <Route path={'edit-info/:id'} element={<InfomationOrdersEdit/>}/>
             <Route path={'orders-user/:id'} element={<Orders/>}/>
             <Route path={'orders-admin/:id'} element={<OrdersAdmin/>}/>
           </Route>
       </Routes>

   </>
  );
}

export default App;
