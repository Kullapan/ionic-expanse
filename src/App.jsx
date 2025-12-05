import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Nutrients from './components/Nutrients';
import Articles from './components/Articles';
import Trust from './components/Trust';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <Nutrients />
        <Articles />
        <Trust />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
