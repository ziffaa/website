import RectButton from "./RectButton"

function Banner(){
    return(
       <div className="banner">
            <img className="banner-image" src={process.env.PUBLIC_URL + '/image-banner.png'} alt="Promotional banner" />

            <div className="banner-content">
                <h1>Новий рік з <span>BOTANICA</span></h1>
                <h2>Дуууже привабливі знижки</h2>
                <RectButton text={"Перейти до товару"} size={20} hoverTextColor="#CA9F14"/>
            </div>
       </div>
    )   
}

export default Banner
