import Image from "next/image";
import raga from "../public/images/portfolio/raga.png";
import bazarganee from "../public/images/portfolio/bazarganee.png";
import hadaf from "../public/images/portfolio/hadaf.png";
import abborhan from "../public/images/portfolio/abborhan.png";
import hezartell from "../public/images/portfolio/hezartell.png";
import gamehaftom from "../public/images/portfolio/gamehaftom.png";
import mrmasoumi from "../public/images/portfolio/mrmasoumi.png";
const Portfalio=()=>{
    return(
        <section id="portfolio">
    <h2 className="text-primary_1 mt-8 mb-14 text-2xl font-bold leading-relaxed text-center">پروژه های انجام شده</h2>
    <div className="container mx-auto w-full mt-6 mb-8 lg:w-[1000px]">
     <ul className="flex flex-col items-center justify-center space-y-5 md:flex-row md:mr-0  md:space-y-0">
        <li className="text-[18px] text-primary_1 font-medium md:text-[20px] cursor-pointer mb-10" >نمونه کار سئو و بهینه سازی سایت</li>
        {/* <li className="text-[18px] text-primary_1 font-medium md:text-[20px] cursor-pointer">نمونه کار برنامه نویسی </li> */}
        {/* <li className="text-[18px] text-primary_1 font-medium md:text-[20px] cursor-pointer">نمونه کار طراحی سایت با وردپرس</li>  */}
     </ul>
    
    <div className="flex flex-col container mx-auto w-[80%] space-y-8 items-end pr-3 justify-center md:flex-row md:flex-wrap md:space-y-0 md:gap-8">
      
        <div id="card" className=" flex flex-col w-full md:w-[45%]  items-center  justify-center space-y-2 bg-cardback  rounded-lg ">
            <Image src={raga} alt="نمونه سایت سئو - هادی قدیمی" className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed ">کلمات کلیدی:</p>
            <ol>
              <li className="text=[14px]  hover:text-white">روغن خراطین اصل</li>
              <li className="text=[14px]  hover:text-white">روغن کندش</li>
              <li className="text=[14px]  hover:text-white">روغن زالو</li>
            </ol> 
            <p className="pr-3">https://raga-co.com/</p>
           </div>
           
           <div id="card" className=" flex flex-col w-full md:w-[45%] items-center  justify-center space-y-2 bg-cardback   rounded-lg ">
            <Image src={bazarganee} alt="نمونه سایت سئو- هادی قدیمی " className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed  ">کلمات کلیدی</p>
            <ol>
              <li className="text=[14px]  hover:text-white">احکام تجارت</li>
              <li className="text=[14px]  hover:text-white">دوره آموزشی احکام تجارت </li>
              <li className="text=[14px]  hover:text-white">احکام تجارت و کسب و کار </li>
            </ol> 
            <p className="pr-3">http://el-online.ir/</p>
           </div>
          
           <div id="card" className=" flex flex-col w-full md:w-[45%] items-center justify-center space-y-2 bg-cardback   rounded-lg ">
            <Image src={hadaf} alt="نمونه سایت سئو شده- هادی قدیمی " className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed ">کلمات کلیدی:</p>
            <ol>
              <li className="text=[14px]  hover:text-white">چاپ افست تهران</li>
              <li className="text=[14px]  hover:text-white"> چاپخانه افست</li>
              <li className="text=[14px]  hover:text-white">کارگاه پاکت سازی </li>
            </ol> 
            <p className="pr-3">https://hadaf-chap.ir/</p>
           </div>
          
           <div id="card" className=" flex flex-col w-full md:w-[45%] items-center  justify-center space-y-2 bg-cardback   rounded-lg ">
            <Image src={abborhan} alt="نمونه سایت سئو شده- هادی قدیمی" className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed ">کلمات کلیدی:</p>
            <ol>
              <li className="text=[14px] hover:text-white">آبیاری کم فشار</li>
              <li className="text=[14px] hover:text-white">مهندسین مشاور آب</li>
              <li className="text=[14px] hover:text-white">روش اجرای خطوط انتقال آب</li>
            </ol> 
            <p>http://abborhan.ir/</p>
           </div>
          
           <div id="card" className=" flex flex-col w-full md:w-[45%] items-center justify-center space-y-2 bg-cardback   rounded-lg ">
           <Image src={hezartell} alt="نمونه سایت سئو شده- هادی قدیمی" className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed ">کلمات کلیدی:</p>
            <ol>
              <li className="text=[14px]  hover:text-white">هدفون ردمی بادز 5 پرو</li>
              <li className="text=[14px]  hover:text-white">آداپتور 25 وات سامسونگ اصل</li>
              <li className="text=[14px]  hover:text-white">بهترین ایرپاد 2024</li>
            </ol> 
            <p className="pr-3">hezartell.com/</p>
           </div>
          
           <div id="card" className=" flex flex-col w-full md:w-[45%] items-center  justify-center space-y-2 bg-cardback   rounded-lg ">
           <Image src={gamehaftom} alt="نمونه سایت سئو شده- هادی قدیمی" className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed ">کلمات کلیدی:</p>
            <ol>
              <li className="text=[14px]  hover:text-white">برنامه رشد فردی</li>
              <li className="text=[14px]  hover:text-white">برنامه هدفگذاری</li>
              <li className="text=[14px]  hover:text-white">رشد و توسعه فردی</li>
            </ol> 
            <p className="pr-3">https://gamehaftom.ir/</p>
           </div>
       
           <div id="card" className=" flex flex-col w-full md:w-[45%] items-center  justify-center space-y-2 bg-cardback   rounded-lg ">
           <Image src={mrmasoumi} alt="نمونه سایت سئو شده- هادی قدیمی" className="rounded-md"/>
            <p className="text[16px] font-semibold text-primary_4 leading-relaxed ">کلمات کلیدی:</p>
            <ol>
              <li className="text=[14px]  hover:text-white">مشاوره کسب و کار در مشهد</li>
              <li className="text=[14px]  hover:text-white">مشاوره کسب وکار خانگی</li>
              <li className="text=[14px]  hover:text-white">را ه اندازی کسب و کار</li>
            </ol> 
            <p className="pr-3">https://mr-masoumi.ir/</p>
           </div>
    </div>
    </div> 
</section>
    )
}
export default Portfalio;