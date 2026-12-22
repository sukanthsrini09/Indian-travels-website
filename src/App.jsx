import { BrowserRouter, Route, Routes } from "react-router-dom"
import Hero from "./components/Hero"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Destinations from "./components/Destinations"
import Packages from "./components/Packages"
import Blogs from "./components/Blogs"
import Festivaltour from "./components/Festivaltour"
import Booknow from "./components/Booknow"
import LuxuryHotels from "./components/LuxuryHotels"
import LuxuryTrains from "./components/LuxuryTrains"
import Pilgrimage from "./components/Pilgrimage"

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
          <Routes>
               <Route path="/" element={<><Hero /><Home /></>} />
              <Route path="/Destionations" element={<Destinations/>}/>
              <Route path="/Packages" element={<Packages/>}/>
              <Route path="/Blogs" element={<Blogs/>}/>
              <Route path="/Festivaltour" element={<Festivaltour/>}/>
              <Route path="/Booknow" element={<Booknow/>}/>
              <Route path="/LuxuryHotels" element={<LuxuryHotels/>}/>
              <Route path="/LuxuryTrains" element={<LuxuryTrains/>}/>
              <Route path="/Pilgrimage" element={<Pilgrimage/>}/>
          </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App;
