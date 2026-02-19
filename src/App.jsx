import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import BranchLocator from './components/BranchLocator';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App" data-theme="senorcamaron">
      <Navbar />
      <Hero />
      <MenuSection />
      <BranchLocator />
      <Footer />
    </div>
  );
}

export default App;
