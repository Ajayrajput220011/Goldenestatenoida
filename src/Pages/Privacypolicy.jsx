import React from 'react';

import {Link} from 'react-router-dom'
const Privacypolicy = () => {
  return (
    <div className="px-3    mb-8 lg:px-16 max-w-8xl mx-auto text-gray-800"> 
      <h1 className="text-2xl md:text-5xl lg:text-2xl mt-25 md:mt-42  lg:mt-25 font-bold mb-6 text-center">Privacy Policy</h1>

      <p className=" mb-3 
text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
     GOLDEN ESTATE Real Estate Services, widely recognized as GOLDEN ESTATE in the real estate sector, is solely responsible for managing and operating its official website, <strong>GOLDEN ESTATE.IN</strong> This privacy policy outlines how we collect, use, and protect your personal information when you visit or interact with our website.
      </p>

     

      <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mt-8 mb-3">Information Collection and Usage</h2>
      <p className=" mb-3 text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
       GOLDEN ESTATE may collect personal information such as your name, address, contact number, and email to identify or contact you. This data helps us enhance your user experience and improve the services and features we offer.
      </p>

      <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mt-8 mb-3">Communication</h2>
      <p className=" mb-3 text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
       We may use your information to send marketing and promotional content, including newsletters, brochures, emails, and other materials, either directly or via third-party platforms.
      </p>

      <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mt-8 mb-3">Cookies</h2>
      <p className=" mb-3 text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
      GOLDEN ESTATE uses cookies—small data files stored on your device—to collect anonymous data for enhancing site functionality and user experience. You may disable cookies through your browser settings; however, this may affect certain website functionalities.

      </p>

      <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mt-8 mb-3">Security</h2>
      <p className=" mb-3 text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
       While we strive to protect your personal information using standard security practices, no method of transmission or storage over the internet is 100% secure. Therefore, we cannot guarantee absolute security of your data.
      </p>

      <h2 className="text-2xl md:text-5xl lg:text-2xl font-semibold mt-8 mb-3">Contact Us</h2>
      <p className=" mb-3 text-md md:text-3xl lg:text-lg  text-justify leading-relaxed">
        For any questions or concerns regarding this privacy policy, feel free to reach out to us at <Link to="mailto:info@goldenestate.in" className="text-blue-600 underline">info@goldenestate.in.

</Link>
      </p>
    </div>
  );
};

export default Privacypolicy;
