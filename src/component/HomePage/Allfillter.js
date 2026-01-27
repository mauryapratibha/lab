import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import OfferSection from "./OfferSection";
import SpotlightSlider from "./SpotlightSlider";
import PrescriptionOptions from "./PrescriptionOptions";
import SpecializedBanner from "./SpecializedBanner";
import ShopByCategory from "./ShopByCategory";
import LimitedTimeDeals from "./LimitedTimeDeals";
import FeaturedBrands from "./FeaturedBrands";
import Package from "../LabTest/Packages";
// import TrendingToday from "./TrendingToday";
// import Shimmer from "../component/Loader/Shimmer.js";

export default function AllCategories() {
  return (
    <div
      className="container-fluid my-4 mt-5 px-3"
      style={{ overflowX: "hidden" }}   // 👈 FIX
    >
      <OfferSection />
      <SpotlightSlider />
      <PrescriptionOptions />
      <SpecializedBanner />
      <ShopByCategory />
      <LimitedTimeDeals />
      <FeaturedBrands />
      <Package />
    </div>
  );
}
