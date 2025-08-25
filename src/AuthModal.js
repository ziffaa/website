function AuthModal({ activeView, onClose, onSwitchToRegister, onSwitchToLogin }) {
  if (!activeView) {
    return null;
  }

  const handleModalContentClick = (event) => {
    event.stopPropagation();
  };

  const renderLoginView = () => (
    <>
      <h2 className="auth-modal-title">Авторизація</h2>
      <form>
        <label className="auth-modal-label" htmlFor="login-phone">Ваш телефон</label>
        <div className="auth-modal-phone-container">
          <input
            className="auth-modal-phone-input"
            type="tel"
            placeholder="+380"
            id="login-phone"
            name="phone"
            required
          />
        </div>
        <button type="submit" className="auth-modal-login-button">Увійти</button>
      </form>
      <button className="auth-modal-register-link" onClick={onSwitchToRegister}>Реєстрація</button>
    </>
  );

  const renderRegisterView = () => (
    <>
      <h2 className="auth-modal-title">Реєстрація</h2>
      <form>
        <label className="auth-modal-label" htmlFor="register-phone">Ваш телефон</label>
        <div className="auth-modal-phone-container">
          <input
            className="auth-modal-phone-input"
            type="tel"
            placeholder="+380"
            id="register-phone"
            name="phone"
            required
          />
        </div>

        <div className="auth-modal-tos-container">
          <input type="checkbox" id="tos-agreement" name="tos-agreement" />
          <label htmlFor="tos-agreement" className="auth-modal-tos-label">
            Реєструючись, ви погоджуєтесь з призначеним для користувача угодою
          </label>
        </div>

        <button type="submit" className="auth-modal-login-button">Зареєструватися</button>
      </form>
      <button className="auth-modal-register-link" onClick={onSwitchToLogin}>Вхід</button>
    </>
  );

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal-content" onClick={handleModalContentClick}>
        <button className="auth-modal-close-button" onClick={onClose}>&times;</button>
        {activeView === 'login' ? renderLoginView() : renderRegisterView()}
      </div>
    </div>
  );
}

export default AuthModal;