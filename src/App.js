import {Routes, Route} from "react-router-dom";
import Register from "./Main/Register/Register";
import Login from "./Main/Login/Login";
import Home from "./Main/home/Home";
import Dashboard from "./Main/Dashboard";

function App() {
  return (
   <>
     <h1>dự án bán hàng</h1>

       <Routes>
           <Route path="login" element={<Login />} />
           <Route path="register" element={<Register/>} />
           <Route path="/" element={<Home/>}>
             <Route path="main" element={<Dashboard />} />
           </Route>
       </Routes>

   </>
  );
}

export default App;
