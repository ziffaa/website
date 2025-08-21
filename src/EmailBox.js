import {Mail} from 'lucide-react';

function EmailBox(){
    return(
      <div className="email-box">
            <input className="email-box-input" placeholder='Ваш e-mail' type="text"></input>
            <button className="email-box-button" >
              <span>Підписатись</span>
              <Mail className='top-bar-icon' size={20}/> 
            </button>
      </div>
    )
}

export default EmailBox
