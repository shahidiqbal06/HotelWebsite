import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Footer from "./components/Footer"; // Assuming you have this file
import Home from "./pages/Home";
import AllRooms from "./pages/AllRooms";

const App = () => {
  // Controls whether the popup is visible
  const [showLogin, setShowLogin] = useState(false);

  // false = Login, true = Signup
  const [isSignup, setIsSignup] = useState(false);

  return (
    // Single parent wrapper
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar
        setShowLogin={setShowLogin}
        setIsSignup={setIsSignup}
      />

      {/* Login / Signup Popup */}
      {showLogin && (
        <Login
          setShowLogin={setShowLogin}
          isSignup={isSignup}
          setIsSignup={setIsSignup}
        />
      )}

      {/* Website Pages */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/rooms" element={<AllRooms />} />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;