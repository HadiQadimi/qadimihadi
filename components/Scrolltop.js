import Image from "next/image";
import arrowdown from "../public/images/arrow-down.svg";
const Scrolltop=()=>{
    return(
        <div id="scrolltop">
     <Image src={arrowdown} width={20} height={20} layout="cover" id="scroll-svg"/>
    </div>
    )
}
export default Scrolltop;