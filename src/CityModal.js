function CityModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  const handleModalContentClick = (event) => {
    event.stopPropagation();
  };

  return (
    <div className="city-modal-overlay" onClick={onClose}>
      <div className="city-modal-content" onClick={handleModalContentClick}>
        <button className="city-modal-close-button" onClick={onClose}>&times;</button>
        
        <h2 className="city-modal-title">Виберіть своє місто</h2>
        
        <p className="city-modal-description">
          Вибір міста допоможе надати актуальну інформацію про наявність
          товару, його ціни і способів доставки в машому місці! Цу допоможе
          зберегти більше вільного часу для вас!
        </p>
        
        <div className="city-modal-major-cities">
          <button className="city-modal-city-button">Київ</button>
          <button className="city-modal-city-button">Харків</button>
          <button className="city-modal-city-button">Одеса</button>
          <button className="city-modal-city-button">Дніпро</button>
        </div>
        
        <label className="city-modal-search-label" htmlFor="city-search">
          Введіть населений пункт України
        </label>
        <input
          id="city-search"
          name="city-search"
          className="city-modal-search-input"
          type="text"
        />
      </div>
    </div>
  );
}

export default CityModal;