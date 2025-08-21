import {Search} from 'lucide-react';

function SearchBar(){
    return(
      <div className="search-bar">
            <input className="search-bar-input" placeholder='Пошук...' type="text"></input>
            <button className='search-button'><Search/></button>
      </div>
    )
}

export default SearchBar
