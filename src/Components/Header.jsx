import { useState } from "react";

 function Header() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
        <div className=" flex bg-[#f57224] font-medium justify-center  mt-2 pl-150 text-[15px] ">

        <ul className=" flex gap-5 mr-5 text-amber-50 px-4 py-2 rounded-lg">
            <li className="text-sm font-semibold hover:text-orange-100 hover:text-shadow-light transition duration-300 cursor-pointer">Save More On App</li>
            <li className="text-sm font-semibold hover:text-orange-100 hover:text-shadow-light transition duration-300 cursor-pointer">Sell On Daraz</li>
            <li className="text-sm font-semibold hover:text-orange-100 hover:text-shadow-light transition duration-300 cursor-pointer">Help & Support</li>
        </ul>
        <div className="gap-5 flex ml-5  text-amber-50 px-4 py-2 rounded-lg pr-20">
        <button  className="Login text-sm font-semibold hover:text-orange-100 hover:text-shadow-light transition duration-300 cursor-pointer"  onClick={() => setIsOpen(!isOpen)}>Login</button>
        <button  className="Sign Up text-sm font-semibold hover:text-orange-100 hover:text-shadow-light transition duration-300 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>Sign Up</button>
        </div>
        </div>
        </>      
    );
 }
export default Header;
