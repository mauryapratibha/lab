import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

/* COMMON */
import Navbar from "./component/Navbar/Navbar";
import Footer from "./component/Footer";
import LocationPopup from "./LocationPopup";
import { LocationProvider } from "./context/LocationContext";

/* HOME */
import HomePage from "./component/HomePage/Allfillter";
import AllCategories from "./component/AllCategories";
import CarePlanPage from "./component/CarePlanPage";

/* AUTH */
import SignIn from "./component/Signin/SignIn";

/* PROFILE */
import Profile from "./component/Profile/Profile";
import FamilyMemberById from "./component/Profile/FamilyMember/FamilyMemberById";
import Address from "./component/Profile/Address/Index";

/* CART */
import CartPage from "./component/Cart/CartPage";

/* LAB MODULE */
import LabTest from "./component/LabTest/Page";
import LabList from "./component/LabTest/LabList";
import LabDetails from "./component/LabTest/LabDetails";
import TestDetails from "./component/LabTest/TestDetails";
import TestSynonyms from "./component/LabTest/TestSynonyms";
import Packages from "./component/LabTest/Packages";
import PackageDetails from "./component/LabTest/PackageDetails";
import GetPackageDetails from "./component/LabTest/GetPackageDetails";

/* MEDICINE */
import Medicine from "./component/Medicine/MedicinePage";
import CommonHealthIssue from "./component/Medicine/MedicineStore";
import GetMedicineByStore from "./component/Medicine/GetMedicineByStore";
import MedicineDetails from "./component/Medicine/MedicineDetails";

/* OTHER */
import Beauty from "./component/Beauty/BeautyPage";
import Wellness from "./component/Wellness";
import BrandDetails from "./component/HomePage/BrandDetails";
import Crud from "./component/Crud";

import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const location = useLocation();

  const hideNavbarRoutes = ["/signin", "/crud"];
  const hideNavbar = hideNavbarRoutes.some((route) =>
    location.pathname.toLowerCase().startsWith(route)
  );

  return (
    <LocationProvider>
      <>
        <LocationPopup />

        {!hideNavbar && <Navbar />}

        <div style={!hideNavbar ? { paddingTop: "7rem" } : {}}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/allcategories" element={<AllCategories />} />
            <Route path="/care-plan" element={<CarePlanPage />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/family-member/:userId" element={<FamilyMemberById />} />
            <Route path="/address" element={<Address />} />
            <Route path="/cart" element={<CartPage />} />

            {/* LAB */}
            <Route path="/labtest" element={<LabTest />} />
            <Route path="/lablist" element={<LabList />} />
            <Route path="/labdetails/:id" element={<LabDetails />} />
            <Route path="/testdetails/:id" element={<TestDetails />} />
            <Route path="/test-synonyms/:id" element={<TestSynonyms />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/package/:id" element={<PackageDetails />} />
            <Route path="/get-package-details/:id" element={<GetPackageDetails />} />

            {/* MEDICINE */}
            <Route path="/medicine" element={<Medicine />} />
            <Route path="/medicine-stores" element={<CommonHealthIssue />} />
            <Route path="/get-medicine-by-store/:companyId" element={<GetMedicineByStore />} />
            <Route path="/medicinedetails/:id" element={<MedicineDetails />} />

            {/* OTHER */}
            <Route path="/beauty" element={<Beauty />} />
            <Route path="/wellness" element={<Wellness />} />
            <Route path="/brand-details/:brandId" element={<BrandDetails />} />
            <Route path="/crud" element={<Crud />} />
          </Routes>
        </div>

        {!hideNavbar && <Footer />}

        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </>
    </LocationProvider>
  );
}
