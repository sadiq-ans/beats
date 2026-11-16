import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ShopAll from "./pages/ShopAll";
import CollectionPage from "./pages/CollectionPage";
import ProductPage from "./pages/ProductPage";
import Error404 from "./pages/Error404"
import "./styles/responsive.css"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/shop-all" element={<ShopAll />} /> */}
        <Route path="/collections" element={<CollectionPage />} />
        <Route path="/products" element={<ShopAll />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </>
  )
}

export default App
