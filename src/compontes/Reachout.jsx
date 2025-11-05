import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Reachout = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: '',
    access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('✅ Thank you! Your message has been sent.', {
          position: 'top-center',
        });

        setFormData({
          name: '',
          phone: '',
          email: '',
          city: '',
          message: '',
          access_key: formData.access_key,
        });
      } else {
        toast.error('❌ Submission failed. Please try again.', {
          position: 'top-center',
        });
      }
    } catch (error) {
      toast.error('❌ Something went wrong. Please try again later.', {
        position: 'top-center',
      });
    }
  };

  return (
    <div className=" w-full  mt-21 lg:mt-23  mx-auto px-0 lg:p-4   h-auto   text-black  ">
      <div className= ' w-full   bg-white  mx-auto p-4   h-auto   rounded-lg text-black'>
      <h2 className=" font-semibold mb-4  text-black text-2xl md:text-4xl lg:text-xl">Fill up and reach out to us</h2>

      <form onSubmit={handleSubmit} className="space-y-4 text-md md:text-3xl lg:text-[1rem] ">
        <input type="hidden" name="access_key" value={formData.access_key} />

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder=" Enter Your Full Name"
          required
          className="w-full p-2 border-3 border-blue-500  rounded focus:outline-none"
        />

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder=" Enter Phone Number"
          required
          className="w-full p-2 border-3 border-blue-500 rounded focus:outline-none"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder=" Enter Email Address"
          required
          className="w-full p-2 border-3 border-blue-500 rounded focus:outline-none"
        />

        <select
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
          className="w-full p-2 border-3 border-blue-500 rounded focus:outline-none"
        >
          <option value="">Select City</option>
          <option value="Noida">Noida</option>
          <option value="Delhi">Delhi</option>
          <option value="Gurgaon">Gurgaon</option>
          <option value="Greater Noida">Greater Noida</option>
        </select>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Enter Message..."
          rows="4"
          required
          className="w-full p-2 border-3 border-blue-500 rounded focus:outline-none"
        ></textarea>

        <button
          type="submit"
          className="w-full text-md md:text-4xl xl:text-2xl bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>

      <ToastContainer />
    </div>
    </div>
  );
};

export default Reachout;
