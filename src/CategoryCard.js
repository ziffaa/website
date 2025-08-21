import RectButton from "./RectButton";

function CategoryCard({ title, imageUrl, className }) {
  return (
    <div className={`card ${className}`}>
      <img className="category-card-image" src={process.env.PUBLIC_URL + imageUrl} alt={title} />
      <div className="category-card-overlay">
        <h3 className="category-card-title">{title}</h3>
        <RectButton text={"До каталогу →"} bgColor="#CA9F14"/>
      </div>
    </div>
  );
}

export default CategoryCard;