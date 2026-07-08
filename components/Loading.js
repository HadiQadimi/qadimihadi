import { useEffect, useState } from "react";
import HashLoader from "react-spinners/HashLoader";
const Loading=()=>{
    const [loading, setloading]= useState(false)
    const [color, setcolor]= useState("#01204E");
    useEffect(()=>{
         setloading(true);
         setTimeout(()=>{
          setloading(false);
         },5000)
    },[])
    return(
       <div className="preloading">
         {loading ? <HashLoader size={100} speedMultiplier={1} color={color}/>:
         null}
       </div>
    )
}
export default Loading;
