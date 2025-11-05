import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Reachout = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const access_key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key,
        ...formData,
      }),
    });

    const result = await res.json();
    setLoading(false);

    if (result.success) {
      toast.success('Form submitted successfully!');
      setFormData({ name: '', phone: '', email: '' });
    } else {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="max-w-1xl mx-auto p-3 lg:p-6 bg-white ">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Left Side Image */}
        <div className="w-full lg:w-1/1">
               <h2 className="text-xl md:text-4xl lg:text-2xl my-2 font-bold">Site Visit Executive</h2>
        <p className="text-xl  md:text-3xl  lg:text-2xl font-medium text-gray-600">for Delhi & NCR</p>
        <p className=" text-md  md:text-2xl lg:text-lg mt-3 text-gray-700 text-justify">
          At GOLDEN ESTATE, we ensure that individuals with disabilities and disabled veterans receive full support during the job application process.
        </p>

        <h3 className="text-xl md:text-4xl lg:text-xl font-semibold my-2">Job Description</h3>
        <p className=" text-md md:text-2xl lg:text-lg text-gray-700 text-justify">
         At GOLDEN ESTATE, we simplify real estate by providing expert services in industrial, commercial, institutional, and residential sectors across Delhi/NCR. We value transparency, collaboration, and individual growth. With flexible work options, mentorship, and meaningful roles in sales, marketing, or operations, you’ll help shape impactful real estate experiences.
        </p>

        <ul className="list-disc list-inside  text-md  md:text-2xl lg:text-lg text-red-600 mt-3 space-y-1">
          <li>Lorem Ipsum is simply</li>
          <li>Lorem Ipsum is simply dummy</li>
          <li>Lorem Ipsum the printing</li>
          <li>Lorem Ipsum is simply dummy text of the printing</li>
        </ul>
      </div>

        {/* Right Side Form */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl md:text-4xl lg:text-2xl font-bold mb-4">Apply for this Job</h2>
          <form onSubmit={handleSubmit} className="space-y-4  text-lg md:text-3xl lg:text-xl">
            <input
              type="text"
              name="name"
              placeholder="Enter Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className=" w-full p-2 border-3 border-blue-500  rounded focus:outline-none"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              className=" w-full p-2 border-3 border-blue-500  rounded focus:outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
              className=" w-full p-2 border-3 border-blue-500  rounded focus:outline-none"
            />
          <br />
            <button
              type="submit"
              disabled={loading}
              className="w-50 bg-blue-600 text-white py-2 text-lg md:text-3xl lg:text-lg rounded hover:bg-blue-700 transition"
            >
              {loading ? 'Sending...' : 'APPLY NOW'}
            </button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Reachout;
