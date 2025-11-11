
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Components from "./pages/Components";
import Home from "./pages/Home";
import Calculator from "./pages/Calculator";
import Animation from "./pages/Animation";
import ForwardToHome from "./pages/ForwardToHome";
import AppLayout from "./layouts/AppLayout";
import Todos from "./pages/Todos";
import { useState, useEffect } from "react";
import Products from "./pages/products";
import Carts from "./pages/Carts";
import Login from "./pages/login/login";

import { fetchProducts } from "./data/products"

function App() {
  const [token, setToken] = useState('')

  const [products, setProducts] = useState([])
  const [carts, setCarts] = useState([])

  useEffect(() => {
    setProducts(fetchProducts())
  }, [])

  useEffect(() => console.log(products), [products])

  if (token === "") {
    return (<Login setToken = {setToken}/>)
  } else {

    return (
      <BrowserRouter basename="/csi205/">
        <Routes>
          <Route element={<AppLayout products={products}
            carts={carts} />}>
            <Route index element={<Home />} />
            <Route path="home" element={<Home />} />
            <Route path="components" element={<Components />} />
            <Route path="animation" element={<Animation />} />
            <Route path="calculator" element={<Calculator />} />
            <Route path="todos" element={<Todos />} />
            <Route path="products" element={<Products products={products} carts={carts} setCarts={setCarts} />} />
            <Route path="carts" element={<Carts carts={carts} setCarts={setCarts} />} />
            <Route path="*" element={<ForwardToHome />} />
          </Route>
        </Routes>
      </BrowserRouter>
    );
  }


}

export default App;