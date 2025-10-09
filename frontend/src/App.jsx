import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login";
import SearchJob from "./pages/SearchJob"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/searchjob" element={<SearchJob />}></Route>
          <Route path="/login" element={<Login />}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
