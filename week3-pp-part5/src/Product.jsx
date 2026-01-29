import React from 'react';

function Product({ product }) {
  return (
    <div className="product">
      <h2 className="product-name">{product.name}</h2>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Category:</strong> {product.category}</p>
    </div>
  );
}

export default Product;