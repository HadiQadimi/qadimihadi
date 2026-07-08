import Scrolltop from "./Scrolltop";

const Footer=()=>{
    return(
        <>
        <footer id="footer" >
    <div className="h-auto pt-5 w-full  bg-primary_1  ">
        <div className="flex w-[80%] mx-auto flex-col items-center space-y-3 justify-center ">
        <p className="text-[16px] font-normal leading-relaxed text-white">راه های تماس با من</p>
        <a className="text-[16px] font-normal leading-relaxed text-white" href="tel:09384909890">09384909890</a>
        <a href="mailto:ghadimi71.hadi@gmail.com" className="text-[12px] font-normal leading-relaxed text-white">ghadimi71.hadi@gmail.com</a>
        <p className="text-[12px] font-normal leading-relaxed text-white md:text-[16px]">تمامی حقوق این سایت متعلق به هادی قدیمی می باشد</p>
        </div>
    </div>
    <Scrolltop/>
</footer>
        </>
    )
}
export default Footer;