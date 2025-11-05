import React from 'react';

import { SiGoogleforms } from "react-icons/si";
import { GrSettingsOption } from "react-icons/gr";

import { SiMicrostrategy } from "react-icons/si";

import { TbLocationFilled } from "react-icons/tb";
  const steps = [
  {
    id: 1,
    title: 'Visit  GOLDEN ESTATE',
    desc: 'We analyze and study every project in detail, gathering relevant information to ensure complete clarity and transparency.',
    icon: <SiGoogleforms  className="text-blue-700" />,
  },
  {
    id: 2,
    title: 'Assessment',
    desc: 'Based on our evaluation, we design practical and realistic policies and schemes tailored to each project’s needs.',
    icon: <SiGoogleforms  className="text-blue-700" />,
  },
  {
    id: 3,
    title: 'Strategy',
    desc: 'Once the planning is complete, we outline the steps required to transform ideas into real, functional outcomes.',
    icon: <SiMicrostrategy  className="text-blue-700" />,
  },
  {
    id: 4,
    title: 'Execution',
    desc: 'We begin the implementation process with precision, ensuring all strategies are turned into tangible results.',
    icon: <GrSettingsOption  className="text-blue-700" />,
  },
  {
    id: 5,
    title: 'Direct',
    desc: 'Our team leads and monitors each stage to ensure every project is completed efficiently and effectively.',
    icon: <TbLocationFilled  className="text-blue-700" />,
  },
];


const FunctionSteps = () => {
  return (
    <div className="bg-blue-800 text-white py-10 relative px-3  lg:px-5">
      <h2 className="text-3xl  md:text-5xl  lg:text-3xl font-bold text-center mb-12">How We Work ?</h2>

      <div className="relative max-w-6xl mx-auto ">
        {/* Vertical timeline line */}
        <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-white/30 z-0" />

        <div className="flex flex-col space-y-16">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={step.id}
                className={`relative flex flex-col lg:flex-row items-center ${
                  isLeft ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`lg:w-1/2    ${isLeft ? 'lg:pl-12' : 'lg:pr-12'}`}>
                  <div className={`text-center md:text-${isLeft ? 'left' : 'right'}`}>
                    <h3 className=" text-2xl md:text-4xl lg:text-xl font-semibold mt-10 md:mt-35 lg:mt-0 mb-2">{step.title}</h3>
                    <p className=" text-justify text-sm  md:text-3xl lg:text-[1.2rem] leading-snug ">{step.desc}</p>
                  </div>
                </div>

                {/* Icon in circle */}
                <div className="z-10 w-14 h-14 md:w-25 md:h-25  text-[30px]  md:text-[60px] lg:text-[30px] lg:w-14 lg:h-14 mt-[-30px] lg:mt-0 absolute lg:relative  flex items-center justify-center bg-white rounded-md border-double border-8 md:border-15 lg:border-8 border-blue-600 shadow-md shadow-white text-blue-700 mx-6 my-6 md:my-0">
                  {step.icon}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FunctionSteps;
