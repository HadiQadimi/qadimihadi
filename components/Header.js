import Image from "next/image";
import heroimage from "../public/images/bg-hero.png";
import hadiqadimi from "../public/images/Hadi-Qadimi.png";
import shape01    from "../public/images/shape.svg.svg";
import shape02 from "../public/images/shape-02.svg.svg";
import personalimg from "../public/images/hadiqadimi.jpg";
import Link from "next/link";
const Header=()=>{
return(
    <>
        <section  id="hero-section" className="flex flex-col items-center relative justify-center space-y-2 lg:mb-44">
        <div className="w-full  flex items-center justify-center absolute -z-20">
            <Image src={heroimage} layout="cover" className="h-[600px] lg:h-auto " />
        </div>
       
    <nav className="container mx-auto pt-5 flex flex-wrap items-center justify-between pl-10 pr-10 md:pl-0 md:pr-7 lg:flex-row-reverse lg:w-[1000px] ">
    <a>
     <Link href="/">
        <div className="cursor-pointer">
            <Image src={hadiqadimi} layout="cover"/>
         </div>
     </Link>
     </a>
    <ul className="flex flex-wrap sm:flex-nowrap items-center justify-center space-x-10">
        <a href="#about-me">
            <li id="nav-menu" className=" text-[18px] text-white font-normal md:text-[20px] leading-relaxed cursor-pointer pl-8">درباره من </li>
        </a>
        <a href="#portfolio">
            <li id="nav-menu" className=" text-[18px] text-white font-normal md:text-[20px] leading-relaxed cursor-pointer ">نمونه کار</li>
        </a>
        <a href="#skills">
            <li id="nav-menu" className=" text-[18px] text-white font-normal md:text-[20px] leading-relaxed cursor-pointer">مهارت ها </li>
        </a>
    </ul>
    </nav>
    
    <div className=" container mx-auto flex flex-col-reverse  items-center space-y-1  relative pl-10 pr-10 md:pl-0 md:pr-0  lg:w-[1000px] ">
        <div className="absolute -top-3 right-4">
            <Image src={shape01} layout="cover" width={30} height={30}/>
        </div>
        <div className="absolute right-5 bottom-0 md:right-32">
            <Image src={shape02} layout="cover" width={30} height={30}/>
        </div>
    
     <div className="flex flex-col items-center justify-center space-y-3">
        <h1 className="text-3xl text-white font-medium leading-relaxed md:text-4xl md:font-bold ">هادی قدیمی</h1>
        <p className="text[18px] text-white font-normal md:text-2xl leading-relaxed">برنامه نویس و سئوکار</p>
        <span className="text-[22px] text-white font-normal md:text-3xl md:font-bold ">Developer & Seo</span>
     </div>
     
     <div className="w-36 h-36 bg-primary_2 rounded-full flex items-center justify-center hover:animate-pulse">
        <Image src={personalimg} layout="cover"  className="w-32 h-32 rounded-full"/>
     </div>
    </div>
</section>
    </>
)
}
export default Header;