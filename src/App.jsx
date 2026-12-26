import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Everest from './Everest';
import About from './About';
import Project from './Project';
import Services from './Services';
import Plans from './Plans';
import Tools from './Tools';
import Login from './Login';
import Sign from './Sign';

function App() {
  return (
    <Router>
      <Navbar />  
      <Routes>
        <Route path="/" element={<Everest />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/services" element={<Services />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/tools" element={<Tools />} />
         <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Sign />} />
      </Routes>
    </Router>
  );
}

export default App;










