import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaPhoneAlt } from 'react-icons/fa';

const Enquiryform = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: '',
    access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple phone validation
    if (formData.phone.length < 10) {
      toast.error('📱 Please enter a valid phone number');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('✅ Thank you! Your message has been sent.');
        setFormData({
          name: '',
          phone: '',
          email: '',
          city: '',
          message: '',
          access_key: formData.access_key,
        });
      } else {
        toast.error('❌ Submission failed. Please try again.');
      }
    } catch (error) {
      toast.error('❌ Something went wrong. Please try again later.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="w-full mt-23 md:mt-37 lg:mt-23 mx-auto p-2 lg:p-4 bg-gradient-to-r from-cyan-500 to-blue-500 h-auto text-black">
      <div className="flex flex-col lg:flex-row items-center justify-center max-w-6xl mx-auto rounded-lg  overflow-hidden bg-white">
        
        {/* Left: Image */}
        <div className="w-full lg:w-1/2 mb-5 lg:mb-0 ">
          <img src="/contact1.jpg" alt="Enquiry" className="w-full h-auto lg:h-[82vh] " />
        </div>

        {/* Right: Form */}
        <div className="w-full lg:w-1/2 bg-white p-5 flex items-center justify-center h-auto lg:h-[82vh]">
          <div className="w-full max-w-xl">
            <h2 className="font-semibold mb-4 text-black text-2xl md:text-4xl lg:text-xl">
              Register here and Avail the <span className="text-red-500">Best Offers!!</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xl md:text-3xl lg:text-[1rem]">
              <input type="hidden" name="access_key" value={formData.access_key} />

              <input type="text" name="name" value={formData.name} onChange={handleChange}
                placeholder="Enter Your Full Name" required
                className="w-full p-2 border-2 border-blue-500 rounded focus:outline-none" />

              <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                placeholder="Enter Phone Number" required
                className="w-full p-2 border-2 border-blue-500 rounded focus:outline-none" />

              <input type="email" name="email" value={formData.email} onChange={handleChange}
                placeholder="Enter Email Address" required
                className="w-full p-2 border-2 border-blue-500 rounded focus:outline-none" />

              <textarea name="message" value={formData.message} onChange={handleChange}
                placeholder="Description" rows="4" required
                className="w-full p-2 border-2 border-blue-500 rounded focus:outline-none"></textarea>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button type="submit" disabled={isSubmitting}
                  className={`w-full sm:w-1/2 text-xl md:text-4xl lg:text-lg bg-blue-600 text-white py-2 rounded transition font-semibold ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'} `}>
                  {isSubmitting ? 'Sending...' : 'Submit'}
                </button>

                <a href="https://wa.me/9310005914"  rel="noopener noreferrer"
                  className="w-full lg:w-1/2 inline-flex items-center justify-center bg-black text-xl md:text-3xl lg:text-lg text-white font-semibold py-2 px-4 rounded transition hover:bg-gray-800">
                  <span className='p-2 mx-5 bg-white rounded-full border-double text-blue-500 shadow-md shadow-black'>
                    <FaPhoneAlt  />
                  </span>
                  +91–931 0005 914
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Toast Notifications */}
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar theme="colored" />
    </div>
  );
};

export default Enquiryform;
