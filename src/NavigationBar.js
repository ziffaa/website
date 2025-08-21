import RectButton from "./RectButton"
import SearchBar from "./SearchBar"

function NavigationBar(){
    return(
      <div className="navbar">
            <RectButton text="Каталог Товарів" hoverTextColor="#CA9F14"/>
            <RectButton text="NEW" hoverTextColor="#CA9F14"/>
            <SearchBar className='header-icon' size={20}/>
      </div>
    )
}

export default NavigationBar
