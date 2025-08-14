import { useState } from "react";
    
function pfp(){
    
        const [count,setCount]=useState(0);
    
        const inc = ()=>{
            setCount(count+1);
        }
        const dec = ()=>{
            setCount(count-1);
        }
        const reset =() =>{
            setCount(0);
        }
        return(<div>
                <p className="counter">Count = {count}</p>
                <button className="btn" onClick={dec}>Decrement</button>
                <button className="btn" onClick={reset}>Reset</button>
                <button className="btn" onClick={inc}>Increment</button>
               </div>);
    
    
    
    
}
export default pfp;