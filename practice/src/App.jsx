import {useState,useEffect} from "react"
 function App(){
  const[count,setCount]=useState(0);

function increase(){
  setCount(count +1);
}

function decrease(){
  setCount(count -1);
}

function reset(){
 setCount(0);
}
useEffect(()=>{
  console.log(count)
},[count])
return(
  <div>
    <h1>counter</h1>

    <h1>{count}</h1>
<button onClick={increase}>+</button>
<button onClick={decrease}>-</button>
<button onClick={reset}>Reset</button>
  </div>
);

 }
 export default App;