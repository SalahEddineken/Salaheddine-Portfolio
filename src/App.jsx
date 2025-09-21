import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Navbar, Hero, About, Works, Experience, Contact } from './components';

const App = () => {
  return (
    <Router>
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Works />
        <Contact />
      </div>
    </Router>
  );
};

export default App;
