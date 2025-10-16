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



function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/searchjob" element={<SearchJob />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<RegisterPage />}></Route>œ
          <Route path="/admin" element={<AdminPage />}></Route>
          <Route path="/company" element={<CompanyPanel />}></Route>
          <Route path="/user_panel" element={<User_panel />}></Route>
          <Route path="/user_panel2" element={<User_panel2 />}></Route>
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App
