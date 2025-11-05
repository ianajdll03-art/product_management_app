import React from "react";
import { Link } from "react-router-dom";
import "./ProductList.css";

const ProductList = ({ products, updateQuantity, overallTotal }) => {
  return (
    <>
      <table className="product-table">
        <thead>
          <tr>
            <th>Feature Image</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const subtotal = product.price * product.quantity;
            return (
              <tr
                key={product.id}
                className={product.quantity < 5 ? "low-stock" : ""}
              >
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    width={50}
                    height={50}
                  />
                </td>
                <td>
                  <Link to={`/product/${product.id}`}>{product.name}</Link>
                </td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.quantity}</td>
                <td>${subtotal.toFixed(2)}</td>
                <td>
                  <button
                    onClick={() =>
                      updateQuantity(product.id, product.quantity + 1)
                    }
                  >
                    +
                  </button>
                  <button
                    onClick={() =>
                      updateQuantity(product.id, Math.max(0, product.quantity - 1))
                    }
                    disabled={product.quantity === 0}
                  >
                    -
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3>Total: ${overallTotal.toFixed(2)}</h3>
    </>
  );
};

export default ProductList;
