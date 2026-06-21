import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./assets/pages/Home.jsx";
import AddProduct from "./assets/pages/AddProduct.jsx";

import { ProductProvider } from "./assets/context/ProductContext.jsx";
import ProductDetail from "./assets/pages/ProductDetail.jsx";
function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <div className="container">

          <h2>My PBL React App</h2>

          <nav>
            <Link to="/">Home</Link>
            <Link to="/add">Add Product</Link>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddProduct />} />

            {/* Product detail route */}
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* Nested route */}
            <Route path="/add/info" element={<h4>Extra Info Page</h4>} />
          </Routes>

        </div>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;