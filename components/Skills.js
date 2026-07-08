import Image from "next/image";
import webdeveloper from "../public/images/web-developer.jpg";
import seo from "../public/images/seo.jpg";
import svg from "../public/images/quality.png";
const Skill=()=>{
    return(
        <section id="skills" >

<h2 className="text-primary_1 mt-8 mb-14 text-2xl font-bold leading-relaxed text-center">مهارت ها و تخصص ها</h2>
<div className="container mx-auto w-full  mt-8 mb-6 flex flex-wrap lg:flex-nowrap lg:flex-row-reverse gap-12  items-center justify-center">

    <div className="skill-div w-[80%] flex flex-col items-center relative lg:w-1/3 justify-center p-6">
        <div className="absolute w-16 h-16 bg-hobby flex items-center justify-center rounded-lg left-10 -top-8">
           <Image src={seo} width={80} height={80} alt="سئو و بهینه سازی سایت" layout="contain" className="rounded-lg w-14 h-14"  />
        </div>
        <h2 className="text-[18px] text-primary_1 font-bold text-right leading-relaxed mt-4 md:mt-0">سئو و بهینه سازی وب سایت</h2>
        <h2 className="text-[16px] p-3 text-primary_1 font-normal leading-relaxed text-right">سایت شما بر حسب کسب و کاری که دارید برای موتور های جستجو بهینه شده و 
            استاندارد های سئو انجام میشود<br/>
             شامل : سرچ کلمات کلیدی،سئو برندینگ،تکنیکال سئو و در نهایت مجموعه اقدامات ما در جهت بهینه سازی و سئو سایت شما منجر به جذب مشتری هدفمند و فروش بیشتر می شود
             </h2>
             
             <div className=" w-full mt-1 mb-16 flex flex-col items-center justify-center space-y-2">
                <p className="text-[12px] text-primary_1 font-semibold leading-relaxed">تخصص من در سئو</p>
             <div className=" w-[70%] flex flex-row-reverse items-center   justify-between">
                <span className="text-primary_3 font-bold text-[12px]">OFF Page Seo</span>
                <Image src={svg} width={40} height={40} layout="cover" alt="سئو و بهینه سازی سایت- هادی قدیمی" className="w-6 h-6 rounded-full"/>
             </div>
             <div className=" w-[70%] flex flex-row-reverse items-center   justify-between">
                <span className="text-primary_3 font-bold text-[12px]">Tecnical Seo</span>
                <Image src={svg} width={40} height={40} layout="cover" alt="سئو و بهینه سازی سایت- هادی قدیمی" className="w-6 h-6 rounded-full"/>
             </div>
             <div className=" w-[70%] flex flex-row-reverse items-center   justify-between">
                <span className="text-primary_3 font-bold text-[12px]">On Page Seo</span>
                <Image src={svg} width={40} height={40} layout="cover" alt="سئو و بهینه سازی سایت- هادی قدیمی" className="w-6 h-6 rounded-full"/>
             </div>
             <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                <span className="text-primary_3 font-bold text-[12px]">Search Console Google</span>
                <Image src={svg} width={40} height={40} layout="cover" alt="سئو و بهینه سازی سایت- هادی قدیمی" className="w-6 h-6 rounded-full"/>
             </div>
             <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                <span className="text-primary_3 font-bold text-[12px]">Content Seo</span>
                <Image src={svg} width={40} height={40} layout="cover" alt="سئو و بهینه سازی سایت- هادی قدیمی" className="w-6 h-6 rounded-full"/>
             </div>
            </div>
    </div>
  
    <div className="skill-div w-[80%] flex flex-col items-center relative lg:w-1/3 justify-center p-6">
        <div className="absolute w-16 h-16 bg-hobby flex items-center justify-center rounded-lg left-10 -top-8">
         <Image src={webdeveloper} width={80} height={80} layout="contain" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="rounded-lg w-14 h-14"/>
        </div>
        <h2 className="text-[18px] text-primary_1 font-bold text-right leading-relaxed mt-4 md:mt-0">برنامه نویسی وب سایت</h2>
        <h2 className="text-[16px] text-primary_1 font-normal leading-relaxed text-right">
           <br/> برنامه نویسی وب که به واسطه آن قابلیت ها ی یک وب سایت شکل می گیرد و نوشتن کد تمیز از اهمیت بالایی برخوردار است<br/>
            امروزه استفاده از فریم ورک های محبوب برنامه نویسی شامل  ری اکت و نکست جی اس در کنار تیلویند و بوت استرپ بسیار رایج است چرا که باعث بهینه تر شدن وب سایت و بارگذاری سریعتر سایت می شود              
             </h2>
             
             <div className="w-full mt-3 flex flex-col space-y-2 items-center justify-center">
                <p className="text-[12px] text-primary_1 font-semibold leading-relaxed">تخصص من در برنامه نویسی</p>
                <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">Javascript</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="w-6 h-6 rounded-full"/>
                 </div>
                 <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">TypeScript</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="سئو و بهینه سازی سایت- هادی قدیمی" className="w-6 h-6 rounded-full"/>
                 </div>
                <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">Tailwind Css</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="w-6 h-6 rounded-full"/>
                 </div>
                 <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">Reactjs</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="w-6 h-6 rounded-full"/>
                 </div>
                 <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">Nextjs</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="w-6 h-6 rounded-full"/>
                 </div>
                 <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">bootstrap css</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="w-6 h-6 rounded-full"/>
                 </div>
                 <div className=" w-[70%]  flex flex-row-reverse items-center   justify-between">
                    <span className="text-primary_3 font-bold text-[12px]">Nodejs</span>
                    <Image src={svg} width={40} height={40} layout="cover" alt="هادی قدیمی-برنامه نویسی و طراحی سایت" className="w-6 h-6 rounded-full"/>
                 </div>
             </div>
    </div>
</div>
</section>

    )
}
export default Skill;