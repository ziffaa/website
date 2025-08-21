import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h3 className="footer-logo">BOTANICA</h3>
          <div className="footer-contact-item">
            <div>
              <p>+380 95 955 95 95</p>
              <p>+380 98 988 98 98</p>
            </div>
          </div>
          <div className="footer-contact-item">
            <div>
              <p>Пн-Пт з 9:00 до 18:00</p>
              <p>Сб-Нд з 10:00 до 17:00</p>
            </div>
          </div>
        </div>

        <div className="footer-column">
          <h4>НАШІ КАТЕГОРІЇ</h4>
          <ul>
            <li><a href="#">Новий рік та Різдво</a></li>
            <li><a href="#">Посуд і сервіровка</a></li>
            <li><a href="#">Свічки і аромати</a></li>
            <li><a href="#">Освітлення</a></li>
            <li><a href="#">Все для зберігання</a></li>
            <li><a href="#">Гід по декору</a></li>
            <li><a href="#">Ідеї подарунків</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>ПРО НАС</h4>
          <ul>
            <li><a href="#">Про компанію</a></li>
            <li><a href="#">Партнерам</a></li>
            <li><a href="#">Кар'єра</a></li>
            <li><a href="#">Контакти</a></li>
            <li><a href="#">Адреси магазинів</a></li>
            <li><a href="#">Для ЗМІ</a></li>
            <li><a href="#">Новини</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>ДОСТАВКА І ПОВЕРНЕННЯ</h4>
          <ul>
            <li><a href="#">Способи оплати</a></li>
            <li><a href="#">Вартість та час доставки</a></li>
            <li><a href="#">Методи повернення</a></li>
            <li><a href="#">Як відправити скаргу в магазин?</a></li>
            <li><a href="#">Гарантійні умови</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="social-icons">
            <a href="#"><img src={process.env.PUBLIC_URL + '/icon-facebook.png'} alt="Facebook"/></a>
            <a href="#"><img src={process.env.PUBLIC_URL + '/icon-instagram.png'} alt="Instagram"/></a>
            <a href="#"><img src={process.env.PUBLIC_URL + '/icon-twitter.png'} alt="Twitter"/></a>
            <a href="#"><img src={process.env.PUBLIC_URL + '/icon-viber.png'} alt="Viber"/></a>
            <a href="#"><img src={process.env.PUBLIC_URL + '/icon-tiktok.png'} alt="TikTok"/></a>
          </div>
          <p className="copyright-text">© Інтернет-магазин «Botanica» 2023</p>
          <div className="payment-icons">
            <span>GPay</span>
            <span>ApplePay</span>
            <span>VISA</span>
            <span>MC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;