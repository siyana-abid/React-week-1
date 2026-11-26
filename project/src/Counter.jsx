import { useState,useEffect} from "react";
function Counter(){
     const[count,setCount]=useState(0);


     function increase(){
        setCount(count +1)
     }

     function decrease(){
        setCount(count -1)
     }
     function reset (){
        setCount(0)
     }
useEffect(()=>{
    console.log(count);
},[count])
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={increase}>+</button>
            <button onClick={decrease}>-</button>
            <button onClick={reset}>Reset</button>
            {count%2===0&& <p>Even number</p>}
        </div>
    )

}
export default Counter;