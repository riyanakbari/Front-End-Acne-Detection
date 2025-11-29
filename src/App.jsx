import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import History from "./pages/History";
import AcneDetection from "./pages/AcneDetection";
import EditProfile from "./pages/EditProfile";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Routes>
        {/* homepage default */}
        <Route path="/" element={<Home />} />

        {/* halaman lain */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/history" element={<History />} />
        <Route path="/detection" element={<AcneDetection />} />
        <Route path="/edit-profile" element={<EditProfile />} />

        {/* kalau path nggak dikenal, tetap arahkan ke Home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;