import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './Home/Index.jsx';
import Navbar from './Navbar/Navbar.jsx';
import Search from './compontes/Search.jsx';
import Enquirey from './compontes/Enquirey.jsx';
import Details from './compontes/Details.jsx';
import Cart2 from './compontes/Cart2.jsx';
import Footer from './compontes/Footer.jsx';
import Lease2 from './compontes/Lease2.jsx';
import Ptr from './compontes/Ptr.jsx';
import Reachout from './compontes/Reachout.jsx';


// Services
import Developer from './Services/Developer.jsx';
import Invesment from './Services/Invesment.jsx';
import Leasing from './Services/Leasing.jsx';
import Portfolio from './Services/Portfolio.jsx';

// Pages
import About from './About/About.jsx';
import Career from './Pages/Career.jsx';
import Contact from './Pages/Contact.jsx';
import Disclaimer from './Pages/Disclaimer.jsx';
import Gallery from './Pages/Gallery.jsx';
import Homeloan from './Pages/Homeloan.jsx';
import Privacypolicy from './Pages/Privacypolicy.jsx';
import Sitemap from './Pages/Sitemap.jsx';
import Termsconditions from './Pages/Termsconditions.jsx';
import Website from './Pages/Website.jsx';
import Blog from './Pages/Blog.jsx';
import Detailsone from './Pages/Detailsone.jsx';
import Applynow from './Home/Applynow.jsx';
import Apply from './Pages/Apply.jsx';
import Enquiryform from './Pages/Enquiryform.jsx';

import Jobs from './Pages/Jobs.jsx';
import JobDetails from './Pages/JobDetails.jsx';


// Lease Properties
import Leasesectir1 from './Leaseproperty/Leasesectir1.jsx';
import Leasesectir2 from './Leaseproperty/Leasesectir2.jsx';
import Leasesectir3 from './Leaseproperty/Leasesectir3.jsx';
import Leasesectir4 from './Leaseproperty/Leasesectir4.jsx';
import Leasesectir7 from './Leaseproperty/Leasesectir7.jsx';
import Leasesectir8 from './Leaseproperty/Leasesectir8.jsx';
import Leasesectir63 from './Leaseproperty/Leasesectir63.jsx';
import Leasesectir80 from './Leaseproperty/Leasesectir80.jsx';

// Buy Properties by Sector
import Bysector2 from './Byprooerty/Bysector2.jsx';
import Bysector3 from './Byprooerty/Bysector3.jsx';
import Bysector4 from './Byprooerty/Bysector4.jsx';
import Bysector6 from './Byprooerty/Bysector6.jsx';
import Bysector7 from './Byprooerty/Bysector7.jsx';

// Company Listings
import Buyoffice from './Company/Buyoffice.jsx';
import Officecolony from './Company/Officecolony.jsx';
import Officegreater from './Company/Officegreater.jsx';
import Officenehru from './Company/Officenehru.jsx';
import Officeokhla from './Company/Officeokhla.jsx';
import Shopgreater from './Company/Shopgreater.jsx';
import Shophauz from './Company/Shophauz.jsx';
import Shoplajpat from './Company/Shoplajpat.jsx';
import Shopsale from './Company/Shopsale.jsx';
import Shopsouth from './Company/Shopsouth.jsx';
import Residential from './Company/Residential.jsx';
import Industrial from './Company/Industrial.jsx';
import Institutional from './Company/Institutional.jsx';
import Commercial from './Company/Commercial.jsx';
import Error404 from './Pages/Error404.jsx';


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Index />} />
        <Route path="/search" element={<Search />} />
        <Route path="/cart2" element={<Cart2 />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/enquiry" element={<Enquirey />} />
           <Route path="/lease2" element={<Lease2 />} />
              <Route path="/ptr" element={<Ptr />} />
              <Route path="/reachout" element={<Reachout />} />
              <Route path="/applynow" element={<Applynow />} />
                <Route path="/apply" element={<Apply />} />
                 
              

        {/* Services */}
        <Route path="/developer" element={<Developer />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/leasing" element={<Leasing />} />
        <Route path="/invesment" element={<Invesment />} />

        {/* Static Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/career" element={<Career />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/homeloan" element={<Homeloan />} />
        <Route path="/privacypolicy" element={<Privacypolicy />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/termsconditions" element={<Termsconditions />} />
        <Route path="/website" element={<Website />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/detailsone/:id" element={<Detailsone />} />
         <Route path="/enquiryform" element={<Enquiryform />} />
          <Route path="/jobDetails/:id" element={<JobDetails />} />
<Route path="/jobs" element={<Jobs />} />
        


        {/* Lease Properties */}
        <Route path="/leasesectir1" element={<Leasesectir1 />} />
        <Route path="/leasesectir2" element={<Leasesectir2 />} />
        <Route path="/leasesectir3" element={<Leasesectir3 />} />
        <Route path="/leasesectir4" element={<Leasesectir4 />} />
        <Route path="/leasesectir7" element={<Leasesectir7 />} />
        <Route path="/leasesectir8" element={<Leasesectir8 />} />
        <Route path="/leasesectir63" element={<Leasesectir63 />} />
        <Route path="/leasesectir80" element={<Leasesectir80 />} />

        {/* Buy by Sector */}
        <Route path="/bysector2" element={<Bysector2 />} />
        <Route path="/bysector3" element={<Bysector3 />} />
        <Route path="/bysector4" element={<Bysector4 />} />
        <Route path="/bysector6" element={<Bysector6 />} />
        <Route path="/bysector7" element={<Bysector7 />} />

        {/* Company Offices & Shops */}
        <Route path="/buyoffice" element={<Buyoffice />} />
        <Route path="/officecolony" element={<Officecolony />} />
        <Route path="/officegreater" element={<Officegreater />} />
        <Route path="/officenehru" element={<Officenehru />} />
        <Route path="/officeokhla" element={<Officeokhla />} />
        <Route path="/shopgreater" element={<Shopgreater />} />
        <Route path="/shophauz" element={<Shophauz />} />
        <Route path="/shoplajpat" element={<Shoplajpat />} />
        <Route path="/shopsale" element={<Shopsale />} />
        <Route path="/shopsouth" element={<Shopsouth />} />
        <Route path="/Industrial" element={<Industrial />} />
        <Route path="/Institutional" element={< Institutional/>} />
        <Route path="/residential" element={<Residential />} />
          <Route path="/commercial" element={<Commercial />} />

<Route path="*" element={<Error404 />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
