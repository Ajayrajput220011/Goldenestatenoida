import React from 'react';
import  { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
const Homeloan = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    const handleScroll = () => {};
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Safe navigate and scroll
  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className=" px-3 lg:px-4 mt-20 md:mt-35 lg:mt-18 xl:mt-22 py-8 max-w-5xl mx-auto text-gray-800">
      <h1 className="text-3xl md:text-5xl lg:text-3xl font-bold mb-6 text-center">Home Loan</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4">Overview</h2>
        <p className="text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
          Our Home Loan services are designed to help you achieve your dream of owning a home. Whether you are a first-time buyer or looking to refinance, our tailored loan packages ensure the best rates and flexible repayment options.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4">Eligibility</h2>
        <p className="text-md md:text-3xl lg:text-lg text-justify leading-relaxed">
          To qualify for a home loan, applicants must meet certain criteria including a good credit score, sufficient income, and a verified employment history. Our experts guide you through the process to ensure all documentation is in order.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4">Benefits</h2>
        <ul className="list-disc pl-6 text-md md:text-3xl lg:text-lg leading-relaxed space-y-2">
          <li>Competitive interest rates</li>
          <li>Flexible repayment options</li>
          <li>Quick and efficient processing</li>
          <li>Expert guidance throughout the application process</li>
        </ul>
      </section>
      
      <section>
        <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mb-4">How to Apply</h2>
        <p className="text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
          Getting started is simple. Complete our online application form or contact one of our representatives for a personalized consultation. We will help you determine the best home loan product to suit your needs.
        </p>
      </section>
      
      {/* Optionally include a call-to-action */}
      <div className="mt-10 text-center">
        <Link
          to="/reachout"
          onClick={() => handleNavigate("/reachout")} className="inline-block bg-blue-700 text-white  font-semibold hover:bg-blue-800 transition rounded text-xl md:text-4xl lg:text-xl  w-35 md:w-65 md:p-4 md:mt-3 lg:mt-0 lg:p-2 lg:w-35 lg:mx-8 p-2"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
};

export default Homeloan;
