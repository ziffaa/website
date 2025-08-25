import React, { useState } from 'react';

import TopBar from "./TopBar";
import Header from "./Header";
import NavigationBar from "./NavigationBar";
import Banner from "./Banner";
import FeaturedSeasonal from "./FeaturedSeasonal";
import SubscribeBar from "./SubscribeBar";
import Footer from "./Footer";
import FeaturedProducts from "./FeaturedProducts";
import AuthModal from './AuthModal';
import CityModal from './CityModal';

function App() {
  const [activeModalView, setActiveModalView] = useState(null);

  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  const openLoginModal = () => setActiveModalView('login');
  const closeAuthModal = () => setActiveModalView(null);
  const switchToRegister = () => setActiveModalView('register');
  const switchToLogin = () => setActiveModalView('login');

  const openCityModal = () => setIsCityModalOpen(true);
  const closeCityModal = () => setIsCityModalOpen(false);

  return (
    <>
      <TopBar onOpenCityModal={openCityModal} />
      <Header onOpenLoginModal={openLoginModal} />
      <NavigationBar/>
      <Banner/>
      <FeaturedSeasonal/>
      <SubscribeBar/>
      <FeaturedProducts/>
      <Footer/>

      <AuthModal
        activeView={activeModalView}
        onClose={closeAuthModal}
        onSwitchToRegister={switchToRegister}
        onSwitchToLogin={switchToLogin}
      />

      <CityModal
        isOpen={isCityModalOpen}
        onClose={closeCityModal}
      />
    </>
  );
}

export default App;
