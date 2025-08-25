import React from 'react';
import { Phone, Clock } from 'lucide-react';

function PhoneInfoPopover({ onClose }) {
  return (
    <div className="phone-popover">
      <button className="phone-popover-close-button" onClick={onClose}>&times;</button>
      
      <div className="phone-popover-column">
        <h3 className="phone-popover-title">Гаряча лінія</h3>
        <div className="phone-popover-section-content">
          <Phone className="phone-popover-icon" />
          <div className="phone-popover-details">
            <a href="tel:+380959559595" className="phone-popover-text">+380 95 955 95 95</a>
            <a href="tel:+380989889898" className="phone-popover-text">+380 98 988 98 98</a>
          </div>
        </div>
      </div>

      <div className="phone-popover-column">
        <h3 className="phone-popover-title">Ми працюємо</h3>
        <div className="phone-popover-section-content">
          <Clock className="phone-popover-icon" />
          <div className="phone-popover-details">
            <p className="phone-popover-text">Пн-Пт з 9:00 до 18:00</p>
            <p className="phone-popover-text">Сб-Нд з 10:00 до 17:00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhoneInfoPopover;