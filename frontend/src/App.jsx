import Navbar from "./components/Navbar"
import AdminPage from "./pages/AdminPage";
import Home from "./pages/Home"
import Login from "./pages/Login";
import RegisterPage from "./pages/RegisterPage";
import SearchJob from "./pages/SearchJob"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import User_panel from "./pages/User_panel";
import User_panel2 from "./pages/User_panel2";
import CompanyPanel from "./pages/CompanyPanel";
import Footer from "./components/Footer";
import SignInPage from "./pages/SignInPage";
import CompanyPage from "./pages/CompanyPage";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Router>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/searchjob" element={<SearchJob />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/company" element={<CompanyPanel />} />
            <Route path="/compagnies" element={<CompanyPage />} />
            <Route path="/user_panel" element={<User_panel />} />
            <Route path="/user_panel2" element={<User_panel2 />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;