import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import { useEffect, useState } from "react";
export default function App({ Component, pageProps }) {
  const [preload, setpreload]= useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setpreload(false);
    }, 3000);
  
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
    {preload ? <Loading/> : 
    <><Header /><Component {...pageProps} /><Footer /></>
    }
   </>
  )
}
