import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const faqData = [
  {
    question: 'What is the average price of residential properties in Delhi?',
    answer: 'The average price varies widely depending on location, but it typically ranges between ₹5,000 to ₹25,000 per sq.ft.',
  },
  {
    question: 'What are the best locations for luxury homes in Delhi?',
    answer: 'Top locations include Vasant Vihar, Greater Kailash, Defence Colony, and New Friends Colony.',
  },
  {
    question: 'Are home loans easily available for buying property in Delhi?',
    answer: 'Yes, most major banks and financial institutions offer home loans with competitive interest rates and minimal documentation.',
  },
  {
    question: 'What legal documents should I check before purchasing a home in Delhi?',
    answer: 'Essential documents include sale deed, property tax receipts, building approval, occupancy certificate, and encumbrance certificate.',
  },
  {
    question: 'Are there any government schemes for first-time homebuyers in Delhi?',
    answer: 'Yes, schemes like PMAY (Pradhan Mantri Awas Yojana) provide subsidies on interest rates for first-time buyers.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gray-100  pt-2 lg:pt-0 text-black px-3 lg:p-6 max-w-1xl mx-auto">
      <h2 className=" text-3xl md:text-4xl lg:text-3xl text-blue-600 font-bold font-serif mb-4">FAQ</h2>
      <div className="divide-y divide-blue-600 text-xl font-serif">
        {faqData.map((item, index) => (
          <div key={index}>
            <button
              className="w-full text-left text-[1rem] md:text-2xl xl:text-xl font-semibold py-4 flex justify-between items-center"
              onClick={() => toggleIndex(index)}
            >
              {item.question}
              <span className="ml-2 text-xl md:text-3xl lg:text-2xl">
                {openIndex === index ? <FiChevronUp /> : <FiChevronDown />}
              </span>
            </button>
            {openIndex === index && (
              <div className="pb-4 text-lg md:text-3xl lg:text-xl text-justify font-mono text-gray-800">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
