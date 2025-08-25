import { Heart, ShoppingBag, User } from 'lucide-react';

function Header({ onOpenLoginModal }) {
    return (
       <div className="header">
           <div className='header-content'>
                <div className='header-logo-text'>
                    <a href=''>BOTANICA</a>
                </div>
                <div className='header-buttons'>
                    <button className='header-button'>
                        <Heart className='header-icon' size={20}/> 
                    </button>
                    <button className='header-button'>
                        <ShoppingBag className='header-icon' size={20}/> 
                    </button>
                    <button className='header-button' onClick={onOpenLoginModal}>
                        <User className='header-icon' size={20}/>
                        <span style={{paddingLeft: 10}} >Кабінет</span>
                    </button>
                </div>
           </div>
       </div>
    )
}

export default Header;