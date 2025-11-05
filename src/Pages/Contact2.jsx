import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const Contact2 = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [formData, setFormData] = useState({ phone: "" });

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Wallet connection failed:", error);
      }
    } else {
      alert("MetaMask is not installed. Please install it to continue.");
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, phone: e.target.value });
  };

  return (
    <div className="bg-blue-700  text-white py-5  flex items-center justify-center">
      <div className="max-w-xl w-full text-center">
        <h4 className="text-md  md:text-4xl lg:text-xl uppercase text-white">Luxury Real Estate Support</h4>
        <h1 className="text-2xl md:text-4xl lg:text-xl font-bold my-4">
          Couldn’t find what you were searching for?
        </h1>
        <p className="text-md  md:text-4xl lg:text-lg mb-6 text-white">
        Your Private Consultation Awaits
        </p>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="flex flex-col text-xl xl:text-[15px]  px-3  sm:flex-row items-center"
        >
          <input
            type="hidden"
            name="access_key"
            value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY}
          />
          {walletAddress && (
            <input type="hidden" name="wallet" value={walletAddress} />
          )}

          <div className="flex border bg-white text-black  focus-outline-none overflow-hidden w-full sm:w-auto" style={{
    borderTopLeftRadius: "5px",
    borderBottomLeftRadius: "5px",
    
  }} >
            <span className="px-3 py-2  bg-white text-black border-r border-gray-500"  >
              +91
            </span>
            <input
              type="tel"
              name="phone"
              placeholder="000 000 0000"
              aria-label="Mobile number"
              
              value={formData.phone}
              onChange={handleInputChange}
              required className="focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="bg-black mt-3  px-2 py-[0.6rem] md:mt-0  text-white w-full  sm:w-auto" style={{
 
    borderTopRightRadius: "5px",
    borderBottomRightRadius: "5px"
  }}
          >
            REQUEST CONSULTATION
          </button>
        </form>

        <div className="flex items-center justify-center mt-4 text-md md:text-[1.7rem] lg:text-xl text-white">
          <FaWhatsapp className="text-green-500 mr-2 text-3xl md:text-5xl lg:text-3xl " />
          We’ll send a notification on your WhatsApp
        </div>

        
         
        
      </div>
    </div>
  );
};

export default Contact2;
