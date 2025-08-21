import React from 'react';
import ProductCard from './ProductCard';
import RectButton from './RectButton';

function FeaturedProducts() {
  return (
    <div className="featured-products-container">
      <div className="featured-products-content">
        <h2 className="products-title">Хіти в каталогах</h2>

        <div className="products-tabs">
          <RectButton text={"Страви"} hoverTextColor='#CA9F14'/>
          <RectButton text={"Вази"} hoverTextColor='#CA9F14'/>
          <RectButton text={"Подарункові карти"} hoverTextColor='#CA9F14'/>
        </div>

        <div className="products-grid-layout">
          <ProductCard
            imageUrl="/product-leaf-dish.png"
            nameLine1="Блюдо алюмінієве"
            nameLine2="Лист клена срібло"
            price="736"
          />
          <ProductCard
            imageUrl="/product-blue-dish.png"
            nameLine1="Блюдо скляне"
            nameLine2="перламутро-голубе"
            price="498"
          />
          <ProductCard
            imageUrl="/product-cocktail-glass.png"
            nameLine1="Келихи"
            nameLine2="Коктейльний зол"
            price="1120"
          />
          <ProductCard
            imageUrl="/product-christmas-mug.png"
            nameLine1="Чашка з кришкою та ложкою"
            nameLine2="Сніговичок"
            price="369"
          />
        </div>
      </div>
    </div>
  );
}

export default FeaturedProducts;