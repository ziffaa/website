import React, { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import PhoneInfoPopover from './PhoneInfoPopover';

function TopBar({ onOpenCityModal }){
    const [isPhonePopoverOpen, setIsPhonePopoverOpen] = useState(false);

    function handlePhoneClick() {
        setIsPhonePopoverOpen(!isPhonePopoverOpen);
    }

    return(
       <div className="top-bar">
            <div className="top-bar-content">
                <button className="top-bar-button" onClick={onOpenCityModal}>
                    <span>Ваше місто: <b>Одеса</b></span>
                </button>
                <button className="top-bar-button">
                     <MapPin className='top-bar-icon' size={20}/> 
                     <span>Мережа магазинів</span>
                </button>
                
                <div className="phone-popover-container">
                    <button className="top-bar-button" onClick={handlePhoneClick}>
                        <span>+380 95 200 75 27</span>
                        <ChevronDown className='top-bar-icon' size={20}/>
                    </button>
                    
                    {isPhonePopoverOpen && <PhoneInfoPopover onClose={() => setIsPhonePopoverOpen(false)} />}
                </div>
            </div>
       </div>
    )
}

export default TopBar;