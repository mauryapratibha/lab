
import React from "react";
import Symptoms from "./Symtoms";     
import SliderSection from "./SliderSection";
import Packages from "./Packages";
import LabList from "./LabList";

export default function LabPage() {
  return (
    <div className="container my-4">
      <div className="mb-4">
        <Symptoms />
      </div>
      <div className="mb-4">
        <SliderSection />
      </div>
      
      <div className="mb-4">
        <LabList />
      </div>
        <div className="mb-4">
        <Packages />
      </div>
    </div>
  );
}
