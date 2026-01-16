import { useState, useEffect } from "react";   
import daraz from"../assest/daraz-wallet.png";
import easypaise from "../assest/easypaisa.png";
import first from "../assest/first-pic.png";
import mastercard from "../assest/mastercard-pic.png";
import unionpay from "../assest/unionpay.png";
function Giveway() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const images = [daraz, easypaise, first, mastercard, unionpay]; 
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 2000);
        return () => clearInterval(interval);
    }, [images.length]);
    return (
        <>
        <div className="flex justify-center items-center mt-10 mb-10">
            <img src={images[currentIndex]} alt="Giveaway" className="w-40 h-20 object-contain"/>   
        </div>
        </>
    );
}
export default Giveway;
