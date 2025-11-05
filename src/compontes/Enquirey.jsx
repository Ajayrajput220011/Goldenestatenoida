import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Enquiry = () => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    access_key: accessKey,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!accessKey) {
      toast.error('Access key missing. Please check your environment setup.', {
        position: 'top-center',
      });
      return;
    }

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
          access_key: accessKey,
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
    <div className="h-auto  mt-19 lg:mt-19 py-10 flex justify-center items-center bg-gradient-to-r from-cyan-500 to-blue-500 px-4">
      <div className="w-full max-w-xl bg-white p-6 md:p-10 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-2">Enquiry Now</h2>
        <h3 className="text-lg font-medium mb-4">Fill up the form and get an expert call</h3>

        <form onSubmit={handleSubmit} className="space-y-4 text-md md:text-3xl lg:text-[1rem]">
          <input type="hidden" name="access_key" value={formData.access_key} />

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Your Full Name"
            required
            className="w-full p-2 border border-blue-500 rounded focus:outline-none"
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter Phone Number"
            required
            className="w-full p-2 border border-blue-500 rounded focus:outline-none"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email Address"
            required
            className="w-full p-2 border border-blue-500 rounded focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Enquiry;
