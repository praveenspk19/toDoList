import React,{useState} from "react";
function MyComponent(){
    const [name,setName]=useState("Guest");
    const [quantity, setQuantity] = useState(0);
    const [comment, setCmt] = useState();
    const [payment, setPayment] = useState("");
    const [shipping , setShipping] = useState("Delivery");

    function handleNameChange(event){
        setName(event.target.value);
    }

    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }
    function handleCommentChange(event){
        setCmt(event.target.value);
    }
    function handlePaymentChange(event){
        setPayment(event.target.value);
    }
    
    function handleShippingChange(event){
        setShipping(event.target.value);
    }

    return(<div>
            <input value={name} onChange={handleNameChange}/>
            <p>Name: {name}</p>

            <input value={quantity} onChange={handleQuantityChange}></input>
            <p>Quantity: {quantity}</p>

            <textarea value={comment} onChange={handleCommentChange}></textarea>
            <p>Comment: {comment}</p>

            <select value={payment} onChange={handlePaymentChange}>
               
                <option value="Visa">Visa</option>
                <option value="MasterCard">MasterCard</option>
                <option value="G-Pay">G-Pay</option>
            </select>
            <p>Payment Method: {payment}</p>

            <label>
                <input type="radio" value="Pick Up" 
                checked={shipping==="Pick Up"} onChange={handleShippingChange}></input>
                Pick Up
            </label><br></br>
            <label>
                <input type="radio" value="Delivery" 
                checked={shipping==="Delivery"} onChange={handleShippingChange}></input>
                Delivery
            </label>
            <p>Shipping: {shipping}</p>
    </div>);
}
export default MyComponent