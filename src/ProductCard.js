import React from 'react';
import { Heart, ShoppingBasket } from 'lucide-react';

function ProductCard({ imageUrl, nameLine1, nameLine2, price }) {
  return (
    <div className="product-card">
      <button className="product-card-wishlist-button">
        <Heart size={24} />
      </button>

      <div className="product-card-image-container">
        <img
          className="product-card-image"
          src={process.env.PUBLIC_URL + imageUrl}
          alt={`${nameLine1} ${nameLine2}`}
        />
      </div>

      <div className="product-card-info">
        <div className="product-card-name">
          <span className="product-card-name-line1">{nameLine1}</span>
          <span className="product-card-name-line2">{nameLine2}</span>
        </div>
        <div className="product-card-footer">
          <p className="product-card-price">{price}₴</p>
          <button className="product-card-cart-button">
            <ShoppingBasket size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;