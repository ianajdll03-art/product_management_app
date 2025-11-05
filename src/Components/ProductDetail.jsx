import React from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetail.css";

const ProductDetail = ({ products }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="product-detail-container">
      <Link to="/">← Back to Product List</Link>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} className="product-image" />
      <p>
        <strong>Category:</strong> {product.category}
      </p>
      <p>
        <strong>Price:</strong> ${product.price.toFixed(2)}
      </p>
      <p>
        <strong>Quantity:</strong> {product.quantity}
      </p>
      <p>
        <strong>Rating:</strong> {product.rating}
      </p>
      <p>
        <strong>Description:</strong> {product.description}
      </p>
      <p>
        <strong>Specifications:</strong> {product.specifications}
      </p>
    </div>
  );
};

export default ProductDetail;
