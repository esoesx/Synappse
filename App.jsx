import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Nav from './Components/Nav/Nav'
import Index from './Components/Page/Index'
import About from './Components/Page/About'
import Footer from './Components/Footer/Footer'

import HostDetails from './Components/Page/Host-Details'
import Destination from './Components/Page/Destination'
import DestinationDetails from './Components/Page/Destination-Details'
import Blog from './Components/Page/Blog'
import Contact from './Components/Page/Contact'
import Host from './Components/Page/Host'
import Booking from './Components/Page/Booking'
import BookingDetails from './Components/Page/Booking-Details'

function App() {
  const location = useLocation(); 

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/host" element={<Host />} />
        <Route path="/host/:id" element={<HostDetails />} />    
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking-details" element={<BookingDetails />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/destinationDetails/:id" element={<DestinationDetails />} /> 
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {location.pathname !== '/' && <Footer />}
    </>
  );
}

export default App
