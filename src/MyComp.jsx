 import React, { useState } from 'react';
function MyComp(){
    const [car,setCar] = useState({year:2024,make:"MARUTI",model:"SWIFT"});
    function handleYearChange(event){
        setCar(c=>({...c,year:event.target.value}));
    }
    function handleMakeChange(event){
        setCar(c=>({...c,make:event.target.value}));
    }
    function handleModelChange(event){
        setCar(c=>({...c,model:event.target.value}));
    }
    
    return(<div>
            <h2>MY CARS</h2><br></br>
            <p>Your Favourite Car is {car.year} {car.make} {car.model} </p>
            <br></br>
            <input type="number" value={car.year} onChange={handleYearChange}></input>  <br></br>   
            <input type="text" value={car.make} onChange={handleMakeChange}></input>  <br></br>
            <input type="text" value={car.model} onChange={handleModelChange}></input>  <br></br>   
    </div>);

}
export default MyComp;