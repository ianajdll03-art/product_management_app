import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import AddProductForm from "./Components/AddProductForm.jsx";
import ProductList from "./Components/ProductList.jsx";
import ProductDetail from "./Components/ProductDetail.jsx";

const MainLayout = () => (
  <div className="container">
    <h1>Product Management App</h1>
    <Outlet />
  </div>
);

const App = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      image: "/images/smartphones.jpg",
      name: "XYZ Smartphone",
      category: "Electronics",
      price: 30,
      quantity: 1,
      description: "A flagship smartphone with a 6.5-inch HD display, 48 MP camera, and long-lasting battery.",
      specifications: "Android OS, Octa-core processor, 8GB RAM, 128GB storage, Fast charging.",
      rating: 4.7,
    },
    {
      id: 2,
      image: "/images/headphone.webp",
      name: "AirSound Wireless Headphones",
      category: "Audio",
      price: 21,
      quantity: 1,
      description: "Noise-cancelling over-ear headphones with Bluetooth 5.0 and 20-hour battery life.",
      specifications: "Bluetooth 5.0, 40mm drivers, Built-in microphone, Foldable design.",
      rating: 4.4,
    },
    {
      id: 3,
      image: "/images/canon.jpg",
      name: "Canon EOS R6",
      category: "Photography",
      price: 100,
      quantity: 1,
      description: "Full-frame mirrorless camera with 20 MP sensor and 4K video recording.",
      specifications: "RF lens mount, Image stabilization, Wi-Fi, Touchscreen LCD.",
      rating: 4.8,
    },
  ]);

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
  };

  const updateQuantity = (id, newQuantity) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, quantity: newQuantity } : product
      )
    );
  };

  const overallTotal = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <>
                <AddProductForm addProduct={addProduct} />
                <ProductList
                  products={products}
                  updateQuantity={updateQuantity}
                  overallTotal={overallTotal}
                />
              </>
            }
          />
          <Route path="product/:id" element={<ProductDetail products={products} />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
