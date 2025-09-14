import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import { } from "@fortawesome/fontawesome-svg-core"
import { } from "@fortawesome/free-brands-svg-icons"
import { } from "@fortawesome/free-regular-svg-icons"
import { } from "@fortawesome/free-solid-svg-icons"
import { } from "@fortawesome/react-fontawesome"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './component/Home.jsx';
import Nav from './component/Nav.jsx';
import Sell from './component/Sell.jsx';
import Buy from './component/Buy.jsx';
import Footer from './component/Footer.jsx';
import { createContext, useEffect, useState } from 'react';
import Concre from './Concre.jsx';
import Contact from './component/Contact.jsx';
import Carrd from './component/Carrd.jsx';
import Booking from './component/Booking.jsx';
import Cbook from './component/Cbook.jsx';
export const UserContext = createContext()

function App() {
  const [user, setUser] = useState([])
  function fechdata() {
    fetch("./sample.json")
      .then((user) => user.json())
      .then((alldata) => {
        console.log(alldata);
        setUser(alldata)
      })
  }

  useEffect(() => {
    fechdata()
  }, [])
  return (
    <>
      <BrowserRouter>
        <UserContext.Provider value={ user }>
          <Routes>
            <Route path='/' element={[<Nav />, <Home />, <Footer />]} />
            <Route path='/sell' element={[<Nav />, <Sell />, <Footer />]} />
            <Route path='/buy' element={[<Nav />, <Buy />,<Footer/>]} />
            <Route path='/con' element={[<Nav/>,<Contact/>,<Footer/>]}/>
            <Route path='/booking/:id' element={[<Nav/>,<Booking/>]}/>
            <Route path='/Cbook' element={[<Nav/>,<Cbook/>]}/>
            
        </Routes>
        </UserContext.Provider>
      </BrowserRouter>
      {/* <Concre/> */}

    </>

  );
}

export default App;
