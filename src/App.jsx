import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Navbar from './Navbar';
import About from './About';
import Service from './Service';
import Shop from './Shop';
import Blog from './Blog';
import Contact from './Contact';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path=".Home.jsx" element={<Home />} />        {/* Home page */}
        <Route path=".About.jsx" element={<About />} />
        <Route path=".Service.jsx" element={<Service />} />
        <Route path=".Shop.jsx" element={<Shop />} />
        <Route path=".Blog.jsx" element={<Blog />} />
        <Route path=".Contact.jsx" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
