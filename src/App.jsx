import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import KitchenStyles from "./components/KitchenStyles";
import QuartzWorktops from "./components/QuartzWorktops";
import ConsultationCTA from "./components/ConsultationCTA";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-body">
      <Navbar />
      <Hero />
      <KitchenStyles />
      <QuartzWorktops />
      <ConsultationCTA />
      <ContactForm />
    </div>
    
  );
}

export default App;
