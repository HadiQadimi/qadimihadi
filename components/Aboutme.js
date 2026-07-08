import Image from "next/image";
import charcter from "../public/images/character.png.png";
import travelsvg from "../public/images/travel.svg.svg";
import seosvg from "../public/images/seo-svgrepo-com.svg";
import javasvg from "../public/images/javascript-16-svgrepo-com.svg"
const Aboutme=()=>{
    return(
        <section id="about-me" className="">
   
    <h2 className="text-primary_1 text-2xl mt-20 lg:mt-10 font-bold leading-relaxed text-center">درباره من</h2>
    <div className="container mx-auto mt-8 flex flex-wrap md:flex-nowrap flex-row-reverse justify-between md:justify-center items-center pr-10 pl-10 md:pr-0 md:pl-0 lg:[1000px]">
       <div className="right flex flex-col space-y-5 md:w-1/2 ">
        <p className="text-2xl text-primary_4 font-semibold  text-right">Developer & Seo</p>
        <p className="text-[18px] text-right leading-relaxed text-primary_1 font-bold md:leading-10 md:text-2xl md:font-semibold ">هادی قدیمی هستم و چندسالی هست بصورت حرفه ای در حوزه برنامه نویسی فرانت اند و سئو مشغول به فعالیت هستم</p>
       </div>
       <div className="left pl-4 flex flex-col items-center space-y-3">
        <Image src={charcter} alt="hadi-qadimi" layout="cover" className="w-80 "/>
        <p className="text-hobby">my hobby</p>
        <div className="my-hobby flex flex-wrap  items-center justify-center space-x-3 gap-2 md:flex-nowrap  ">
            <div className="flex items-center space-x-2">
               <Image src={travelsvg} layout="cover" width={20} height={20}/>
                <p className="text-hobby text-[16px] leading-relaxed font-normal pr-1 ">Travel</p>
            </div>
            <div className="flex items-center space-x-2">
                <Image src={seosvg} layout="cover" width={20} height={20}/>
                <p className="text-hobby text-[16px] leading-relaxed font-normal pr-1 ">Seo</p>
            </div>
            <div className="flex items-center space-x-2 ">
                <Image src={javasvg} layout="cover" width={20} height={20}/>
                <p className="text-hobby text-[14px] leading-relaxed font-normal pr-1 ">Programming</p>
            </div>
        </div>
       </div>
    </div>
</section>
    )
}
export default Aboutme