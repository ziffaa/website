import RectButton from "./RectButton"
import EmailBox from "./EmailBox"

function SubscribeBar(){
    return(
      <div className="subscribe-bar">
            <div className="subscribe-bar-content">
                <div className="statement">
                    <h2>Підпишись та будь першим</h2>
                    <span>Новинки, акції та розпродаж, знижки та цікаві новини</span>
                </div>

                <EmailBox className="top-bar-icon"></EmailBox>
            </div>
      </div>
    )
}

export default SubscribeBar
