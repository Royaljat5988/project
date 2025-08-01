import React from 'react';
import { useParams } from 'react-router-dom';
import dummyproduct from './Product.js'; // same dummy file


function ProductDetail() {
  const { id } = useParams();
  const product = dummyproduct.find((p) => p.id === parseInt(id))

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width="300" />
      <p>Price: ₹{product.price}</p>
      <p>{product.description}</p>
      <button>Buy now </button>
    </div>
  );
}

export default ProductDetail;