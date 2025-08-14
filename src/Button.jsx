
function Button(){
    let count=0;
    const handleClick= (name)=>{
        if(count<3){
            count++;
            console.log(`${name} clicked ${count} times`);
        }else{
            console.log(`${name} stop it`);
        }
    };
    return (<button onClick={()=>{handleClick("Praveen")}}>Click Me</button>);

}
export default Button