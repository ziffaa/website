import React from 'react';
import CategoryCard from './CategoryCard';

function FeaturedSeasonal() {
  return (
    <div className="featured-seasonal-container">
      <div className="featured-seasonal-content">
        <h2 className="seasonal-title">Сенсації сезону</h2>
        <div className="seasonal-grid-layout">
          <CategoryCard
            className="card-1"
            title="Свічки та аромати"
            imageUrl="/image-candles.png"
          />
          <CategoryCard
            className="card-2"
            title="LED лампи"
            imageUrl="/image-lamp.png"
          />
          <CategoryCard
            className="card-3"
            title="Стакани"
            imageUrl="/image-glass.png"
          />
          <CategoryCard
            className="card-4"
            title="Кошики для зберігання"
            imageUrl="/image-basket.png"
          />
          <CategoryCard
            className="card-5"
            title="Посуд з нової колекції"
            imageUrl="/image-flute-glass.png"
          />
        </div>
      </div>
    </div>
  );
}

export default FeaturedSeasonal;