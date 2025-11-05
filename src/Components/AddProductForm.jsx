import React, { useState } from "react";
import "./AddProductForm.css";

const AddProductForm = ({ addProduct }) => {
  const [formData, setFormData] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    specifications: "",
    rating: "",
    price: "",
    quantity: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    return Object.values(formData).every((field) => field.trim() !== "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      setError("Please fill all fields");
      return;
    }
    setError("");
    addProduct({
      ...formData,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity),
      rating: parseFloat(formData.rating),
    });
    setFormData({
      image: "",
      name: "",
      category: "",
      description: "",
      specifications: "",
      rating: "",
      price: "",
      quantity: "",
    });
  };

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>
      {error && <p className="error">{error}</p>}

      <input
        type="text"
        name="image"
        placeholder="Feature Image URL"
        value={formData.image}
        onChange={handleChange}
      />
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />
      <textarea
        name="specifications"
        placeholder="Specifications"
        value={formData.specifications}
        onChange={handleChange}
      />
      <input
        type="number"
        step="0.1"
        name="rating"
        placeholder="Rating"
        value={formData.rating}
        onChange={handleChange}
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />
      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
      />
      <button type="submit" disabled={!isFormValid()}>
        Add Product
      </button>
    </form>
  );
};

export default AddProductForm;
