import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Register from "./pages/register";
import Login from "./pages/login";
import Home from "./pages/home";
import NotFound from "./pages/notFound";
import Profile from "./pages/profile";
import UpdateProfile from "./pages/updateProfile";
import ForgotPassword from "./pages/forgotPassword";
import ResetPassword from "./pages/resetPassword";
import Transactions from "./pages/transactions";
import Transfer from "./pages/transfer";
import AuditorDashboard from "./pages/auditorDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/" element={<Home/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/update-profile" element={<UpdateProfile/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/reset-password" element={<ResetPassword/>}/>
        <Route path="/transactions" element={<Transactions/>}/>
        <Route path="/transfer" element={<Transfer/>}/>
        <Route path="/auditor-dashboard" element={<AuditorDashboard/>}/>
        
        {/* 404 Not Found error */}
        <Route path="*" element={<NotFound/>}/>
      </Routes>

      <Footer/>
    </BrowserRouter>
  );
}

export default App;
