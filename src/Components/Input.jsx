import { useState } from "react";
import image from "../assest/images.png";

    function Input () {
        const [inputValue, setInputValue] = useState("");

        const handleChange = (event) => {
            setInputValue(event.target.value);
        };  
        return(
            <>
            <div className="bg-[#f57224] p-2.5"> 
            <div className="flex items-center justify-center gap-4 h-10 pt-2.5 mb-8">
                <img src={image} alt="Logo" className="w-32 h-10"/>    
                <input className="flex justify-center w-150 bg-white border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" 
                placeholder="Search Daraz..." type="text" value={inputValue}onChange={handleChange}
                />
            </div>
            </div>
            </>
        );
    }   
    export default Input;