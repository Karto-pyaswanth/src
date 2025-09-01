import { Routes, Route } from "react-router";
import Header from "../../components/Header/HeaderSection";
import Login from "../../pages/LoginFlow/Login";
import ForgotPassword from "../../pages/LoginFlow/ForgetPassword";
import VerifyOTP from "../../pages/LoginFlow/VerifyOtp";
import ResetPassword from "../../pages/LoginFlow/ResetPassword";
import DashboardSection from "../../pages/Dashboards/DashboardSection";

import Search from "../../components/SearchBar/Search"
import CandidateSection from "../../pages/Candidates/CandidateSection";
import ViewDetails from '../../pages/Candidates/ViewDetails'
import CompaniesSection from "../../pages/Companies/CompaniesSection";
import CompanyDetails from "../../pages/Companies/CompanyDetails";
import Categories from "../../pages/MasterModule/Categories";
import AddCategory from "../../pages/MasterModule/AddCategory";

const AdminRoute = () => {
  return (
    <>
      <Sidebar />
      <Routes>
        {/* <Route path="/" element={<Login />} />
            <Route path="/forgotpassword" element= {<ForgotPassword />} />
            <Route path="/verify-otp" element= {<VerifyOTP />} />
            <Route path="/resetpassword" element= {<ResetPassword />} /> */}
        <Route path="/dashboard" element={<DashboardSection />} />
        <Route path="/candidate" element={<CandidateSection />} />
        <Route path="/candidate/:candidateId" element={<ViewDetails />} /> 
        <Route path="/companies" element={<CompaniesSection />} /> 
        <Route path="/companies/:companieId" element={<CompanyDetails />} /> 
        <Route path="/categories" element={<Categories />} /> 
        <Route path="/addcategory" element={<AddCategory />} /> 



      </Routes>
    </>
  )
}

export default AdminRoute