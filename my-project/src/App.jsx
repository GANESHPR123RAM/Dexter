import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import BookingForm from "./Pages/BookingForm";
import OwnerDashboard from "./Pages/OwnerDashboard";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<h1 className="text-center mt-10">404 Not Found</h1>} />
            <Route path="/BookingForm" element={<BookingForm />} />
            <Route path="/OwnerDashboard" element={<OwnerDashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
