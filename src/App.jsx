import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SafetyMap from './components/SafetyMap';
import SOSButton from './components/SOSButton';
import FakeCall from './components/FakeCall';

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/map" element={<SafetyMap />} />
        <Route path="/sos" element={<SOSButton />} />
        <Route path="/fake-call" element={<FakeCall />} />
      </Routes>
    </>
  );
};

export default App;
