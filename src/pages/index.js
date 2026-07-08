import Aboutme from "@/components/Aboutme";
import Image from "next/image";
import Skill from "@/components/Skills";
import Portfalio from "@/components/Portfalio";
import Loading from "@/components/Loading";
import { useEffect } from "react";
import Scrolltop from "@/components/Scrolltop";
export default function Home() {
  useEffect(() => {
    const scrolltop = document.getElementById("scrolltop");
    if (!scrolltop) return;
  
    const onScroll = () => {
      if (document.documentElement.scrollTop >= 600) {
        scrolltop.style.display = "block";
      } else {
        scrolltop.style.display = "none";
      }
    };
  
    window.addEventListener("scroll", onScroll);
  
    scrolltop.addEventListener("click", () => {
      document.documentElement.scrollTop = 0;
    });
  
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
     <>
    <Aboutme/>
    <Skill/>
    <Portfalio/>
     </>
  )
}
