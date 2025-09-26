import React from 'react';
import NavBar from './components/navbar/NavBar';
import HeroSection from './components/hereSection/HeroSection';
import SchoolParticipation from './components/schoolparticipation.jsx/SchoolParticipation';
import SchoolCards from './components/schoolcards/SchoolCards';
import AppointmentHero from './components/appointmenthero/AppointmentHero';
import ExhibitionHighlights from './components/exhibitionhighlights/ExhibitionHighlights';
import Footer from './components/footer/Footer';


export default function App(){
  return (
    <div>
      <NavBar/>
      <HeroSection/>
      <SchoolParticipation/>
      <SchoolCards/>
      <AppointmentHero/>
      <ExhibitionHighlights/>
      <Footer/>
      
    </div>
  );
}
