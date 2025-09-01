import { Routes, Route } from "react-router";
// import Header from "../../components/Header/HeaderSection";
import Login from "../pages/LoginFlow/Login";
import ForgotPassword from "../pages/LoginFlow/ForgetPassword";
import VerifyOTP from "../pages/LoginFlow/VerifyOtp";
import ResetPassword from "../pages/LoginFlow/ResetPassword";
// import HeaderPart from "../../components/HeaderComp/HeaderPart";

const LoginRoute = () => {
  return (
    <>
    {/* <Header /> */}
    {/* <HeaderPart /> */}
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/forgotpassword" element= {<ForgotPassword />} />
            <Route path="/verify-otp" element= {<VerifyOTP />} />
            <Route path="/resetpassword" element= {<ResetPassword />} />
        </Routes>
    </>
  )
}

export default LoginRoute