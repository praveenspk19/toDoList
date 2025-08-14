import pic from './assets/download.jpg'
import pic2 from './assets/cr7.jpg'
import pic3 from './assets/vijay.jpg'
function Card(){
    return(
        <><div className="card">
            <img className="pfp" src={pic}></img>
            <h2 className="name">M.S. DHONI</h2>
            <p className="profession">Cricketer</p>
        </div>
        <div className="card">
            <img className="pfp" src={pic2}></img>
            <h2 className="name">Cristiano Ronaldo</h2>
            <p className="profession">Footballer</p>
        </div>
        <div className="card">
            <img className="pfp" src={pic3}></img>
            <h2 className="name">VIJAY</h2>
            <p className="profession">Actor</p>
        </div>
        </>
        
        
    )
}
export default Card