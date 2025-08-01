import React, { createContext, useState } from 'react';
import './App.css';
import Profile from './Profile.jsx';
import Header from './Header';
import Sign from './Sign.jsx';
import Login from './Login.jsx';
import Greeting from './Greeting';
import Home from './Home';
import Footer from './Footer.jsx';
import Product from './Product.jsx'
import ProductDetail from './ProductDetail.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from './contact.jsx';


export const ProfileContext = createContext();

function App() {
  const [profileData, setProfileData] = useState(null); 

  return (
    <ProfileContext.Provider value={{ profileData, setProfileData }}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/greeting" element={<Greeting />} />
          <Route path="/sign" element={<Sign />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product" element={<Product/>} />
            <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />


        </Routes>
        <Footer />
      </BrowserRouter>
    </ProfileContext.Provider>
  );
}

export default App;