import React from "react";
import Header from "./Header.js";
import Image from "./Image.js";
import ShopByCategory from "../HomePage/ShopByCategory";
import LimitedTimeDeals from "../HomePage/LimitedTimeDeals";
import CommonHealthIssue from "./MedicineStore.js";


export default function MedicinePage() {
  return (
    <div className="container my-4">
       <Header/>
      <Image/>
      <CommonHealthIssue/>
      <ShopByCategory/>
      <LimitedTimeDeals/>
     
    </div>
  );
}
