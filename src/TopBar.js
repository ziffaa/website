import { MapPin, ChevronDown } from 'lucide-react';

function TopBar(){
    function HandleCitySelection(){
        console.log("Selected City")
    }
    function HandleMapSelection(){
        console.log("Selected City")
    }
    function HandlePhoneSelection(){
        console.log("Selected City")
    }
    return(
       <div className="top-bar">
            <div className="top-bar-content">
                <button className="top-bar-button" onClick={HandleCitySelection}>
                    <span>Ваше місто: <b>Одеса</b></span>
                </button>
                <button className="top-bar-button">
                     <MapPin className='top-bar-icon' size={20}/> 
                     <span>Мережа магазинів</span>
                </button>
                 <button className="top-bar-button">
                     <span>+380 95 200 75 27</span>
                     <ChevronDown className='top-bar-icon' size={20}a/>
                </button>
            </div>
       </div>
    )
}

export default TopBar
