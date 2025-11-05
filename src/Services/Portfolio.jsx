import React from 'react';
import Portfolio1 from './Portfolio1';
import Portfolio2 from './Portfolio2';

const Portfolio = () => {
  return (
  <div className='mb-7'>
    <div className="relative h-[300px]  lg:h-[400px]  mt-18  md:mt-35 lg:mt-19 w-full  bg-cover bg-no-repeat bg-center" style={{ backgroundImage: "url('/ar39.jpg')" }}>
      {/* Overlay (optional for darkening the image) */}
      <div className="absolute inset-0  bg-opacity-50"></div>

      {/* Text content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-white text-3xl md:text-6xl lg:text-5xl font-bold text-center">
          Real Estate Portfolio <br /> Management
        </h1>
      </div>
    </div>
    <div className="max-w-6xl mx-auto  px-3  ">
       
      <h1 className=" text-2xl md:text-4xl xl:mt-2  lg:text-3xl font-bold text-blue-800  text-justify lg:text-center mb-2">Basic paragraph on the real estate portfolio manager:</h1>

      <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
      
        A real estate portfolio manager oversees and promotes property investments for their customers by combining their knowledge of real estate and economics. To choose when to purchase or sell the property, they might evaluate the opportunities and risks of investments in real estate. Portfolio managers could also offer customers guidance on their inventories of property investments. These experts may specialize in the management portfolios of specific property categories, such as commercial or residential properties.
      </p>

      <h2 className=" text-3xl  md:text-4xl lg:text-2xl font-semibold text-blue-700 py-2 ">How can we help people?</h2>
      <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify md:mb-5 lg:mb-0">
        Develop investment choices, get direction, and receive assistance with transactions for purchase, divestment, integration, and growth.
      </p>

      <div className="space-y-4">
        <div>
          
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
          1. Asset Allocation  Real estate is indeed an asset, but each piece of real estate has secondary assets that add to its overall financial performance. By boosting the capacity for generating income for particular properties, the distribution of assets, including projected capital, can influence the results of a portfolio. Moving underused assets from Location A to Location B, where they contribute to a cash flow, might be the ideal illustration.
          </p>
        </div>

        <div>
          
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
           2. Investment Opportunities  You can choose the perfect place and location for your investment to build your dream house. Obtain advice from us on the best and most efficient uses for properties that are used for workplaces, factories, and retailers.
          </p>
        </div>

        <div>
          
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
            3. Investment Advice We examine market and real estate developments. For your portfolio, get reliable property valuations and advice to increase value while also lowering hazards.
          </p>
        </div>

        <div>
          <h3 className="font-bold"></h3>
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
          4. Insights to Gauge Opportunities  With a portfolio strategy driven by extensive research, consider taking advantage of evolving price movements and developing market opportunities.
          </p>
        </div>

        <div>
          <h3 className="font-bold"></h3>
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
           5. Transaction Supervision A real estate portfolio may include or exclude properties. A portfolio manager must ensure that they are being bought and sold properly whenever they are. This may entail managing the cash transaction or acquiring or disposing of the property as just a component of the balance sheet, among other things.
          </p>
        </div>

        <div>
          
          <p className="text-gray-700 text-xl md:text-3xl lg:text-lg text-justify">
          6. Customized Services  To find your appropriate portfolio mix, evaluate your investment criteria and risk acceptance or tolerance. Analyze the different sectors' suitability with your current and long-term real estate strategies.
          </p>
        </div>
      </div>
    </div>
    <Portfolio1/>
    <Portfolio2/>
    </div>
  );
};

export default Portfolio;
