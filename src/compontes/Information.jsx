import React from 'react';

const contentData = [
  {
    heading: "Residential Property For Sale In Delhi: Verified Listings At Best Prices",
    paragraphs: [
      "If you are planning to buy property but don’t know where to invest your hard-earned money, this guide by Buniyad Realty may come in quite handy. Delhi, the national capital, is definitely one of the best places to invest in if you plan to invest in a residential property. Moreover, even from an end-use point of view, going for residential property for sale in Delhi is a good idea. The ever-bustling city offers a diverse range of residential properties for homebuyers with different requirements and budgets. Right from a pocket-friendly flat to an independent house to a luxury villa, clients can easily choose between these types when looking to buy residential property in Delhi.",
      "Well-developed infrastructure, robust real estate market, and excellent connectivity are the reasons behind perpetually high demand for residential property for sale in Delhi. It is close to business hubs, educational institutions, and entertainment centres. Easy metro connectivity, access to multiple expressways, hospitals, and top schools, and a fast-paced lifestyle are some of the basic offerings of the capital city. With a growing population owing to an influx of people from various parts of the country, property values in Delhi continue to appreciate steadily."
    ]
  },
  {
    heading: "Types of Residential Property for Sale in Delhi",
    paragraphs: [
      "When looking for residential property in Delhi for sale, it is of value that the client looks at various options before finalising the deal. With advancement in technology, and depending on the budget, numerous diverse types of properties are available to choose from. These days, builder floors are in high demand. These exclusive floors come decked with modern designs and modern balconies. Saket, Green park, Rajouri Garden, and Pitampura are the top areas for such houses.",
      "Middle income buyers looking for residential property for sale in Delhi can go for affordable housing and DDA flats. Because of government-backed housing schemes, these residential properties, mostly found in locations like Narela, Rohini, and East Delhi, are touted as the most cost-effective.",
      "Apartments and flats available in numerous configuration options from 1 BHK to 4 BHK are also available in gated societies, mostly located in Dwarka, Rohini, Vasant Kunj, and Laxmi Nagar. For clients who seek privacy without having to go significantly over the top on their budget, independent houses and villas are the safe bet. These spacious homes are nestled in prime areas like Greater Kailash and Defence Colony in South Delhi and Punjabi Bagh in West Delhi.",
      "Luxury Apartments & Penthouses are reserved for the creme-de-la-creme that wants nothing less than premium living with world-class amenities and endless skyline views. Top choices for anyone seeking an uber luxurious residential property for sale in Delhi have to be Chanakyapuri, Vasant Vihar, Jor Bagh, Lutyens’ Delhi, and Golf Links"
    ]
  },
  {
    heading: "Factors to Consider Before Buying a Home in Delhi",
    paragraphs: [
      "When out to buy a residential property, one must first plan their investment and explore home loan options, if needed. Before finalising a property, it is vital to check and verify property title, approvals, and builder credibility. It pays off in the long run if the location is easily accessible and has schools, markets, and healthcare facilities in proximity. Locations and areas that are earmarked for future infrastructural developments assure high returns on investment and are ideal for both end users and investors alike. If investing in a gated society being developed by a developer group, ensure they have a clear land title, and uninterrupted power and water supply.",
      <>Buying a residential property in Delhi is a valuable investment, be it for a family home, a high-end apartment, or an affordable flat. At Buniyad Realty, we not only assist our clients with property purchases but also have the largest inventory of <span className="text-blue-700 underline">residential property for rent in Delhi.</span> Backed by decades of experience in real estate, we ensure end-to-end solutions to our clients. Get in touch with us today!</>
    ]
  }
];

const ResidentialInfo = () => {
  return (
    <div className="max-w-1xl bg-black mx-auto px-3  xl:px-6 py-10 text-white">
      {contentData.map((section, index) => (
        <div key={index}>
          <h2 className=" text-xl  md:text-3xl xl:text-3xl font-bold mb-6 text-blue-500">{section.heading}</h2>
          {section.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="mb-4  text-md md:text-2xl lg:text-xl font-serif text-justify leading-relaxed"
            >
              {para}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ResidentialInfo;
