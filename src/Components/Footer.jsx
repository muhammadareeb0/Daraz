import bangladesh from '../assets/bangladesh-flag.png';
import srilanka from '../assets/srilanka-flag.png';
import nepal from '../assets/nepal-flag.png';
import maymaar from '../assets/maymaar-flag.png';
import { useState } from 'react';

function Footer() {
    const [selectedCountry, setSelectedCountry] = useState('Bangladesh');

    const countries = [
        { name: 'Bangladesh', flag: bangladesh },
        { name: 'Sri Lanka', flag: srilanka },
        { name: 'Nepal', flag: nepal },
        { name: 'Mya', flag: maymaar },
    ];  
    return (
        <div className="bg-gray-800 text-white py-6 mt-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-lg font-semibold mb-2">Select Your Country</h2>
                        <div className="flex space-x-4">
                            {countries.map((country) => (
                                <button
                                    key={country.name}
                                    onClick={() => setSelectedCountry(country.name)}    
                                    className={`flex items-center space-x-2 px-3 py-2 rounded ${
                                        selectedCountry === country.name
                                            ? 'bg-gray-700'
                                            : 'bg-gray-600 hover:bg-gray-700'
                                    }`}
                                >
                                    <img src={country.flag} alt={`${country.name} Flag`} className="w-6 h-4"/>
                                    <span>{country.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>  
                    <div>
                        <p className="text-sm">
                            &copy; {new Date().getFullYear()} Daraz. All rights reserved.
                        </p>
                    </div>
                </div>  
            </div>
        </div>
    );

export default Footer;